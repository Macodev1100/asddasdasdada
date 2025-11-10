import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-section">
          <div class="footer-brand">
            <i class="fas fa-wrench"></i>
            <h3>TallerPro</h3>
          </div>
          <p>Especialistas en reparación y mantenimiento automotriz con más de 15 años de experiencia.</p>
          <div class="social-links">
            <a href="#"><i class="fab fa-facebook"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>

        <div class="footer-section">
          <h4>Servicios</h4>
          <ul>
            <li><a href="/servicios">Diagnóstico Automotriz</a></li>
            <li><a href="/servicios">Cambio de Aceite</a></li>
            <li><a href="/servicios">Reparación de Frenos</a></li>
            <li><a href="/servicios">Mantenimiento Preventivo</a></li>
            <li><a href="/servicios">Reparación de Motor</a></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4>Enlaces Rápidos</h4>
          <ul>
            <li><a href="/citas">Agendar Cita</a></li>
            <li><a href="/productos">Productos</a></li>
            <li><a href="/nosotros">Sobre Nosotros</a></li>
            <li><a href="/contacto">Contacto</a></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4>Contacto</h4>
          <div class="contact-info">
            <p><i class="fas fa-map-marker-alt"></i> Av. Principal 123, Ciudad</p>
            <p><i class="fas fa-phone"></i> +1 234 567 8900</p>
            <p><i class="fas fa-envelope"></i> info@tallerpro.com</p>
            <p><i class="fas fa-clock"></i> Lun-Vie: 8:00-18:00</p>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="footer-container">
          <p>&copy; 2024 TallerPro. Todos los derechos reservados.</p>
          <div class="footer-links">
            <a href="#">Política de Privacidad</a>
            <a href="#">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      color: #fff;
      padding: 3rem 0 0;
    }

    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .footer-section h3,
    .footer-section h4 {
      margin-bottom: 1rem;
      color: #e17055;
    }

    .footer-brand {
      display: flex;
      align-items: center;
      margin-bottom: 1rem;
    }

    .footer-brand i {
      font-size: 2rem;
      color: #e17055;
      margin-right: 0.5rem;
    }

    .footer-section p {
      line-height: 1.6;
      margin-bottom: 1rem;
      color: #bbb;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
    }

    .footer-section ul li {
      margin-bottom: 0.5rem;
    }

    .footer-section ul li a {
      color: #bbb;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .footer-section ul li a:hover {
      color: #e17055;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }

    .social-links a {
      display: inline-block;
      width: 40px;
      height: 40px;
      background: #e17055;
      border-radius: 50%;
      text-align: center;
      line-height: 40px;
      color: #fff;
      font-size: 1.2rem;
      transition: all 0.3s ease;
    }

    .social-links a:hover {
      background: #fff;
      color: #e17055;
      transform: translateY(-3px);
    }

    .contact-info p {
      display: flex;
      align-items: center;
      margin-bottom: 0.8rem;
    }

    .contact-info i {
      color: #e17055;
      margin-right: 0.5rem;
      width: 20px;
    }

    .footer-bottom {
      border-top: 1px solid #333;
      margin-top: 2rem;
      padding: 1.5rem 0;
    }

    .footer-bottom .footer-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      grid-template-columns: none;
    }

    .footer-bottom p {
      margin: 0;
      color: #bbb;
    }

    .footer-links {
      display: flex;
      gap: 1rem;
    }

    .footer-links a {
      color: #bbb;
      text-decoration: none;
      font-size: 0.9rem;
    }

    .footer-links a:hover {
      color: #e17055;
    }

    @media (max-width: 768px) {
      .footer-container {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .footer-bottom .footer-container {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }
    }
  `]
})
export class FooterComponent {}