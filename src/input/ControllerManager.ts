import {
  AxisCalibration,
  ButtonBindings,
  ControlChannel,
  ControlInput,
  ControllerConfig,
  ControllerPresetId,
  DigitalTrigger,
  FlightMode,
  StickMode,
} from '../types';

const STORAGE_KEY = 'dji_drone_sim_controller_config_v3';

export interface GamepadSnapshot {
  connected: boolean;
  id: string;
  mapping: string;
  index: number;
  isDJI: boolean;
  axes: number[];
  buttons: { pressed: boolean; value: number }[];
}

export interface WebHIDStatus {
  supported: boolean;
  connected: boolean;
  deviceName: string;
  vendorId: number;
  productId: number;
  lastReportId: number;
  lastReportBytes: number[];
  lastReportHex: string;
  reportCount: number;
}

export interface ActionEvents {
  reset: boolean;
  rth: boolean;
  rthShortTap: boolean;
  cameraToggle: boolean;
  gimbalSnap: boolean;
  cycleNdFilter: boolean;
  armToggle: boolean;
  pause: boolean;
  turtleFlip: boolean;
  quickFlip: 'frontflip' | 'backflip' | 'roll_left' | 'roll_right' | 'drift_180' | null;
  modeSelect: FlightMode | null;
  brakePressed: boolean;
}

function defaultAxis(axisIndex: number, inverted = false): AxisCalibration {
  return {
    axisIndex,
    min: -1,
    center: 0,
    max: 1,
    inverted,
  };
}

function gpBtn(index: number): DigitalTrigger {
  return index >= 0 ? { type: 'gamepad_button', index } : { type: 'none' };
}

function defaultButtons(overrides: Partial<ButtonBindings> = {}): ButtonBindings {
  return {
    rth: { type: 'none' },
    reset: { type: 'none' },
    cameraToggle: { type: 'none' },
    gimbalUp: { type: 'none' },
    gimbalDown: { type: 'none' },
    gimbalSnap: { type: 'none' },
    quickFlip: { type: 'none' },
    drift180: { type: 'none' },
    turtleFlip: { type: 'none' },
    modeNormal: { type: 'none' },
    modeSport: { type: 'none' },
    modeAcro: { type: 'none' },
    pause: { type: 'none' },
    ...overrides,
  };
}

export function formatTriggerLabel(trigger: DigitalTrigger): string {
  if (trigger.type === 'none') return 'Bind';
  if (trigger.type === 'gamepad_button') return `Btn ${trigger.index}`;
  if (trigger.type === 'gamepad_button_neither') {
    return `Mid (!B${trigger.indexA}&!B${trigger.indexB})`;
  }
  if (trigger.type === 'gamepad_axis') {
    const pos = trigger.targetValue > 0.3 ? '+' : trigger.targetValue < -0.3 ? '−' : '0';
    return `Axis ${trigger.index} (${pos})`;
  }
  if (trigger.type === 'hid_masked_val') {
    return `HID[${trigger.byteIndex}]=0x${trigger.value.toString(16)}`;
  }
  const bit = Math.round(Math.log2(trigger.bitMask));
  return `HID[${trigger.byteIndex}].b${bit}`;
}

export function createPresetConfig(
  preset: ControllerPresetId,
  stickMode: StickMode = 'mode2'
): ControllerConfig {
  // Base physical axes in Mode 2 layout:
  // DJI FPV RC 2/3 over macOS USB-C HID typically maps:
  //   Axis 0 = Right Stick X (Roll)
  //   Axis 1 = Right Stick Y (Pitch)
  //   Axis 2 = Left Stick Y (Throttle)
  //   Axis 3 = Left Stick X (Yaw)
  //   Axis 4 = Gimbal Dial (or S1)
  //   Axis 5 = Flight Mode 3-pos Switch (N/S/M)
  let leftX: AxisCalibration;
  let leftY: AxisCalibration;
  let rightX: AxisCalibration;
  let rightY: AxisCalibration;
  let gimbal: AxisCalibration;
  let modeSwitch: AxisCalibration;
  let throttleSelfCentering = false;
  let buttons: ButtonBindings = defaultButtons();

  if (preset === 'dji_fpv_rc3') {
    // Official DJI FPV Remote Controller 3 (VID 0x2CA3, PID 0x1021) raw USB HID Mode 2:
    // Axis 0 (X)  = Right Stick Horizontal (Roll)
    // Axis 1 (Y)  = Right Stick Vertical   (Pitch)
    // Axis 2 (Z)  = Left Stick Vertical    (Throttle — ships self-centering until F2 screw is tightened)
    // Axis 3 (Rx) = Left Stick Horizontal  (Yaw)
    // Axis 4 (Ry) = Top-Left Gimbal Dial   (Proportional camera tilt)
    rightX = defaultAxis(0, false);
    rightY = defaultAxis(1, false);
    leftY = defaultAxis(2, false);
    leftX = defaultAxis(3, false);
    gimbal = defaultAxis(4, false);
    modeSwitch = defaultAxis(-1, false);
    throttleSelfCentering = true;
    buttons = defaultButtons({
      cameraToggle: gpBtn(0),
      reset: gpBtn(1),
      quickFlip: gpBtn(2),
      rth: gpBtn(3),
      modeNormal: gpBtn(4),
      modeSport: gpBtn(5),
      modeAcro: gpBtn(6),
    });
  } else if (preset === 'dji_fpv_rc3_std') {
    // Official DJI FPV Remote Controller 3 when macOS GameController / bridge exposes "standard" mapping:
    leftX = defaultAxis(0, false);
    leftY = defaultAxis(1, true);
    rightX = defaultAxis(2, false);
    rightY = defaultAxis(3, true);
    gimbal = defaultAxis(-1, false);
    modeSwitch = defaultAxis(-1, false);
    throttleSelfCentering = true;
    buttons = defaultButtons({
      cameraToggle: gpBtn(0),
      reset: gpBtn(1),
      quickFlip: gpBtn(2),
      rth: gpBtn(3),
      pause: gpBtn(9),
    });
  } else if (preset === 'dji_fpv_rc2') {
    rightX = defaultAxis(0, false);
    rightY = defaultAxis(1, false);
    leftY = defaultAxis(2, false);
    leftX = defaultAxis(3, false);
    gimbal = defaultAxis(4, false);
    modeSwitch = defaultAxis(-1, false);
    throttleSelfCentering = false;
    buttons = defaultButtons({
      cameraToggle: gpBtn(0),
      reset: gpBtn(1),
      quickFlip: gpBtn(2),
      rth: gpBtn(3),
    });
  } else {
    // Standard Xbox / DualSense gamepad (Mode 2)
    leftX = defaultAxis(0, false);
    leftY = defaultAxis(1, true);
    rightX = defaultAxis(2, false);
    rightY = defaultAxis(3, true);
    gimbal = defaultAxis(-1, false);
    modeSwitch = defaultAxis(-1, false);
    throttleSelfCentering = true;
    buttons = defaultButtons({
      cameraToggle: gpBtn(1),
      rth: gpBtn(2),
      reset: gpBtn(3),
      quickFlip: gpBtn(0),
      pause: gpBtn(9),
    });
  }

  const axes = mapPhysicalToStickMode(stickMode, leftX, leftY, rightX, rightY, gimbal, modeSwitch);

  return {
    preset,
    stickMode,
    throttleSelfCentering,
    deadzone: 0.04,
    stabilizedExpo: 0.28,
    throttleMid: 0.44,
    throttleExpo: 0.3,
    acroRates: {
      rollMaxDegPerSec: 720,
      pitchMaxDegPerSec: 720,
      yawMaxDegPerSec: 540,
      expo: 0.35,
    },
    axes,
    buttons,
  };
}

function mapPhysicalToStickMode(
  mode: StickMode,
  leftX: AxisCalibration,
  leftY: AxisCalibration,
  rightX: AxisCalibration,
  rightY: AxisCalibration,
  gimbal: AxisCalibration,
  modeSwitch: AxisCalibration
): Record<ControlChannel, AxisCalibration> {
  if (mode === 'mode1') {
    // Mode 1: Left = Pitch/Yaw, Right = Throttle/Roll
    return {
      throttle: { ...rightY },
      yaw: { ...leftX },
      pitch: { ...leftY },
      roll: { ...rightX },
      gimbal: { ...gimbal },
      modeSwitch: { ...modeSwitch },
    };
  }
  if (mode === 'mode3') {
    // Mode 3: Left = Pitch/Roll, Right = Throttle/Yaw
    return {
      throttle: { ...rightY },
      yaw: { ...rightX },
      pitch: { ...leftY },
      roll: { ...leftX },
      gimbal: { ...gimbal },
      modeSwitch: { ...modeSwitch },
    };
  }
  // Mode 2 (DJI default): Left = Throttle/Yaw, Right = Pitch/Roll
  return {
    throttle: { ...leftY },
    yaw: { ...leftX },
    pitch: { ...rightY },
    roll: { ...rightX },
    gimbal: { ...gimbal },
    modeSwitch: { ...modeSwitch },
  };
}

export function applyStickModeChange(
  config: ControllerConfig,
  nextMode: StickMode
): ControllerConfig {
  if (config.stickMode === nextMode) return config;

  // Recover physical stick assignments from current stickMode
  let leftX: AxisCalibration;
  let leftY: AxisCalibration;
  let rightX: AxisCalibration;
  let rightY: AxisCalibration;

  if (config.stickMode === 'mode1') {
    leftX = config.axes.yaw;
    leftY = config.axes.pitch;
    rightX = config.axes.roll;
    rightY = config.axes.throttle;
  } else if (config.stickMode === 'mode3') {
    leftX = config.axes.roll;
    leftY = config.axes.pitch;
    rightX = config.axes.yaw;
    rightY = config.axes.throttle;
  } else {
    leftX = config.axes.yaw;
    leftY = config.axes.throttle;
    rightX = config.axes.roll;
    rightY = config.axes.pitch;
  }

  return {
    ...config,
    stickMode: nextMode,
    axes: mapPhysicalToStickMode(
      nextMode,
      leftX,
      leftY,
      rightX,
      rightY,
      config.axes.gimbal,
      config.axes.modeSwitch
    ),
  };
}

export function applyThrottleExpo(t01: number, mid: number, expo: number): number {
  const t = Math.max(0, Math.min(1, t01));
  const m = Math.max(0.15, Math.min(0.85, mid));
  if (expo <= 0.001) return t;
  const span = t >= m ? 1 - m : m;
  const x = (t - m) / span; // -1..+1 centered on hover point m
  const shaped = x * (1 - expo) + x * x * x * expo;
  return Math.max(0, Math.min(1, m + shaped * span));
}

export function applyDeadzoneAndExpo(value: number, deadzone: number, expo: number): number {
  const clamped = Math.max(-1, Math.min(1, value));
  const abs = Math.abs(clamped);
  if (abs <= deadzone) return 0;
  const sign = Math.sign(clamped);
  const rescaled = (abs - deadzone) / (1 - deadzone);
  const shaped = rescaled * (1 - expo) + rescaled * rescaled * rescaled * expo;
  return sign * Math.max(0, Math.min(1, shaped));
}

export function normalizeCalibratedAxis(raw: number, cal: AxisCalibration): number {
  const spanPos = Math.max(0.05, cal.max - cal.center);
  const spanNeg = Math.max(0.05, cal.center - cal.min);
  let normalized = raw >= cal.center ? (raw - cal.center) / spanPos : (raw - cal.center) / spanNeg;
  normalized = Math.max(-1, Math.min(1, normalized));
  return cal.inverted ? -normalized : normalized;
}

export class ControllerManager {
  private config: ControllerConfig;
  private keysPressed = new Set<string>();
  private keyJustPressed = new Set<string>();
  private prevTriggerStates: Partial<Record<keyof ButtonBindings, boolean>> = {};
  private rthHoldSec = 0;
  private rthHoldTriggered = false;
  private prevModeSwitchZone: FlightMode | null = null;
  private keyboardAcroThrottle = 0.0;
  private activeGamepadIndex: number | null = null;
  private hasAutoDetectedPreset = false;

  // Calibration recording state
  private recordingMinMax = false;
  private recordedMin: number[] = [];
  private recordedMax: number[] = [];

  // WebHID direct USB state (reads raw DJI HID buttons/switches even if macOS Gamepad API hides them!)
  private hidDevice: HIDDevice | null = null;
  private hidReportsById = new Map<number, number[]>();
  private hidStatus: WebHIDStatus = {
    supported: typeof navigator !== 'undefined' && 'hid' in navigator,
    connected: false,
    deviceName: '',
    vendorId: 0,
    productId: 0,
    lastReportId: 0,
    lastReportBytes: [],
    lastReportHex: '',
    reportCount: 0,
  };

  private onConfigChangedCallbacks: Array<(cfg: ControllerConfig) => void> = [];

  constructor() {
    this.config = this.loadConfig();
    this.bindWindowEvents();
  }

  private bindWindowEvents(): void {
    window.addEventListener('keydown', (e) => {
      // Ignore keyboard flight keys when typing inside an input/select
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      const code = e.code;
      if (
        code === 'Space' ||
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight'
      ) {
        e.preventDefault();
      }
      if (!this.keysPressed.has(code)) {
        this.keyJustPressed.add(code);
      }
      this.keysPressed.add(code);
    });

    window.addEventListener('keyup', (e) => {
      this.keysPressed.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keysPressed.clear();
    });

    window.addEventListener('gamepadconnected', (e) => {
      const gp = e.gamepad;
      this.activeGamepadIndex = gp.index;
      this.autoDetectPresetIfFresh(gp);
    });

    window.addEventListener('gamepaddisconnected', (e) => {
      if (this.activeGamepadIndex === e.gamepad.index) {
        this.activeGamepadIndex = null;
      }
    });
  }

  private autoDetectPresetIfFresh(gp: Gamepad): void {
    if (this.hasAutoDetectedPreset || localStorage.getItem(STORAGE_KEY)) return;
    this.hasAutoDetectedPreset = true;
    const idLower = gp.id.toLowerCase();
    const isDJI = idLower.includes('dji') || idLower.includes('2ca3');
    if (isDJI) {
      if (gp.mapping === 'standard') {
        this.setConfig(createPresetConfig('dji_fpv_rc3_std', this.config.stickMode));
      } else {
        const isRC2 = idLower.includes('controller 2') || idLower.includes('rc 2') || idLower.includes('rc2');
        this.setConfig(
          createPresetConfig(isRC2 ? 'dji_fpv_rc2' : 'dji_fpv_rc3', this.config.stickMode)
        );
      }
    } else {
      this.setConfig(createPresetConfig('standard_gamepad', this.config.stickMode));
    }
  }

  private loadConfig(): ControllerConfig {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ControllerConfig>;
        const fallback = createPresetConfig('dji_fpv_rc3');
        return {
          ...fallback,
          ...parsed,
          acroRates: { ...fallback.acroRates, ...(parsed.acroRates ?? {}) },
          axes: { ...fallback.axes, ...(parsed.axes ?? {}) },
          buttons: { ...fallback.buttons, ...(parsed.buttons ?? {}) },
        };
      }
    } catch {
      // Ignore corrupt localStorage
    }
    return createPresetConfig('dji_fpv_rc3');
  }

  public saveConfig(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.config));
    } catch {
      // Ignore storage quota issues
    }
  }

  public getConfig(): ControllerConfig {
    return this.config;
  }

  public setConfig(next: ControllerConfig): void {
    this.config = next;
    this.saveConfig();
    for (const cb of this.onConfigChangedCallbacks) {
      cb(this.config);
    }
  }

  public onConfigChanged(cb: (cfg: ControllerConfig) => void): () => void {
    this.onConfigChangedCallbacks.push(cb);
    return () => {
      this.onConfigChangedCallbacks = this.onConfigChangedCallbacks.filter((x) => x !== cb);
    };
  }

  public applyPreset(preset: ControllerPresetId): void {
    this.setConfig(createPresetConfig(preset, this.config.stickMode));
  }

  public setStickMode(mode: StickMode): void {
    this.setConfig(applyStickModeChange(this.config, mode));
  }

  public getGamepadSnapshot(): GamepadSnapshot {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp: Gamepad | null = null;

    if (this.activeGamepadIndex !== null && pads[this.activeGamepadIndex]) {
      gp = pads[this.activeGamepadIndex];
    }
    if (!gp) {
      for (const candidate of pads) {
        if (candidate && candidate.connected) {
          // Prefer DJI controller if multiple gamepads exist
          const lower = candidate.id.toLowerCase();
          if (lower.includes('dji') || lower.includes('2ca3')) {
            gp = candidate;
            break;
          }
          if (!gp) gp = candidate;
        }
      }
      if (gp) {
        this.activeGamepadIndex = gp.index;
        this.autoDetectPresetIfFresh(gp);
      }
    }

    if (!gp) {
      return {
        connected: false,
        id: 'No Controller Detected (Keyboard Active)',
        mapping: '',
        index: -1,
        isDJI: false,
        axes: [],
        buttons: [],
      };
    }

    const idLower = gp.id.toLowerCase();
    const isDJI = idLower.includes('dji') || idLower.includes('2ca3');

    return {
      connected: true,
      id: gp.id,
      mapping: gp.mapping || 'raw-hid',
      index: gp.index,
      isDJI,
      axes: Array.from(gp.axes),
      buttons: gp.buttons.map((b) => ({ pressed: b.pressed, value: b.value })),
    };
  }

  // ---- Calibration Helpers ----
  public resetSticksKeepButtons(): void {
    const snap = this.getGamepadSnapshot();
    const basePreset: ControllerPresetId =
      this.config.preset !== 'custom'
        ? this.config.preset
        : snap.connected && snap.mapping === 'standard'
          ? 'dji_fpv_rc3_std'
          : snap.connected && snap.id.toLowerCase().includes('rc 2')
            ? 'dji_fpv_rc2'
            : 'dji_fpv_rc3';
    const fresh = createPresetConfig(basePreset, this.config.stickMode);
    this.setConfig({
      ...this.config,
      preset: basePreset,
      axes: fresh.axes,
      throttleSelfCentering: fresh.throttleSelfCentering,
    });
  }

  public factoryResetAll(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    const snap = this.getGamepadSnapshot();
    const idLower = snap.id.toLowerCase();
    const preset: ControllerPresetId =
      snap.connected && snap.mapping === 'standard'
        ? 'dji_fpv_rc3_std'
        : snap.connected && (idLower.includes('controller 2') || idLower.includes('rc 2') || idLower.includes('rc2'))
          ? 'dji_fpv_rc2'
          : 'dji_fpv_rc3';
    this.setConfig(createPresetConfig(preset, 'mode2'));
  }

  public captureCenters(): boolean {
    const snap = this.getGamepadSnapshot();
    if (!snap.connected) return false;

    const next: ControllerConfig = {
      ...this.config,
      axes: { ...this.config.axes },
    };

    const channels: ControlChannel[] = ['throttle', 'yaw', 'pitch', 'roll', 'gimbal'];
    for (const ch of channels) {
      const cal = next.axes[ch];
      if (cal.axisIndex >= 0 && cal.axisIndex < snap.axes.length) {
        const raw = snap.axes[cal.axisIndex];
        // For non-centering manual throttle, keep center at midpoint of min/max
        if (ch === 'throttle' && !next.throttleSelfCentering) {
          next.axes[ch] = { ...cal, center: (cal.min + cal.max) * 0.5 };
        } else if (Math.abs(raw) < 0.45) {
          // Guard against corrupting center when a stick is accidentally held to the edge!
          next.axes[ch] = { ...cal, center: raw };
        }
      }
    }
    this.setConfig(next);
    return true;
  }

  public startMinMaxRecording(): boolean {
    const snap = this.getGamepadSnapshot();
    if (!snap.connected) return false;
    this.recordingMinMax = true;
    this.recordedMin = snap.axes.map((v) => v);
    this.recordedMax = snap.axes.map((v) => v);
    return true;
  }

  public isRecordingMinMax(): boolean {
    return this.recordingMinMax;
  }

  public getRecordedBounds(): { min: number[]; max: number[] } {
    return { min: this.recordedMin, max: this.recordedMax };
  }

  public stopAndApplyMinMaxRecording(): boolean {
    if (!this.recordingMinMax) return false;
    this.recordingMinMax = false;

    const next: ControllerConfig = {
      ...this.config,
      axes: { ...this.config.axes },
    };

    const channels: ControlChannel[] = ['throttle', 'yaw', 'pitch', 'roll', 'gimbal', 'modeSwitch'];
    for (const ch of channels) {
      const cal = next.axes[ch];
      const idx = cal.axisIndex;
      if (idx >= 0 && idx < this.recordedMin.length) {
        const min = this.recordedMin[idx];
        const max = this.recordedMax[idx];
        // Only apply if user actually moved this axis meaningfully
        if (max - min > 0.35) {
          const center =
            ch === 'throttle' && !next.throttleSelfCentering
              ? (min + max) * 0.5
              : Math.max(min, Math.min(max, cal.center));
          next.axes[ch] = { ...cal, min, max, center };
        }
      }
    }
    this.setConfig(next);
    return true;
  }

  // ---- WebHID Diagnostic Connection ----
  public getWebHIDStatus(): WebHIDStatus {
    return { ...this.hidStatus };
  }

  public async connectWebHID(): Promise<WebHIDStatus> {
    if (!('hid' in navigator) || !navigator.hid) {
      return this.getWebHIDStatus();
    }
    try {
      // Request DJI vendor ID 0x2ca3 first, allow user to pick any controller if needed
      let devices = await navigator.hid.requestDevice({
        filters: [{ vendorId: 0x2ca3 }],
      });
      if (!devices.length) {
        devices = await navigator.hid.requestDevice({ filters: [] });
      }
      if (!devices.length) return this.getWebHIDStatus();

      const dev = devices[0];
      if (!dev.opened) {
        await dev.open();
      }
      this.hidDevice = dev;
      this.hidReportsById.clear();
      this.hidStatus = {
        supported: true,
        connected: true,
        deviceName: dev.productName || 'USB HID Device',
        vendorId: dev.vendorId,
        productId: dev.productId,
        lastReportId: 0,
        lastReportBytes: [],
        lastReportHex: 'Waiting for packets...',
        reportCount: 0,
      };
      dev.addEventListener('inputreport', (ev: HIDInputReportEvent) => {
        const bytes = Array.from(
          new Uint8Array(ev.data.buffer, ev.data.byteOffset, ev.data.byteLength)
        );
        this.hidReportsById.set(ev.reportId, bytes);
        const hex = bytes
          .slice(0, 24)
          .map((b) => b.toString(16).padStart(2, '0'))
          .join(' ');
        this.hidStatus.lastReportId = ev.reportId;
        this.hidStatus.lastReportBytes = bytes;
        this.hidStatus.lastReportHex = `ID 0x${ev.reportId.toString(16).padStart(2, '0')}: ${hex}`;
        this.hidStatus.reportCount += 1;
      });
    } catch (err) {
      console.warn('WebHID connection cancelled or failed:', err);
    }
    return this.getWebHIDStatus();
  }

  public disconnectWebHID(): void {
    if (this.hidDevice && this.hidDevice.opened) {
      void this.hidDevice.close();
    }
    this.hidDevice = null;
    this.hidReportsById.clear();
    this.hidStatus.connected = false;
  }

  public getWebHIDReportsSnapshot(): Map<number, number[]> {
    const copy = new Map<number, number[]>();
    for (const [id, bytes] of this.hidReportsById.entries()) {
      copy.set(id, [...bytes]);
    }
    return copy;
  }

  private isTriggerActive(trigger: DigitalTrigger, snap: GamepadSnapshot): boolean {
    if (trigger.type === 'none') return false;
    if (trigger.type === 'gamepad_button') {
      if (!snap.connected || trigger.index < 0 || trigger.index >= snap.buttons.length) return false;
      const b = snap.buttons[trigger.index];
      return b.pressed || b.value > 0.5;
    }
    if (trigger.type === 'gamepad_button_neither') {
      if (!snap.connected) return false;
      const a = snap.buttons[trigger.indexA];
      const b = snap.buttons[trigger.indexB];
      const aOn = a ? a.pressed || a.value > 0.5 : false;
      const bOn = b ? b.pressed || b.value > 0.5 : false;
      return !aOn && !bOn;
    }
    if (trigger.type === 'gamepad_axis') {
      if (!snap.connected || trigger.index < 0 || trigger.index >= snap.axes.length) return false;
      return Math.abs(snap.axes[trigger.index] - trigger.targetValue) < 0.35;
    }
    if (trigger.type === 'hid_bit') {
      const bytes = this.hidReportsById.get(trigger.reportId);
      if (!bytes || trigger.byteIndex >= bytes.length) return false;
      const isSet = (bytes[trigger.byteIndex] & trigger.bitMask) !== 0;
      return isSet === trigger.expectedSet;
    }
    if (trigger.type === 'hid_masked_val') {
      const bytes = this.hidReportsById.get(trigger.reportId);
      if (!bytes || trigger.byteIndex >= bytes.length) return false;
      return (bytes[trigger.byteIndex] & trigger.mask) === trigger.value;
    }
    return false;
  }

  public resetKeyboardThrottle(): void {
    this.keyboardAcroThrottle = 0;
  }

  // ---- Main Per-Frame Poll ----
  public poll(
    dt: number,
    currentFlightMode: FlightMode
  ): { input: ControlInput; actions: ActionEvents; gamepad: GamepadSnapshot } {
    const snap = this.getGamepadSnapshot();

    // Update min/max calibration recording if active
    if (this.recordingMinMax && snap.connected) {
      for (let i = 0; i < snap.axes.length; i++) {
        if (this.recordedMin[i] === undefined) {
          this.recordedMin[i] = snap.axes[i];
          this.recordedMax[i] = snap.axes[i];
        } else {
          this.recordedMin[i] = Math.min(this.recordedMin[i], snap.axes[i]);
          this.recordedMax[i] = Math.max(this.recordedMax[i], snap.axes[i]);
        }
      }
    }

    // Collect one-shot action triggers from keyboard
    const actions: ActionEvents = {
      reset: this.keyJustPressed.has('KeyR'),
      rth: this.keyJustPressed.has('KeyH'),
      rthShortTap: false,
      cameraToggle: this.keyJustPressed.has('KeyC'),
      gimbalSnap: this.keyJustPressed.has('KeyX'),
      cycleNdFilter: this.keyJustPressed.has('KeyN'),
      armToggle: this.keyJustPressed.has('Enter'),
      pause: this.keyJustPressed.has('KeyP'),
      turtleFlip: this.keyJustPressed.has('KeyT'),
      quickFlip: this.keyJustPressed.has('KeyF')
        ? 'frontflip'
        : this.keyJustPressed.has('KeyG')
          ? 'backflip'
          : this.keyJustPressed.has('KeyV')
            ? 'roll_right'
            : this.keyJustPressed.has('KeyB')
              ? 'drift_180'
              : null,
      modeSelect: null,
      brakePressed: this.keysPressed.has('Space'),
    };

    if (this.keyJustPressed.has('Digit1')) actions.modeSelect = 'cine';
    else if (this.keyJustPressed.has('Digit2')) actions.modeSelect = 'normal';
    else if (this.keyJustPressed.has('Digit3')) actions.modeSelect = 'sport';
    else if (this.keyJustPressed.has('Digit4')) actions.modeSelect = 'acro';

    this.keyJustPressed.clear();

    // Evaluate all bound buttons & switches (Gamepad buttons + Axis switches + Direct WebHID bits!)
    if (snap.connected || this.hidStatus.connected) {
      const checkRising = (key: keyof ButtonBindings): boolean => {
        const now = this.isTriggerActive(this.config.buttons[key], snap);
        const prev = this.prevTriggerStates[key] ?? false;
        this.prevTriggerStates[key] = now;
        return now && !prev;
      };

      if (checkRising('reset')) actions.reset = true;
      if (checkRising('cameraToggle')) actions.cameraToggle = true;
      if (checkRising('gimbalSnap')) actions.gimbalSnap = true;
      if (checkRising('pause')) actions.pause = true;
      if (checkRising('quickFlip')) actions.quickFlip = 'frontflip';
      if (checkRising('drift180')) actions.quickFlip = 'drift_180';
      if (checkRising('turtleFlip')) actions.turtleFlip = true;
      if (checkRising('modeNormal')) actions.modeSelect = 'normal';
      if (checkRising('modeSport')) actions.modeSelect = 'sport';
      if (checkRising('modeAcro')) actions.modeSelect = 'acro';

      // Implicit 3-pos DJI Mode Switch middle-position fallback:
      // If modeNormal & modeAcro are bound to 2 buttons and modeSport is unbound,
      // releasing BOTH switches automatically enters SPORT!
      if (
        this.config.buttons.modeSport.type === 'none' &&
        this.config.buttons.modeNormal.type !== 'none' &&
        this.config.buttons.modeAcro.type !== 'none'
      ) {
        const normalOn = this.isTriggerActive(this.config.buttons.modeNormal, snap);
        const acroOn = this.isTriggerActive(this.config.buttons.modeAcro, snap);
        const midOn = !normalOn && !acroOn;
        const prevMid = this.prevTriggerStates.modeSport ?? false;
        this.prevTriggerStates.modeSport = midOn;
        if (midOn && !prevMid) {
          actions.modeSelect = 'sport';
        }
      }

      // Official DJI RC 3 Flight Pause / RTH button:
      // Short press = Emergency Brake / Hover (exits Acro into Normal hover!)
      // Hold >= 0.55s = Initiate / Cancel Return-to-Home (RTH)
      const rthPressed = this.isTriggerActive(this.config.buttons.rth, snap);
      if (rthPressed) {
        this.rthHoldSec += dt;
        actions.brakePressed = true;
        if (this.rthHoldSec >= 0.55 && !this.rthHoldTriggered) {
          actions.rth = true;
          this.rthHoldTriggered = true;
        }
      } else {
        if (this.rthHoldSec > 0.03 && !this.rthHoldTriggered) {
          actions.rthShortTap = true;
          if (currentFlightMode === 'acro') {
            actions.modeSelect = 'normal';
          }
        }
        this.rthHoldSec = 0;
        this.rthHoldTriggered = false;
      }
    }

    // Read keyboard flight axes
    const kbThrottleDir =
      (this.keysPressed.has('KeyW') ? 1 : 0) - (this.keysPressed.has('KeyS') ? 1 : 0);
    const kbYaw = (this.keysPressed.has('KeyD') ? 1 : 0) - (this.keysPressed.has('KeyA') ? 1 : 0);
    const kbPitch =
      (this.keysPressed.has('ArrowUp') || this.keysPressed.has('KeyI') ? 1 : 0) -
      (this.keysPressed.has('ArrowDown') || this.keysPressed.has('KeyK') ? 1 : 0);
    const kbRoll =
      (this.keysPressed.has('ArrowRight') || this.keysPressed.has('KeyL') ? 1 : 0) -
      (this.keysPressed.has('ArrowLeft') || this.keysPressed.has('KeyJ') ? 1 : 0);
    const btnGimbalDelta =
      (this.isTriggerActive(this.config.buttons.gimbalUp, snap) ? 1 : 0) -
      (this.isTriggerActive(this.config.buttons.gimbalDown, snap) ? 1 : 0);

    const kbGimbal =
      (this.keysPressed.has('KeyE') ? 1 : 0) - (this.keysPressed.has('KeyQ') ? 1 : 0);

    const kbActive =
      kbThrottleDir !== 0 || kbYaw !== 0 || kbPitch !== 0 || kbRoll !== 0;

    if (snap.connected && !kbActive) {
      const cfg = this.config;
      const readAxis = (ch: ControlChannel): number | null => {
        const cal = cfg.axes[ch];
        if (cal.axisIndex < 0 || cal.axisIndex >= snap.axes.length) return null;
        return normalizeCalibratedAxis(snap.axes[cal.axisIndex], cal);
      };

      const rawThrottle = readAxis('throttle') ?? (cfg.throttleSelfCentering ? 0 : -1);
      const rawYaw = readAxis('yaw') ?? 0;
      const rawPitch = readAxis('pitch') ?? 0;
      const rawRoll = readAxis('roll') ?? 0;
      const rawGimbal = readAxis('gimbal');
      const rawModeSwitch = readAxis('modeSwitch');

      const expo = currentFlightMode === 'acro' ? cfg.acroRates.expo : cfg.stabilizedExpo;
      const yaw = applyDeadzoneAndExpo(rawYaw, cfg.deadzone, expo);
      const pitch = applyDeadzoneAndExpo(rawPitch, cfg.deadzone, expo);
      const roll = applyDeadzoneAndExpo(rawRoll, cfg.deadzone, expo);

      // Real-world DJI throttle shaping:
      // - In stabilized modes (CINE / NORMAL / SPORT): per-mode DJI vertical expo around center (0 = hover)
      //   so small thumb inputs give silky fine altitude control without twitchy jumps.
      // - In ACRO / MANUAL mode: full 0..1 range with Betaflight/DJI Throttle Mid & Expo centered on hover
      //   (no artificial 50% deadzone flat spot!).
      let throttleRaw: number;
      let throttle01: number;
      if (currentFlightMode === 'acro') {
        throttleRaw = rawThrottle;
        const linear01 = Math.max(0, Math.min(1, (rawThrottle + 1) * 0.5));
        throttle01 = applyThrottleExpo(linear01, cfg.throttleMid, cfg.throttleExpo);
      } else if (cfg.throttleSelfCentering) {
        const modeThrExpo =
          currentFlightMode === 'cine' ? 0.45 : currentFlightMode === 'normal' ? 0.3 : 0.2;
        throttleRaw = applyDeadzoneAndExpo(rawThrottle, cfg.deadzone, modeThrExpo);
        throttle01 = Math.max(0, Math.min(1, (throttleRaw + 1) * 0.5));
      } else {
        // Spring-OFF stick in stabilized mode: slight wider center deadzone around 0 so hover locks cleanly
        throttleRaw = applyDeadzoneAndExpo(rawThrottle, Math.max(cfg.deadzone, 0.06), 0.25);
        throttle01 = Math.max(0, Math.min(1, (throttleRaw + 1) * 0.5));
      }

      // 3-position flight mode switch (Normal / Sport / Acro)
      let modeSwitchMode: FlightMode | null = null;
      if (rawModeSwitch !== null) {
        if (rawModeSwitch < -0.35) modeSwitchMode = 'normal';
        else if (rawModeSwitch > 0.35) modeSwitchMode = 'acro';
        else modeSwitchMode = 'sport';

        if (this.prevModeSwitchZone !== null && modeSwitchMode !== this.prevModeSwitchZone) {
          actions.modeSelect = modeSwitchMode;
        }
        this.prevModeSwitchZone = modeSwitchMode;
      }

      // Reconstruct left/right visual stick dots according to stickMode
      const { leftStickX, leftStickY, rightStickX, rightStickY } = mapChannelsToVisualSticks(
        cfg.stickMode,
        throttleRaw,
        rawYaw,
        rawPitch,
        rawRoll
      );

      return {
        input: {
          throttleRaw,
          throttle01,
          yaw,
          pitch,
          roll,
          gimbalDelta: kbGimbal !== 0 ? kbGimbal : btnGimbalDelta,
          gimbalAbsolute: rawGimbal,
          leftStickX,
          leftStickY,
          rightStickX,
          rightStickY,
          modeSwitchMode,
          source: 'gamepad',
        },
        actions,
        gamepad: snap,
      };
    }

    // Keyboard fallback mode
    if (currentFlightMode === 'acro') {
      // In acro mode on keyboard, W/S smoothly raises/lowers virtual throttle, Space cuts to idle
      if (actions.brakePressed) {
        this.keyboardAcroThrottle = 0;
      } else {
        this.keyboardAcroThrottle = Math.max(
          0,
          Math.min(1, this.keyboardAcroThrottle + kbThrottleDir * dt * 0.65)
        );
      }
    } else {
      this.keyboardAcroThrottle = 0.35;
    }

    const throttleRaw =
      currentFlightMode === 'acro' ? this.keyboardAcroThrottle * 2 - 1 : kbThrottleDir;
    const throttle01 =
      currentFlightMode === 'acro'
        ? this.keyboardAcroThrottle
        : Math.max(0, Math.min(1, (kbThrottleDir + 1) * 0.5));

    const { leftStickX, leftStickY, rightStickX, rightStickY } = mapChannelsToVisualSticks(
      this.config.stickMode,
      throttleRaw,
      kbYaw,
      kbPitch,
      kbRoll
    );

    return {
      input: {
        throttleRaw,
        throttle01,
        yaw: kbYaw,
        pitch: kbPitch,
        roll: kbRoll,
        gimbalDelta: kbGimbal,
        gimbalAbsolute: null,
        leftStickX,
        leftStickY,
        rightStickX,
        rightStickY,
        modeSwitchMode: null,
        source: 'keyboard',
      },
      actions,
      gamepad: snap,
    };
  }
}

function mapChannelsToVisualSticks(
  mode: StickMode,
  throttle: number,
  yaw: number,
  pitch: number,
  roll: number
): { leftStickX: number; leftStickY: number; rightStickX: number; rightStickY: number } {
  if (mode === 'mode1') {
    return { leftStickX: yaw, leftStickY: pitch, rightStickX: roll, rightStickY: throttle };
  }
  if (mode === 'mode3') {
    return { leftStickX: roll, leftStickY: pitch, rightStickX: yaw, rightStickY: throttle };
  }
  return { leftStickX: yaw, leftStickY: throttle, rightStickX: roll, rightStickY: pitch };
}
