import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatToolbarModule, RouterOutlet],
  template: `
    <mat-toolbar color="primary">
      Inventario de Mantenimiento
    </mat-toolbar>

    <router-outlet></router-outlet>
  `
})
export class App {}
