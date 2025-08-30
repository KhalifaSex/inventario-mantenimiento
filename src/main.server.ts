import 'zone.js/node';  // 👈 necesario para SSR con Zone.js
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideServerRendering } from '@angular/ssr';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

// Export default: Vite/Angular Universal lo requiere
export default function bootstrap() {
  return bootstrapApplication(App, {
    providers: [
      provideServerRendering(),
      provideRouter([]),      // aquí van tus rutas
      provideAnimations()
    ]
  });
}
