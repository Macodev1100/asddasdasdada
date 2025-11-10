import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="navbar">
      <div class="navbar-container">
        <div class="navbar-brand">
          <a routerLink="/">
            <i class="fas fa-wrench"></i>
            <span>TallerPro</span>
          </a>
        </div>
        
        <div class="navbar-menu" [class.active]="isMenuOpen">
          <a routerLink="/" class="navbar-item">Inicio</a>
          <a routerLink="/servicios" class="navbar-item">Servicios</a>
          <a routerLink="/citas" class="navbar-item">Agendar Cita</a>
          <a routerLink="/productos" class="navbar-item">Productos</a>
          <a routerLink="/nosotros" class="navbar-item">Nosotros</a>
          <a routerLink="/contacto" class="navbar-item">Contacto</a>
        </div>
        
        <button class="navbar-toggle" (click)="toggleMenu()">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      box-shadow: 0 2px 20px rgba(0,0,0,0.1);
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }

    .navbar-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 2rem;
      height: 70px;
    }

    .navbar-brand a {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: #fff;
      font-size: 1.5rem;
      font-weight: 700;
    }

    .navbar-brand i {
      font-size: 2rem;
      color: #e17055;
      margin-right: 0.5rem;
    }

    .navbar-menu {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .navbar-item {
      color: #fff;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s ease;
      padding: 0.5rem 1rem;
      border-radius: 8px;
    }

    .navbar-item:hover {
      color: #e17055;
      background: rgba(225, 112, 85, 0.1);
    }

    .navbar-toggle {
      display: none;
      flex-direction: column;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
    }

    .navbar-toggle span {
      width: 25px;
      height: 3px;
      background: #fff;
      margin: 3px 0;
      transition: 0.3s;
      border-radius: 2px;
    }

    @media (max-width: 768px) {
      .navbar-menu {
        position: fixed;
        top: 70px;
        left: -100%;
        width: 100%;
        height: calc(100vh - 70px);
        background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        padding: 2rem;
        transition: left 0.3s ease;
      }

      .navbar-menu.active {
        left: 0;
      }

      .navbar-item {
        font-size: 1.2rem;
        margin: 1rem 0;
      }

      .navbar-toggle {
        display: flex;
      }
    }
  `]
})
export class NavbarComponent {
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}