import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { RouteStep } from '../../content/content';

/** A road with one stop per step. The truck drives it once, then goes wherever the visitor asks. */
@Component({
  selector: 'app-route',
  templateUrl: './route.component.html'
})
export class RouteComponent {
  readonly steps = input.required<RouteStep[]>();
  readonly label = input.required<string>();

  protected readonly active = signal(0);
  protected readonly backwards = signal(false);
  protected readonly position = computed(() => this.active() / (this.steps().length - 1));

  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            this.drive();
          }
        },
        { threshold: 0.7 }
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
    destroyRef.onDestroy(() => this.stop());
  }

  protected goTo(index: number): void {
    this.stop();
    this.backwards.set(index < this.active());
    this.active.set(index);
  }

  private drive(): void {
    this.timer = setInterval(() => {
      if (this.active() < this.steps().length - 1) {
        this.active.update((index) => index + 1);
      } else {
        this.stop();
      }
    }, 2600);
  }

  private stop(): void {
    clearInterval(this.timer);
  }
}
