import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Adds the "run" class the first time the element is clearly visible, which starts its animation. */
@Directive({ selector: '[appRunOnView]' })
export class RunOnViewDirective {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            element.classList.add('run');
            observer.disconnect();
          }
        },
        { threshold: 0.6 }
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
