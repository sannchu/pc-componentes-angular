import { Directive, ElementRef, inject, input, signal } from '@angular/core';

/**
 * Resalta el elemento con un color de fondo al pasar el ratón por encima
 * y escribe en consola la posición del ratón relativa al elemento.
 *
 * Uso: <div HighLightElement BackColor="orange">...</div>
 */
@Directive({
  selector: '[HighLightElement]',
  host: {
    '(mouseenter)': 'hover.set(true)',
    '(mouseleave)': 'hover.set(false)',
    '(mousemove)': 'logMousePosition($event)',
    // null => Angular quita el estilo y se recupera el color original del elemento
    '[style.backgroundColor]': 'hover() ? BackColor() : null',
  },
})
export class HighLightElementDirective {
  // Color de fondo que se aplica al pasar el ratón
  readonly BackColor = input<string>('yellow');

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly hover = signal(false);

  protected logMousePosition(event: MouseEvent): void {
    const bounds = this.elementRef.nativeElement.getBoundingClientRect();
    console.log('Posición del ratón sobre el elemento:', {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });
  }
}
