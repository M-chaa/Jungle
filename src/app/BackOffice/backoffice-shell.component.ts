import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './layout/sidebar/sidebar.component';

// ⚠️ Si tu as un header backoffice, décommente et adapte le chemin
// import { HeaderComponent } from './layout/header/header.component';

@Component({
  selector: 'app-backoffice-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    SidebarComponent,
    // HeaderComponent
  ],
  template: `
    <main class="main-container">
      <div class="sidebar-container">
        <app-sidebar></app-sidebar>
      </div>

      <section class="workspace-container">
        <!-- ✅ Header du dashboard (si tu l'as) -->
        <!-- <app-bo-header></app-bo-header> -->

        <router-outlet></router-outlet>

        <!-- ✅ effets background comme photo2 -->
        <div class="light-effect-1"></div>
        <div class="light-effect-2"></div>
      </section>
    </main>
  `,
  styles: [`
    .main-container {
      display: flex;
      min-height: 100vh;
      width: 100%;
      background: #eef3f2;
      position: relative;
      overflow: hidden;
    }

    .sidebar-container {
      width: 80px; /* adapte selon ta sidebar */
      flex: 0 0 auto;
      border-right: 1px solid rgba(0,0,0,0.06);
      background: rgba(255,255,255,0.35);
      backdrop-filter: blur(8px);
    }

    .workspace-container {
      flex: 1;
      position: relative;
      padding: 24px;
      background: transparent;
    }

    /* Effets de lumière comme le thème Maids */
    .light-effect-1, .light-effect-2 {
      position: absolute;
      width: 420px;
      height: 420px;
      border-radius: 50%;
      filter: blur(60px);
      opacity: 0.35;
      pointer-events: none;
    }

    .light-effect-1 {
      top: -120px;
      left: -120px;
      background: rgba(120, 200, 180, 0.6);
    }

    .light-effect-2 {
      bottom: -140px;
      right: -140px;
      background: rgba(120, 200, 180, 0.6);
    }
  `]
})
export class BackofficeShellComponent {}