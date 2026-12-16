import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-layout',
  templateUrl: './layout.html',
})
export class Layout {
  titulo = 'Compra Sencilla de Billete';
}
