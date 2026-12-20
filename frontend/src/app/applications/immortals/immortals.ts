import { ChangeDetectionStrategy, Component, ElementRef, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-immortals',
  templateUrl: './immortals.html',
  styleUrl: './immortals.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:message)': 'recibir($event)' },
})
export class LectorImmortals {
  readonly enfocar = output<void>();
  readonly bloqueada = output<void>();
  private readonly lector = viewChild<ElementRef<HTMLIFrameElement>>('lector');

  recibir(evento: MessageEvent): void {
    const ventana = this.lector()?.nativeElement.contentWindow;
    if (!ventana || evento.source !== ventana || evento.origin !== location.origin) return;
    if (evento.data === 'immortals:foco') this.enfocar.emit();
    if (evento.data === 'immortals:bloqueada') this.bloqueada.emit();
  }
}
