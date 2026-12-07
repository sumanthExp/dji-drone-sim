import {
  applyDeadzoneAndExpo,
  applyThrottleExpo,
  ControllerManager,
  formatTriggerLabel,
  GamepadSnapshot,
  normalizeCalibratedAxis,
} from '../input/ControllerManager';
import {
  ButtonBindings,
  ControlChannel,
  ControllerPresetId,
  DigitalTrigger,
  StickMode,
} from '../types';

const CHANNELS: Array<{ key: ControlChannel; label: string; hint: string; promptDir: string }> = [
  { key: 'throttle', label: 'Throttle', hint: 'Up / Down', promptDir: 'Push UP' },
  { key: 'yaw', label: 'Yaw', hint: 'Rotate Left / Right', promptDir: 'Push RIGHT' },
  { key: 'pitch', label: 'Pitch', hint: 'Forward / Back', promptDir: 'Push FWD' },
  { key: 'roll', label: 'Roll', hint: 'Tilt Left / Right', promptDir: 'Push RIGHT' },
  { key: 'gimbal', label: 'Gimbal Dial', hint: 'Camera Pitch Wheel', promptDir: 'Roll UP' },
  { key: 'modeSwitch', label: 'Mode Switch', hint: '3-Pos N/S/M Switch', promptDir: 'Flip Switch' },
];

const WIZARD_STEPS: Array<{ channel: ControlChannel; title: string; instruction: string }> = [
  {
    channel: 'throttle',
    title: 'Step 1 of 4 · THROTTLE',
    instruction: 'Push your THROTTLE stick all the way UP (and hold briefly)',
  },
  {
    channel: 'yaw',
    title: 'Step 2 of 4 · YAW',
    instruction: 'Release sticks, then push your YAW stick to the RIGHT',
  },
  {
    channel: 'pitch',
    title: 'Step 3 of 4 · PITCH',
    instruction: 'Release sticks, then push your PITCH stick FORWARD (UP)',
  },
  {
    channel: 'roll',
    title: 'Step 4 of 4 · ROLL',
    instruction: 'Release sticks, then push your ROLL stick to the RIGHT',
  },
];

const BUTTON_ITEMS: Array<{ key: keyof ButtonBindings; label: string }> = [
  { key: 'rth', label: 'Flight Pause (Tap) / RTH (Hold)' },
  { key: 'gimbalUp', label: 'Camera Angle UP' },
  { key: 'gimbalDown', label: 'Camera Angle DOWN' },
  { key: 'gimbalSnap', label: 'Camera Snap (0° / -45° / -90° · C2)' },
  { key: 'reset', label: 'Reset Drone (C1)' },
  { key: 'cameraToggle', label: 'Switch View (FPV/Chase/LOS · Rec)' },
  { key: 'quickFlip', label: 'Easy-ACRO Flip' },
  { key: 'drift180', label: 'Easy-ACRO 180° Drift (Avata 2)' },
  { key: 'turtleFlip', label: 'Turtle Flip (After Crash)' },
  { key: 'modeNormal', label: 'Flight Mode → NORMAL (N)' },
  { key: 'modeSport', label: 'Flight Mode → SPORT (S)' },
  { key: 'modeAcro', label: 'Flight Mode → ACRO (M)' },
  { key: 'pause', label: 'Pause Sim' },
];

export class CalibrationModal {
  private readonly root: HTMLElement;
  private readonly controller: ControllerManager;
  private isOpen = false;

  private listeningAxis: ControlChannel | null = null;
  private listeningAxisBaseline: number[] = [];
  private listeningButton: keyof ButtonBindings | null = null;
  private listeningBtnBaseline: boolean[] = [];
  private listeningBtnAxisBaseline: number[] = [];
  private listeningHidBaseline = new Map<number, number[]>();
  private wizardStepIndex = -1; // -1 = inactive, 0..3 = active step
  private wizardCooldownUntil = 0;
  private wizardUsedAxes = new Set<number>();
  // 3-position N/S/M Mode Switch Capture Wizard
  private modeSwitchWizardStep: 'idle' | 'N' | 'S' | 'M' = 'idle';
  private modeSwitchSnapshots: Partial<
    Record<'N' | 'S' | 'M', { buttons: boolean[]; axes: number[]; hid: Map<number, number[]> }>
  > = {};
  private statusBanner = '';

  constructor(root: HTMLElement, controller: ControllerManager) {
    this.root = root;
    this.controller = controller;
  }

  public getIsOpen(): boolean {
    return this.isOpen;
  }

  public open(): void {
    this.isOpen = true;
    this.listeningAxis = null;
    this.listeningButton = null;
    this.wizardStepIndex = -1;
    this.modeSwitchWizardStep = 'idle';
    this.modeSwitchSnapshots = {};
    this.wizardUsedAxes.clear();
    this.statusBanner = '';
    this.render();
  }

  public close(): void {
    if (this.controller.isRecordingMinMax()) {
      this.controller.stopAndApplyMinMaxRecording();
    }
    this.isOpen = false;
    this.listeningAxis = null;
    this.listeningButton = null;
    this.wizardStepIndex = -1;
    this.modeSwitchWizardStep = 'idle';
    this.modeSwitchSnapshots = {};
    this.wizardUsedAxes.clear();
    this.root.innerHTML = '';
  }

  public updateLive(snap: GamepadSnapshot): void {
    if (!this.isOpen) return;

    // Guided 4-step Auto-Map Wizard (auto-detects axis AND polarity/inversion!)
    if (this.wizardStepIndex >= 0 && snap.connected) {
      const now = performance.now();
      if (now >= this.wizardCooldownUntil) {
        if (this.listeningAxisBaseline.length === 0) {
          this.listeningAxisBaseline = [...snap.axes];
        } else {
          let bestAxis = -1;
          let bestSignedDelta = 0;
          let bestAbsDelta = 0.34;
          for (let i = 0; i < snap.axes.length; i++) {
            if (this.wizardUsedAxes.has(i)) continue;
            const signedDelta = snap.axes[i] - (this.listeningAxisBaseline[i] ?? 0);
            const absDelta = Math.abs(signedDelta);
            if (absDelta > bestAbsDelta) {
              bestAbsDelta = absDelta;
              bestSignedDelta = signedDelta;
              bestAxis = i;
            }
          }
          if (bestAxis >= 0) {
            const step = WIZARD_STEPS[this.wizardStepIndex];
            const inverted = bestSignedDelta < 0;
            const cfg = this.controller.getConfig();
            const baseVal = this.listeningAxisBaseline[bestAxis] ?? 0;
            const safeCenter =
              step.channel === 'throttle' && !cfg.throttleSelfCentering
                ? 0
                : Math.abs(baseVal) < 0.35
                  ? baseVal
                  : 0;
            this.controller.setConfig({
              ...cfg,
              preset: 'custom',
              axes: {
                ...cfg.axes,
                [step.channel]: {
                  axisIndex: bestAxis,
                  min: -1,
                  center: safeCenter,
                  max: 1,
                  inverted,
                },
              },
            });
            this.wizardUsedAxes.add(bestAxis);
            this.wizardStepIndex += 1;
            this.listeningAxisBaseline = [];
            this.wizardCooldownUntil = now + 650;

            if (this.wizardStepIndex >= WIZARD_STEPS.length) {
              this.wizardStepIndex = -1;
              this.statusBanner =
                'All 4 sticks mapped with automatic polarity! Now move your sticks to verify the meters below, and click "Record Min / Max Range" if endpoints need fine-tuning.';
            } else {
              this.statusBanner = `Mapped ${step.channel.toUpperCase()} → Axis ${bestAxis}${inverted ? ' (Inverted)' : ''}`;
            }
            this.render();
            return;
          }
        }
      }
    }

    // Detect axis movement if listening for single-channel click-to-bind (with auto-polarity!)
    if (this.listeningAxis && snap.connected) {
      let bestAxis = -1;
      let bestSignedDelta = 0;
      let bestAbsDelta = 0.28;
      for (let i = 0; i < snap.axes.length; i++) {
        const base = this.listeningAxisBaseline[i] ?? 0;
        const signedDelta = snap.axes[i] - base;
        const absDelta = Math.abs(signedDelta);
        if (absDelta > bestAbsDelta) {
          bestAbsDelta = absDelta;
          bestSignedDelta = signedDelta;
          bestAxis = i;
        }
      }
      if (bestAxis >= 0) {
        const cfg = this.controller.getConfig();
        const ch = this.listeningAxis;
        const autoInvert = ch !== 'modeSwitch' ? bestSignedDelta < 0 : false;
        const baseVal = this.listeningAxisBaseline[bestAxis] ?? 0;
        const safeCenter =
          ch === 'throttle' && !cfg.throttleSelfCentering
            ? 0
            : Math.abs(baseVal) < 0.35
              ? baseVal
              : 0;
        this.controller.setConfig({
          ...cfg,
          preset: 'custom',
          axes: {
            ...cfg.axes,
            [ch]: {
              axisIndex: bestAxis,
              min: -1,
              center: safeCenter,
              max: 1,
              inverted: autoInvert,
            },
          },
        });
        this.statusBanner = `Bound ${ch.toUpperCase()} to Axis ${bestAxis}${autoInvert ? ' (Auto-Inverted)' : ''}`;
        this.listeningAxis = null;
        this.render();
        return;
      }
    }

    // Detect button press / switch flip / WebHID bit change against baseline!
    if (this.listeningButton) {
      let detected: DigitalTrigger | null = null;
      const cfg = this.controller.getConfig();

      // 1. Check Gamepad API buttons (rising edge against baseline so held 3-pos switches don't hijack!)
      if (snap.connected) {
        for (let i = 0; i < snap.buttons.length; i++) {
          const active = snap.buttons[i].pressed || snap.buttons[i].value > 0.5;
          const wasActive = this.listeningBtnBaseline[i] ?? false;
          if (active && !wasActive) {
            detected = { type: 'gamepad_button', index: i };
            break;
          }
        }
      }

      // 2. Check auxiliary Gamepad axes (e.g. switches exposed as an axis outside the 4 flight sticks)
      if (!detected && snap.connected) {
        const stickAxes = new Set([
          cfg.axes.throttle.axisIndex,
          cfg.axes.yaw.axisIndex,
          cfg.axes.pitch.axisIndex,
          cfg.axes.roll.axisIndex,
        ]);
        for (let i = 0; i < snap.axes.length; i++) {
          if (stickAxes.has(i)) continue;
          const base = this.listeningBtnAxisBaseline[i] ?? snap.axes[i];
          if (Math.abs(snap.axes[i] - base) > 0.45) {
            const snapped = snap.axes[i] > 0.35 ? 1 : snap.axes[i] < -0.35 ? -1 : 0;
            detected = { type: 'gamepad_axis', index: i, targetValue: snapped };
            break;
          }
        }
      }

      // 3. Check Direct USB WebHID raw packet bits (catches DJI RC 3 buttons even if macOS Gamepad API drops them!)
      if (!detected && this.controller.getWebHIDStatus().connected) {
        const currentReports = this.controller.getWebHIDReportsSnapshot();
        for (const [reportId, bytes] of currentReports.entries()) {
          const baseBytes = this.listeningHidBaseline.get(reportId);
          if (!baseBytes || baseBytes.length !== bytes.length) continue;
          for (let byteIdx = 0; byteIdx < bytes.length; byteIdx++) {
            const diff = bytes[byteIdx] ^ baseBytes[byteIdx];
            if (diff !== 0) {
              // Pick single changed bit (ignore noisy analog bytes where many bits flip at once)
              const bitsChanged = diff.toString(2).replace(/0/g, '').length;
              if (bitsChanged === 1 || bitsChanged === 2) {
                const bitMask = diff & -diff; // lowest changed bit
                const expectedSet = (bytes[byteIdx] & bitMask) !== 0;
                detected = {
                  type: 'hid_bit',
                  reportId,
                  byteIndex: byteIdx,
                  bitMask,
                  expectedSet,
                };
                break;
              }
            }
          }
          if (detected) break;
        }
      }

      if (detected) {
        const btnKey = this.listeningButton;
        this.controller.setConfig({
          ...cfg,
          preset: 'custom',
          buttons: {
            ...cfg.buttons,
            [btnKey]: detected,
          },
        });
        this.statusBanner = `Bound ${btnKey} → ${formatTriggerLabel(detected)}`;
        this.listeningButton = null;
        this.render();
        return;
      }
    }

    // Update live status header
    const statusEl = this.root.querySelector<HTMLElement>('[data-live="gp-status"]');
    if (statusEl) {
      statusEl.textContent = snap.connected
        ? `${snap.isDJI ? 'DJI Controller Detected: ' : 'Connected: '}${snap.id} · mapping: ${snap.mapping} (${snap.axes.length} axes, ${snap.buttons.length} buttons)`
        : 'No USB Controller detected — plug in your DJI FPV RC 3 via USB-C and move a stick to wake Chrome Gamepad API.';
    }

    // Update live calibrated channel meters
    const cfg = this.controller.getConfig();
    for (const ch of CHANNELS) {
      const cal = cfg.axes[ch.key];
      const fillEl = this.root.querySelector<HTMLElement>(`[data-meter="${ch.key}"]`);
      const valEl = this.root.querySelector<HTMLElement>(`[data-val="${ch.key}"]`);
      if (!fillEl || !valEl) continue;

      if (snap.connected && cal.axisIndex >= 0 && cal.axisIndex < snap.axes.length) {
        const norm = normalizeCalibratedAxis(snap.axes[cal.axisIndex], cal);
        const pct = ((norm + 1) * 0.5) * 100;
        if (norm >= 0) {
          fillEl.style.left = '50%';
          fillEl.style.width = `${pct - 50}%`;
        } else {
          fillEl.style.left = `${pct}%`;
          fillEl.style.width = `${50 - pct}%`;
        }
        valEl.textContent = norm.toFixed(2);
      } else {
        fillEl.style.left = '50%';
        fillEl.style.width = '0%';
        valEl.textContent = '--';
      }
    }

    // Move live stick dot on the Betaflight-style Rate Curve graph
    const dotEl = this.root.querySelector<SVGCircleElement>('#rate-live-dot');
    if (dotEl && snap.connected) {
      const rollCal = cfg.axes.roll;
      const pitchCal = cfg.axes.pitch;
      const rVal =
        rollCal.axisIndex >= 0 && rollCal.axisIndex < snap.axes.length
          ? Math.abs(normalizeCalibratedAxis(snap.axes[rollCal.axisIndex], rollCal))
          : 0;
      const pVal =
        pitchCal.axisIndex >= 0 && pitchCal.axisIndex < snap.axes.length
          ? Math.abs(normalizeCalibratedAxis(snap.axes[pitchCal.axisIndex], pitchCal))
          : 0;
      const stickDeflect = Math.max(rVal, pVal);
      const rateDeg =
        applyDeadzoneAndExpo(stickDeflect, cfg.deadzone, cfg.acroRates.expo) *
        cfg.acroRates.rollMaxDegPerSec;
      const cx = 26 + stickDeflect * 204;
      const cy = 108 - Math.min(1, rateDeg / 1000) * 96;
      dotEl.setAttribute('cx', cx.toFixed(1));
      dotEl.setAttribute('cy', cy.toFixed(1));
      dotEl.style.opacity = stickDeflect > 0.02 ? '1' : '0.35';
    }

    // Update raw USB axes monitor
    const rawGrid = this.root.querySelector<HTMLElement>('[data-live="raw-axes"]');
    if (rawGrid) {
      if (!snap.connected) {
        rawGrid.innerHTML =
          '<div class="raw-axis-chip">Connect controller &amp; wiggle any stick...</div>';
      } else {
        const bounds = this.controller.getRecordedBounds();
        const recording = this.controller.isRecordingMinMax();
        const chips = snap.axes.map((v, i) => {
          const pct = Math.max(0, Math.min(100, ((v + 1) * 0.5) * 100));
          const rangeText =
            recording && bounds.min[i] !== undefined
              ? ` [${bounds.min[i].toFixed(2)}..${bounds.max[i].toFixed(2)}]`
              : '';
          return `
            <div class="raw-axis-chip">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                <span>Axis ${i}</span><span>${v.toFixed(2)}${rangeText}</span>
              </div>
              <div class="meter-bg"><div class="meter-center-tick"></div>
                <div class="meter-fill" style="left:${Math.min(50, pct)}%;width:${Math.abs(pct - 50)}%;"></div>
              </div>
            </div>`;
        });
        const btnPills = snap.buttons
          .map((b, i) => {
            const active = b.pressed || b.value > 0.5;
            return `<span style="display:inline-block;padding:2px 6px;margin:2px;border-radius:5px;border:1px solid ${
              active ? '#4ade80' : 'rgba(148,163,184,0.25)'
            };background:${active ? 'rgba(34,197,94,0.3)' : 'rgba(15,23,42,0.6)'};color:${
              active ? '#ffffff' : '#94a3b8'
            };font-weight:${active ? '700' : '500'};">B${i}</span>`;
          })
          .join('');
        chips.push(
          `<div class="raw-axis-chip" style="grid-column: 1 / -1;">
            <div style="margin-bottom:4px;color:#94a3b8;">Gamepad Buttons (${snap.buttons.length}) — press physical buttons to see which light up:</div>
            <div>${btnPills || 'No buttons reported by OS Gamepad API — use Direct USB WebHID above!'}</div>
          </div>`
        );
        rawGrid.innerHTML = chips.join('');
      }
    }

    // Update WebHID live report snippet if connected
    const hidEl = this.root.querySelector<HTMLElement>('[data-live="webhid"]');
    if (hidEl) {
      const hid = this.controller.getWebHIDStatus();
      if (hid.connected) {
        hidEl.textContent = `${hid.deviceName} (VID 0x${hid.vendorId.toString(16)} / PID 0x${hid.productId.toString(16)}) · ${hid.reportCount} pkts · ${hid.lastReportHex}`;
      }
    }
  }

  private render(): void {
    const cfg = this.controller.getConfig();
    const recording = this.controller.isRecordingMinMax();
    const hid = this.controller.getWebHIDStatus();

    this.root.innerHTML = `
      <div class="modal-backdrop" id="cal-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <div>
              <h2>DJI Controller Calibration &amp; Mapping</h2>
              <div data-live="gp-status" style="font-size:12px;color:#94a3b8;margin-top:4px;">Checking controller...</div>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="secondary-btn" id="cal-factory-reset" title="Reset all axes, centers, min/max &amp; buttons back to factory defaults">Full Factory Reset</button>
              <button class="primary-btn" id="cal-close">Done</button>
            </div>
          </div>

          ${
            this.modeSwitchWizardStep !== 'idle'
              ? `<div style="background:rgba(168,85,247,0.22);border:2px solid #a855f7;border-radius:12px;padding:12px 16px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
                  <div>
                    <div style="font-size:12px;font-weight:800;color:#d8b4fe;text-transform:uppercase;">3-Position Flight Mode Switch Wizard</div>
                    <div style="font-size:15px;font-weight:700;color:#fff;margin-top:3px;">
                      Flip your DJI Flight Mode Switch to <strong>${
                        this.modeSwitchWizardStep === 'N'
                          ? 'N (Normal)'
                          : this.modeSwitchWizardStep === 'S'
                            ? 'S (Sport / Middle)'
                            : 'M (Manual / Acro)'
                      }</strong>, keep sticks still, then click Capture!
                    </div>
                  </div>
                  <div style="display:flex;gap:8px;">
                    <button class="primary-btn" id="cal-ms-capture">Capture ${this.modeSwitchWizardStep}</button>
                    <button class="secondary-btn" id="cal-ms-cancel">Cancel</button>
                  </div>
                </div>`
              : this.wizardStepIndex >= 0
                ? `<div style="background:rgba(245,158,11,0.2);border:2px solid #f59e0b;border-radius:12px;padding:12px 16px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
                  <div>
                    <div style="font-size:12px;font-weight:800;color:#fbbf24;text-transform:uppercase;">${WIZARD_STEPS[this.wizardStepIndex].title}</div>
                    <div style="font-size:15px;font-weight:700;color:#fff;margin-top:3px;">${WIZARD_STEPS[this.wizardStepIndex].instruction}</div>
                  </div>
                  <button class="secondary-btn" id="cal-wizard-cancel">Cancel</button>
                </div>`
                : this.statusBanner
                  ? `<div style="background:rgba(56,189,248,0.16);border:1px solid #38bdf8;border-radius:10px;padding:8px 12px;font-size:12px;margin-bottom:12px;color:#e0f2fe;">${this.statusBanner}</div>`
                  : ''
          }

          <div class="grid-2">
            <div class="card-box">
              <div class="section-title" style="margin-top:0;">1. Controller Preset &amp; Stick Layout</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
                <button class="secondary-btn" data-preset="dji_fpv_rc3" style="${cfg.preset === 'dji_fpv_rc3' ? 'border-color:#38bdf8;color:#38bdf8;' : ''}">DJI FPV RC 3 (Official USB HID)</button>
                <button class="secondary-btn" data-preset="dji_fpv_rc3_std" style="${cfg.preset === 'dji_fpv_rc3_std' ? 'border-color:#38bdf8;color:#38bdf8;' : ''}">DJI FPV RC 3 (macOS Standard)</button>
                <button class="secondary-btn" data-preset="dji_fpv_rc2" style="${cfg.preset === 'dji_fpv_rc2' ? 'border-color:#38bdf8;color:#38bdf8;' : ''}">DJI FPV RC 2</button>
                <button class="secondary-btn" data-preset="standard_gamepad" style="${cfg.preset === 'standard_gamepad' ? 'border-color:#38bdf8;color:#38bdf8;' : ''}">Gamepad</button>
              </div>
              <div class="setting-row-inline">
                <span>Stick Mode</span>
                <select class="hud-select" id="cal-stick-mode">
                  <option value="mode2" ${cfg.stickMode === 'mode2' ? 'selected' : ''}>Mode 2 (DJI Default: L=Thr/Yaw, R=Pitch/Roll)</option>
                  <option value="mode1" ${cfg.stickMode === 'mode1' ? 'selected' : ''}>Mode 1 (L=Pitch/Yaw, R=Thr/Roll)</option>
                  <option value="mode3" ${cfg.stickMode === 'mode3' ? 'selected' : ''}>Mode 3 (L=Pitch/Roll, R=Thr/Yaw)</option>
                </select>
              </div>
              <label class="setting-row-inline" style="cursor:pointer;">
                <span>Throttle Stick Spring (Self-Centering)</span>
                <input type="checkbox" id="cal-spring" ${cfg.throttleSelfCentering ? 'checked' : ''} />
              </label>
              <div style="font-size:11px;color:#94a3b8;line-height:1.45;">
                Tip for DJI FPV RC 2/3: Uncheck if you loosened the F1/F2 screws so throttle stays where you leave it (recommended for Acro/Manual). Check if your throttle springs back to center.
              </div>
            </div>

            <div class="card-box">
              <div class="section-title" style="margin-top:0;">2. Auto-Map &amp; Stick Calibration</div>
              <p style="font-size:12px;color:#94a3b8;margin:0 0 10px;line-height:1.45;">
                Automatically detect your exact DJI stick axes &amp; directions in 4 quick steps:
              </p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <button class="primary-btn" id="cal-wizard-btn">
                  ${this.wizardStepIndex >= 0 ? 'Restart Auto-Map Wizard' : 'Auto-Map All 4 Sticks'}
                </button>
                <button class="secondary-btn" id="cal-center-btn">Capture Center</button>
                <button class="${recording ? 'primary-btn' : 'secondary-btn'}" id="cal-minmax-btn">
                  ${recording ? 'Finish &amp; Save Min/Max' : 'Record Min / Max'}
                </button>
                <button class="secondary-btn" id="cal-reset-sticks-btn" title="Fix corrupted stick ranges/centers without erasing your RTH &amp; Mode Switch buttons">Reset Sticks (Keep Buttons)</button>
              </div>
              <div style="font-size:11px;color:#94a3b8;line-height:1.45;">
                ${
                  recording
                    ? '<strong style="color:#fbbf24;">Recording active!</strong> Move both sticks in full circles to all corners, roll the gimbal dial, and flip the N/S/M switch — then click <strong>Finish &amp; Save</strong>.'
                    : 'Click <strong>Auto-Map All 4 Sticks</strong> to fix wrong axes &amp; inversions automatically. Then optionally click <strong>Capture Center</strong> &amp; <strong>Record Min / Max</strong>.'
                }
              </div>
            </div>
          </div>

          <div class="section-title">3. Channel Mapping (Click axis button, then push stick in positive direction)</div>
          <div class="card-box">
            ${CHANNELS.map((ch) => {
              const cal = cfg.axes[ch.key];
              const isListening = this.listeningAxis === ch.key;
              return `
                <div class="axis-row">
                  <div>
                    <div style="font-weight:700;">${ch.label}</div>
                    <div style="font-size:10px;color:#94a3b8;">${ch.hint}</div>
                  </div>
                  <div class="meter-bg">
                    <div class="meter-center-tick"></div>
                    <div class="meter-fill" data-meter="${ch.key}" style="left:50%;width:0%;"></div>
                  </div>
                  <div style="font-family:var(--font-mono);text-align:right;" data-val="${ch.key}">0.00</div>
                  <button class="secondary-btn ${isListening ? 'listening' : ''}" data-bind-axis="${ch.key}">
                    ${isListening ? ch.promptDir : cal.axisIndex >= 0 ? `Axis ${cal.axisIndex}` : 'Bind'}
                  </button>
                  <label style="display:flex;align-items:center;gap:4px;cursor:pointer;font-size:11px;">
                    <input type="checkbox" data-invert="${ch.key}" ${cal.inverted ? 'checked' : ''} />
                    Inv
                  </label>
                  <button class="secondary-btn" data-clear-axis="${ch.key}" title="Unbind channel" style="padding:4px 0;text-align:center;">×</button>
                </div>
              `;
            }).join('')}
          </div>

          <div class="grid-2" style="margin-top:12px;">
            <div class="card-box">
              <div class="section-title" style="margin-top:0;">4. Deadzone, Expo &amp; Betaflight Rate Curve</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
                <button class="secondary-btn" data-rate-preset="cine" style="font-size:11px;padding:4px 8px;">Cine Smooth</button>
                <button class="secondary-btn" data-rate-preset="avata2" style="font-size:11px;padding:4px 8px;">Avata 2 Stock</button>
                <button class="secondary-btn" data-rate-preset="freestyle" style="font-size:11px;padding:4px 8px;">Freestyle</button>
                <button class="secondary-btn" data-rate-preset="racer" style="font-size:11px;padding:4px 8px;">Pro Racer</button>
              </div>
              <svg viewBox="0 0 242 126" style="width:100%;height:122px;background:rgba(2,6,23,0.65);border:1px solid rgba(148,163,184,0.2);border-radius:10px;margin-bottom:10px;">
                <g stroke="rgba(148,163,184,0.16)" stroke-width="1">
                  <line x1="26" y1="12" x2="230" y2="12" />
                  <line x1="26" y1="36" x2="230" y2="36" />
                  <line x1="26" y1="60" x2="230" y2="60" />
                  <line x1="26" y1="84" x2="230" y2="84" />
                  <line x1="26" y1="108" x2="230" y2="108" />
                  <line x1="77" y1="12" x2="77" y2="108" />
                  <line x1="128" y1="12" x2="128" y2="108" />
                  <line x1="179" y1="12" x2="179" y2="108" />
                </g>
                <g fill="#94a3b8" font-size="8" font-family="monospace">
                  <text x="3" y="15">1000</text>
                  <text x="7" y="63">500</text>
                  <text x="15" y="111">0</text>
                  <text x="108" y="121">Stick 50%</text>
                  <text x="206" y="121">100%</text>
                </g>
                <polyline id="rate-curve-yaw" fill="none" stroke="#fbbf24" stroke-width="2" points="${this.buildRatePolyline(cfg.deadzone, cfg.acroRates.expo, cfg.acroRates.yawMaxDegPerSec)}" />
                <polyline id="rate-curve-rp" fill="none" stroke="#38bdf8" stroke-width="2.4" points="${this.buildRatePolyline(cfg.deadzone, cfg.acroRates.expo, cfg.acroRates.rollMaxDegPerSec)}" />
                <polyline id="rate-curve-thr" fill="none" stroke="#4ade80" stroke-width="1.8" stroke-dasharray="4 2" points="${this.buildThrottlePolyline(cfg.throttleMid, cfg.throttleExpo)}" />
                <circle id="rate-live-dot" cx="26" cy="108" r="4" fill="#ffffff" stroke="#38bdf8" stroke-width="2" style="opacity:0.35;" />
                <text x="32" y="24" fill="#38bdf8" font-size="8" font-weight="bold">R/P (${cfg.acroRates.rollMaxDegPerSec}°/s)</text>
                <text x="108" y="24" fill="#fbbf24" font-size="8" font-weight="bold">Yaw (${cfg.acroRates.yawMaxDegPerSec}°/s)</text>
                <text x="178" y="24" fill="#4ade80" font-size="8" font-weight="bold">Thr (${Math.round(cfg.throttleMid * 100)}%)</text>
              </svg>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Stick Deadzone</span>
                  <span id="val-deadzone">${Math.round(cfg.deadzone * 100)}%</span>
                </div>
                <input type="range" id="cal-deadzone" min="0" max="0.15" step="0.005" value="${cfg.deadzone}" />
              </div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Stabilized Expo (Cine/Normal/Sport)</span>
                  <span id="val-stab-expo">${Math.round(cfg.stabilizedExpo * 100)}%</span>
                </div>
                <input type="range" id="cal-stab-expo" min="0" max="0.75" step="0.05" value="${cfg.stabilizedExpo}" />
              </div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Expo</span>
                  <span id="val-acro-expo">${Math.round(cfg.acroRates.expo * 100)}%</span>
                </div>
                <input type="range" id="cal-acro-expo" min="0" max="0.8" step="0.05" value="${cfg.acroRates.expo}" />
              </div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Roll / Pitch Max Rate</span>
                  <span id="val-acro-rp">${cfg.acroRates.rollMaxDegPerSec}°/s</span>
                </div>
                <input type="range" id="cal-acro-rp" min="250" max="1000" step="10" value="${cfg.acroRates.rollMaxDegPerSec}" />
              </div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Throttle Mid (Hover Point)</span>
                  <span id="val-thr-mid">${Math.round(cfg.throttleMid * 100)}%</span>
                </div>
                <input type="range" id="cal-thr-mid" min="0.25" max="0.60" step="0.01" value="${cfg.throttleMid}" />
              </div>
              <div class="setting-row">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Throttle Expo (Hover Softening)</span>
                  <span id="val-thr-expo">${Math.round(cfg.throttleExpo * 100)}%</span>
                </div>
                <input type="range" id="cal-thr-expo" min="0" max="0.7" step="0.05" value="${cfg.throttleExpo}" />
              </div>
              <div class="setting-row" style="margin-bottom:0;">
                <div style="display:flex;justify-content:space-between;">
                  <span>Acro Yaw Max Rate</span>
                  <span id="val-acro-yaw">${cfg.acroRates.yawMaxDegPerSec}°/s</span>
                </div>
                <input type="range" id="cal-acro-yaw" min="200" max="800" step="10" value="${cfg.acroRates.yawMaxDegPerSec}" />
              </div>
            </div>

            <div class="card-box">
              <div class="section-title" style="margin-top:0;">5. Controller Buttons &amp; Switches</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <button class="primary-btn" id="cal-ms-start" style="font-size:12px;">Auto-Map 3-Pos Mode Switch (N / S / M)</button>
              </div>
              <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;line-height:1.4;">
                For the N/S/M switch, use <strong>Auto-Map 3-Pos Mode Switch</strong> above (handles 2-button &amp; middle-off DJI switches!). For RTH &amp; other buttons, click a slot then press the physical button. If macOS hides buttons, connect <strong>Direct USB (WebHID)</strong> below first.
              </div>
              ${BUTTON_ITEMS.map((b) => {
                const trigger = cfg.buttons[b.key];
                const isListening = this.listeningButton === b.key;
                return `
                  <div class="setting-row-inline" style="gap:6px;margin-bottom:7px;">
                    <span style="flex:1;">${b.label}</span>
                    <button class="secondary-btn ${isListening ? 'listening' : ''}" data-bind-btn="${b.key}">
                      ${isListening ? 'Press / Flip...' : formatTriggerLabel(trigger)}
                    </button>
                    <button class="secondary-btn" data-clear-btn="${b.key}" title="Unbind" style="padding:5px 8px;">×</button>
                  </div>
                `;
              }).join('')}

              <div class="section-title" style="margin-top:14px;">Direct USB Buttons (WebHID · DJI VID 0x2ca3)</div>
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px;">
                <button class="${hid.connected ? 'secondary-btn' : 'primary-btn'}" id="cal-webhid-btn" ${hid.supported ? '' : 'disabled'}>
                  ${hid.connected ? 'Reconnect Direct USB (WebHID)' : 'Connect Direct USB (WebHID)'}
                </button>
                ${
                  hid.connected
                    ? '<button class="secondary-btn" id="cal-webhid-disc">Disconnect</button>'
                    : ''
                }
              </div>
              <div data-live="webhid" style="font-family:var(--font-mono);font-size:10px;color:#94a3b8;word-break:break-all;">
                ${
                  hid.supported
                    ? hid.connected
                      ? `${hid.deviceName} connected — now click any Bind button above and press physical DJI buttons!`
                      : 'On macOS, Chrome Gamepad API often hides DJI RC 3 buttons/switches. Connect WebHID to read raw USB packets directly!'
                    : 'WebHID API not available in this browser (use Chrome or Edge for direct DJI USB buttons).'
                }
              </div>
            </div>
          </div>

          <div class="section-title">Live Raw USB Gamepad Monitor</div>
          <div class="raw-axes-grid" data-live="raw-axes"></div>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  private attachEvents(): void {
    this.root.querySelector('#cal-close')?.addEventListener('click', () => this.close());
    this.root.querySelector('#cal-factory-reset')?.addEventListener('click', () => {
      this.controller.factoryResetAll();
      this.wizardStepIndex = -1;
      this.listeningAxis = null;
      this.listeningButton = null;
      this.statusBanner = 'Factory reset complete! All stick ranges, centers & buttons restored to clean defaults.';
      this.render();
    });
    this.root.querySelector('#cal-reset-sticks-btn')?.addEventListener('click', () => {
      this.controller.resetSticksKeepButtons();
      this.wizardStepIndex = -1;
      this.listeningAxis = null;
      this.statusBanner = 'Stick axes, centers & min/max reset to clean defaults (your RTH & N/S/M button bindings were preserved!).';
      this.render();
    });
    this.root.querySelector('#cal-backdrop')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'cal-backdrop') this.close();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.preset as ControllerPresetId;
        this.controller.applyPreset(preset);
        this.statusBanner = `Applied preset: ${btn.textContent}`;
        this.render();
      });
    });

    this.root.querySelector<HTMLSelectElement>('#cal-stick-mode')?.addEventListener('change', (e) => {
      const mode = (e.target as HTMLSelectElement).value as StickMode;
      this.controller.setStickMode(mode);
      this.statusBanner = `Switched to ${mode.toUpperCase()} stick layout`;
      this.render();
    });

    this.root.querySelector<HTMLInputElement>('#cal-spring')?.addEventListener('change', (e) => {
      const checked = (e.target as HTMLInputElement).checked;
      const cfg = this.controller.getConfig();
      this.controller.setConfig({ ...cfg, throttleSelfCentering: checked });
      this.render();
    });

    this.root.querySelector('#cal-wizard-btn')?.addEventListener('click', () => {
      const snap = this.controller.getGamepadSnapshot();
      if (!snap.connected) {
        this.statusBanner = 'Connect your DJI controller and wiggle a stick before starting Auto-Map.';
        this.render();
        return;
      }
      this.listeningAxis = null;
      this.listeningButton = null;
      this.wizardStepIndex = 0;
      this.wizardUsedAxes.clear();
      this.listeningAxisBaseline = [...snap.axes];
      this.wizardCooldownUntil = performance.now() + 200;
      this.statusBanner = '';
      this.render();
    });

    this.root.querySelector('#cal-wizard-cancel')?.addEventListener('click', () => {
      this.wizardStepIndex = -1;
      this.wizardUsedAxes.clear();
      this.render();
    });

    this.root.querySelector('#cal-ms-start')?.addEventListener('click', () => {
      const snap = this.controller.getGamepadSnapshot();
      const hidConnected = this.controller.getWebHIDStatus().connected;
      if (!snap.connected && !hidConnected) {
        this.statusBanner = 'Connect your DJI controller (or Direct USB WebHID) before mapping the Mode Switch.';
        this.render();
        return;
      }
      this.wizardStepIndex = -1;
      this.listeningAxis = null;
      this.listeningButton = null;
      this.modeSwitchSnapshots = {};
      this.modeSwitchWizardStep = 'N';
      this.render();
    });

    this.root.querySelector('#cal-ms-cancel')?.addEventListener('click', () => {
      this.modeSwitchWizardStep = 'idle';
      this.modeSwitchSnapshots = {};
      this.render();
    });

    this.root.querySelector('#cal-ms-capture')?.addEventListener('click', () => {
      const step = this.modeSwitchWizardStep;
      if (step === 'idle') return;
      const snap = this.controller.getGamepadSnapshot();
      this.modeSwitchSnapshots[step] = {
        buttons: snap.buttons.map((b) => b.pressed || b.value > 0.5),
        axes: [...snap.axes],
        hid: this.controller.getWebHIDReportsSnapshot(),
      };
      if (step === 'N') {
        this.modeSwitchWizardStep = 'S';
      } else if (step === 'S') {
        this.modeSwitchWizardStep = 'M';
      } else {
        this.modeSwitchWizardStep = 'idle';
        this.solveModeSwitchFromSnapshots();
      }
      this.render();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-clear-axis]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ch = btn.dataset.clearAxis as ControlChannel;
        const cfg = this.controller.getConfig();
        this.controller.setConfig({
          ...cfg,
          preset: 'custom',
          axes: {
            ...cfg.axes,
            [ch]: { ...cfg.axes[ch], axisIndex: -1 },
          },
        });
        this.statusBanner = `Unbound ${ch.toUpperCase()}`;
        this.render();
      });
    });

    this.root.querySelector('#cal-center-btn')?.addEventListener('click', () => {
      const ok = this.controller.captureCenters();
      this.statusBanner = ok
        ? 'Captured resting stick centers!'
        : 'Connect a USB controller first to capture center positions.';
      this.render();
    });

    this.root.querySelector('#cal-minmax-btn')?.addEventListener('click', () => {
      if (this.controller.isRecordingMinMax()) {
        this.controller.stopAndApplyMinMaxRecording();
        this.statusBanner = 'Saved calibrated stick min/max travel ranges!';
      } else {
        const ok = this.controller.startMinMaxRecording();
        this.statusBanner = ok
          ? 'Move all sticks in full circles & flip switches, then click Finish.'
          : 'Connect a USB controller first to record min/max ranges.';
      }
      this.render();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-bind-axis]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ch = btn.dataset.bindAxis as ControlChannel;
        const snap = this.controller.getGamepadSnapshot();
        if (!snap.connected) {
          this.statusBanner = 'Plug in your controller and wiggle a stick before binding.';
          this.render();
          return;
        }
        this.listeningButton = null;
        this.listeningAxis = this.listeningAxis === ch ? null : ch;
        this.listeningAxisBaseline = [...snap.axes];
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLInputElement>('[data-invert]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const ch = chk.dataset.invert as ControlChannel;
        const cfg = this.controller.getConfig();
        this.controller.setConfig({
          ...cfg,
          preset: 'custom',
          axes: {
            ...cfg.axes,
            [ch]: { ...cfg.axes[ch], inverted: chk.checked },
          },
        });
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-bind-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.bindBtn as keyof ButtonBindings;
        const snap = this.controller.getGamepadSnapshot();
        const hidConnected = this.controller.getWebHIDStatus().connected;
        if (!snap.connected && !hidConnected) {
          this.statusBanner = 'Plug in your DJI controller (or connect Direct USB WebHID) first.';
          this.render();
          return;
        }
        this.listeningAxis = null;
        this.wizardStepIndex = -1;
        this.listeningButton = this.listeningButton === key ? null : key;
        this.listeningBtnBaseline = snap.buttons.map((b) => b.pressed || b.value > 0.5);
        this.listeningBtnAxisBaseline = [...snap.axes];
        this.listeningHidBaseline = this.controller.getWebHIDReportsSnapshot();
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-clear-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.clearBtn as keyof ButtonBindings;
        const cfg = this.controller.getConfig();
        this.controller.setConfig({
          ...cfg,
          preset: 'custom',
          buttons: {
            ...cfg.buttons,
            [key]: { type: 'none' },
          },
        });
        this.statusBanner = `Cleared binding for ${key}`;
        this.render();
      });
    });

    // Rate presets
    this.root.querySelectorAll<HTMLButtonElement>('[data-rate-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.ratePreset;
        const cfg = this.controller.getConfig();
        const map: Record<string, { rp: number; yaw: number; expo: number; stabExpo: number }> = {
          cine: { rp: 400, yaw: 320, expo: 0.55, stabExpo: 0.45 },
          avata2: { rp: 600, yaw: 450, expo: 0.35, stabExpo: 0.25 },
          freestyle: { rp: 780, yaw: 560, expo: 0.32, stabExpo: 0.2 },
          racer: { rp: 950, yaw: 680, expo: 0.2, stabExpo: 0.15 },
        };
        const p = map[preset ?? 'avata2'] ?? map.avata2;
        this.controller.setConfig({
          ...cfg,
          stabilizedExpo: p.stabExpo,
          acroRates: {
            rollMaxDegPerSec: p.rp,
            pitchMaxDegPerSec: p.rp,
            yawMaxDegPerSec: p.yaw,
            expo: p.expo,
          },
        });
        this.statusBanner = `Applied rate preset: ${btn.textContent} (${p.rp}°/s Roll/Pitch · ${p.yaw}°/s Yaw)`;
        this.render();
      });
    });

    // Tuning sliders
    const refreshCurves = () => {
      const c = this.controller.getConfig();
      const rpLine = this.root.querySelector('#rate-curve-rp');
      const yawLine = this.root.querySelector('#rate-curve-yaw');
      if (rpLine) {
        rpLine.setAttribute(
          'points',
          this.buildRatePolyline(c.deadzone, c.acroRates.expo, c.acroRates.rollMaxDegPerSec)
        );
      }
      if (yawLine) {
        yawLine.setAttribute(
          'points',
          this.buildRatePolyline(c.deadzone, c.acroRates.expo, c.acroRates.yawMaxDegPerSec)
        );
      }
      const thrLine = this.root.querySelector('#rate-curve-thr');
      if (thrLine) {
        thrLine.setAttribute('points', this.buildThrottlePolyline(c.throttleMid, c.throttleExpo));
      }
    };

    const bindSlider = (id: string, onChange: (val: number) => void) => {
      this.root.querySelector<HTMLInputElement>(id)?.addEventListener('input', (e) => {
        onChange(parseFloat((e.target as HTMLInputElement).value));
        refreshCurves();
      });
    };

    bindSlider('#cal-deadzone', (v) => {
      const cfg = this.controller.getConfig();
      this.controller.setConfig({ ...cfg, deadzone: v });
      const el = this.root.querySelector('#val-deadzone');
      if (el) el.textContent = `${Math.round(v * 100)}%`;
    });

    bindSlider('#cal-stab-expo', (v) => {
      const cfg = this.controller.getConfig();
      this.controller.setConfig({ ...cfg, stabilizedExpo: v });
      const el = this.root.querySelector('#val-stab-expo');
      if (el) el.textContent = `${Math.round(v * 100)}%`;
    });

    bindSlider('#cal-acro-expo', (v) => {
      const cfg = this.controller.getConfig();
      this.controller.setConfig({
        ...cfg,
        acroRates: { ...cfg.acroRates, expo: v },
      });
      const el = this.root.querySelector('#val-acro-expo');
      if (el) el.textContent = `${Math.round(v * 100)}%`;
    });

    bindSlider('#cal-acro-rp', (v) => {
      const cfg = this.controller.getConfig();
      this.controller.setConfig({
        ...cfg,
        acroRates: { ...cfg.acroRates, rollMaxDegPerSec: v, pitchMaxDegPerSec: v },
      });
      const el = this.root.querySelector('#val-acro-rp');
      if (el) el.textContent = `${Math.round(v)}°/s`;
    });

    bindSlider('#cal-thr-mid', (v) => {
      const cfg = this.controller.getConfig();
      this.controller.setConfig({ ...cfg, throttleMid: v });
      const el = this.root.querySelector('#val-thr-mid');
      if (el) el.textContent = `${Math.round(v * 100)}%`;
    });

    bindSlider('#cal-thr-expo', (v) => {
      const cfg = this.controller.getConfig();
      this.controller.setConfig({ ...cfg, throttleExpo: v });
      const el = this.root.querySelector('#val-thr-expo');
      if (el) el.textContent = `${Math.round(v * 100)}%`;
    });

    bindSlider('#cal-acro-yaw', (v) => {
      const cfg = this.controller.getConfig();
      this.controller.setConfig({
        ...cfg,
        acroRates: { ...cfg.acroRates, yawMaxDegPerSec: v },
      });
      const el = this.root.querySelector('#val-acro-yaw');
      if (el) el.textContent = `${Math.round(v)}°/s`;
    });

    this.root.querySelector('#cal-webhid-btn')?.addEventListener('click', async () => {
      await this.controller.connectWebHID();
      this.render();
    });

    this.root.querySelector('#cal-webhid-disc')?.addEventListener('click', () => {
      this.controller.disconnectWebHID();
      this.render();
    });
  }

  private buildRatePolyline(deadzone: number, expo: number, maxDegPerSec: number): string {
    const pts: string[] = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const stick = i / steps;
      const rate = applyDeadzoneAndExpo(stick, deadzone, expo) * maxDegPerSec;
      const x = 26 + stick * 204;
      const y = 108 - Math.min(1, rate / 1000) * 96;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }

  private buildThrottlePolyline(mid: number, expo: number): string {
    const pts: string[] = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const stick = i / steps;
      const out = applyThrottleExpo(stick, mid, expo);
      const x = 26 + stick * 204;
      const y = 108 - out * 96;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }

  private solveModeSwitchFromSnapshots(): void {
    const sN = this.modeSwitchSnapshots.N;
    const sS = this.modeSwitchSnapshots.S;
    const sM = this.modeSwitchSnapshots.M;
    if (!sN || !sS || !sM) return;

    const cfg = this.controller.getConfig();
    let trigN: DigitalTrigger | null = null;
    let trigS: DigitalTrigger | null = null;
    let trigM: DigitalTrigger | null = null;

    // 1. Check Gamepad API buttons (supports both 3-button AND 2-button middle-OFF DJI switches!)
    const btnLen = Math.min(sN.buttons.length, sS.buttons.length, sM.buttons.length);
    const activeOnlyN: number[] = [];
    const activeOnlyS: number[] = [];
    const activeOnlyM: number[] = [];
    for (let i = 0; i < btnLen; i++) {
      const n = sN.buttons[i];
      const s = sS.buttons[i];
      const m = sM.buttons[i];
      if (n && !s && !m) activeOnlyN.push(i);
      if (!n && s && !m) activeOnlyS.push(i);
      if (!n && !s && m) activeOnlyM.push(i);
    }

    if (activeOnlyN.length > 0 && activeOnlyM.length > 0) {
      trigN = { type: 'gamepad_button', index: activeOnlyN[0] };
      trigM = { type: 'gamepad_button', index: activeOnlyM[0] };
      trigS =
        activeOnlyS.length > 0
          ? { type: 'gamepad_button', index: activeOnlyS[0] }
          : {
              type: 'gamepad_button_neither',
              indexA: activeOnlyN[0],
              indexB: activeOnlyM[0],
            };
    }

    // 2. Check auxiliary Gamepad axes (non-stick axis that changes cleanly across N, S, M)
    if (!trigN) {
      const stickAxes = new Set([
        cfg.axes.throttle.axisIndex,
        cfg.axes.yaw.axisIndex,
        cfg.axes.pitch.axisIndex,
        cfg.axes.roll.axisIndex,
      ]);
      const axisLen = Math.min(sN.axes.length, sS.axes.length, sM.axes.length);
      for (let i = 0; i < axisLen; i++) {
        if (stickAxes.has(i)) continue;
        const aN = sN.axes[i];
        const aS = sS.axes[i];
        const aM = sM.axes[i];
        if (Math.abs(aN - aS) > 0.35 && Math.abs(aS - aM) > 0.35 && Math.abs(aN - aM) > 0.6) {
          trigN = { type: 'gamepad_axis', index: i, targetValue: aN };
          trigS = { type: 'gamepad_axis', index: i, targetValue: aS };
          trigM = { type: 'gamepad_axis', index: i, targetValue: aM };
          break;
        }
      }
    }

    // 3. Check Direct USB WebHID bytes (finds clean multi-bit state byte across N, S, M!)
    if (!trigN && sN.hid.size > 0) {
      for (const [reportId, bN] of sN.hid.entries()) {
        const bS = sS.hid.get(reportId);
        const bM = sM.hid.get(reportId);
        if (!bS || !bM) continue;
        const len = Math.min(bN.length, bS.length, bM.length);
        for (let byteIdx = 0; byteIdx < len; byteIdx++) {
          const vN = bN[byteIdx];
          const vS = bS[byteIdx];
          const vM = bM[byteIdx];
          const mask = (vN ^ vS) | (vS ^ vM) | (vN ^ vM);
          const bitCount = mask.toString(2).replace(/0/g, '').length;
          // Distinct 3-state encoding in 2..3 bits (not noisy analog stick bytes)
          if (mask !== 0 && bitCount <= 3 && (vN & mask) !== (vS & mask) && (vS & mask) !== (vM & mask)) {
            trigN = { type: 'hid_masked_val', reportId, byteIndex: byteIdx, mask, value: vN & mask };
            trigS = { type: 'hid_masked_val', reportId, byteIndex: byteIdx, mask, value: vS & mask };
            trigM = { type: 'hid_masked_val', reportId, byteIndex: byteIdx, mask, value: vM & mask };
            break;
          }
        }
        if (trigN) break;
      }
    }

    if (trigN && trigS && trigM) {
      this.controller.setConfig({
        ...cfg,
        preset: 'custom',
        buttons: {
          ...cfg.buttons,
          modeNormal: trigN,
          modeSport: trigS,
          modeAcro: trigM,
        },
      });
      this.statusBanner = `Mode Switch Mapped! N=${formatTriggerLabel(trigN)} · S=${formatTriggerLabel(trigS)} · M=${formatTriggerLabel(trigM)}`;
    } else {
      this.statusBanner =
        'No switch signal detected across N / S / M in Gamepad API. Click "Connect Direct USB (WebHID)" below and run the Mode Switch Wizard again!';
    }
  }
}
