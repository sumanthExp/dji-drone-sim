import {
  CINEMATIC_LESSONS,
  CinematicCoachState,
  CinematicLessonId,
} from '../course/CinematicCoach';

export class CineAcademyModal {
  private readonly root: HTMLElement;
  private isOpen = false;
  private onSelectLesson: (id: CinematicLessonId) => void;
  private onStopLesson: () => void;

  constructor(
    root: HTMLElement,
    callbacks: {
      onSelectLesson: (id: CinematicLessonId) => void;
      onStopLesson: () => void;
    }
  ) {
    this.root = root;
    this.onSelectLesson = callbacks.onSelectLesson;
    this.onStopLesson = callbacks.onStopLesson;
  }

  public getIsOpen(): boolean {
    return this.isOpen;
  }

  public open(state: CinematicCoachState): void {
    this.isOpen = true;
    this.render(state);
  }

  public close(): void {
    this.isOpen = false;
    this.root.innerHTML = '';
  }

  private render(state: CinematicCoachState): void {
    this.root.innerHTML = `
      <div class="modal-backdrop" id="cine-backdrop">
        <div class="modal-card" style="width:min(780px, 95vw);">
          <div class="modal-header">
            <div>
              <h2>Cinematic Shot Academy</h2>
              <div style="font-size:12px;color:#94a3b8;margin-top:4px;">
                Learn real DJI cinematic camera moves with 3D flight rails, live framing feedback &amp; stick smoothness grading.
              </div>
            </div>
            <div style="display:flex;gap:8px;">
              ${
                state.active
                  ? '<button class="secondary-btn" id="cine-exit-btn">Exit Active Shot</button>'
                  : ''
              }
              <button class="primary-btn" id="cine-close">Close</button>
            </div>
          </div>

          <div class="cine-lesson-list">
            ${CINEMATIC_LESSONS.map((lesson) => {
              const best = state.bestGrades[lesson.id];
              const isCurrent = state.lesson?.id === lesson.id;
              const diffColor =
                lesson.difficulty === 'Beginner'
                  ? '#4ade80'
                  : lesson.difficulty === 'Intermediate'
                    ? '#fbbf24'
                    : '#f472b6';
              return `
                <div class="cine-lesson-card ${isCurrent ? 'current' : ''}">
                  <div style="flex:1;">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <strong style="font-size:15px;">${lesson.title}</strong>
                      <span class="cine-pill" style="color:${diffColor};border-color:${diffColor}55;">${lesson.difficulty}</span>
                      ${
                        best
                          ? `<span class="cine-grade-pill grade-${best.grade}">Best: ${best.grade} (${best.score}%)</span>`
                          : ''
                      }
                    </div>
                    <p style="margin:6px 0 6px;font-size:12px;color:#cbd5e1;line-height:1.45;">${lesson.summary}</p>
                    <div style="font-size:11px;color:#38bdf8;font-family:var(--font-mono);">
                      Stick Coach: ${lesson.stickTip}
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;">
                    <button class="primary-btn" data-start-lesson="${lesson.id}">
                      ${isCurrent ? 'Restart Shot' : 'Practice Shot'}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    this.root.querySelector('#cine-close')?.addEventListener('click', () => this.close());
    this.root.querySelector('#cine-backdrop')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'cine-backdrop') this.close();
    });
    this.root.querySelector('#cine-exit-btn')?.addEventListener('click', () => {
      this.onStopLesson();
      this.close();
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-start-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.startLesson as CinematicLessonId;
        this.close();
        this.onSelectLesson(id);
      });
    });
  }
}
