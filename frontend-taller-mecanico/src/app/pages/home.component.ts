import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1>Expertos en Reparación Automotriz</h1>
        <p>Más de 15 años brindando el mejor servicio técnico especializado para tu vehículo</p>
        <div class="hero-buttons">
          <button class="btn btn-primary" routerLink="/citas">Agendar Cita</button>
          <button class="btn btn-secondary" routerLink="/servicios">Nuestros Servicios</button>
        </div>
      </div>
      <div class="hero-image">
        <div class="hero-stats">
          <div class="stat">
            <h3>1500+</h3>
            <p>Vehículos Reparados</p>
          </div>
          <div class="stat">
            <h3>15+</h3>
            <p>Años de Experiencia</p>
          </div>
          <div class="stat">
            <h3>98%</h3>
            <p>Clientes Satisfechos</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Preview -->
    <section class="services-preview">
      <div class="container">
        <h2>Nuestros Servicios</h2>
        <p class="section-subtitle">Ofrecemos soluciones completas para el mantenimiento y reparación de tu vehículo</p>
        
        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-search"></i>
            </div>
            <h3>Diagnóstico Automotriz</h3>
            <p>Utilizamos tecnología de punta para detectar problemas en tu vehículo</p>
            <a routerLink="/servicios" class="service-link">Más información</a>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-oil-can"></i>
            </div>
            <h3>Cambio de Aceite</h3>
            <p>Mantenimiento preventivo con aceites de la más alta calidad</p>
            <a routerLink="/servicios" class="service-link">Más información</a>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-tools"></i>
            </div>
            <h3>Reparación de Frenos</h3>
            <p>Garantizamos la seguridad en tu frenado con repuestos originales</p>
            <a routerLink="/servicios" class="service-link">Más información</a>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-cog"></i>
            </div>
            <h3>Reparación de Motor</h3>
            <p>Especialistas en reparación y reconstrucción de motores</p>
            <a routerLink="/servicios" class="service-link">Más información</a>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-car"></i>
            </div>
            <h3>Mantenimiento Preventivo</h3>
            <p>Programas de mantenimiento para alargar la vida útil de tu vehículo</p>
            <a routerLink="/servicios" class="service-link">Más información</a>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-wrench"></i>
            </div>
            <h3>Reparación General</h3>
            <p>Soluciones integrales para todo tipo de reparaciones automotrices</p>
            <a routerLink="/servicios" class="service-link">Más información</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-choose-us">
      <div class="container">
        <div class="content-grid">
          <div class="text-content">
            <h2>¿Por qué elegirnos?</h2>
            <div class="feature">
              <i class="fas fa-medal"></i>
              <div>
                <h3>Experiencia Comprobada</h3>
                <p>Más de 15 años en el rubro nos respaldan</p>
              </div>
            </div>
            
            <div class="feature">
              <i class="fas fa-tools"></i>
              <div>
                <h3>Equipos Modernos</h3>
                <p>Tecnología de última generación para diagnósticos precisos</p>
              </div>
            </div>
            
            <div class="feature">
              <i class="fas fa-shield-alt"></i>
              <div>
                <h3>Garantía Total</h3>
                <p>Respaldamos todos nuestros trabajos con garantía</p>
              </div>
            </div>
            
            <div class="feature">
              <i class="fas fa-clock"></i>
              <div>
                <h3>Servicio Rápido</h3>
                <p>Entregamos tu vehículo en el tiempo acordado</p>
              </div>
            </div>
          </div>
          
          <div class="image-content">
            <div class="mechanic-image">
              <i class="fas fa-user-cog"></i>
              <p>Mecánicos Certificados</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>¿Listo para cuidar tu vehículo?</h2>
          <p>Agenda tu cita hoy mismo y recibe el mejor servicio técnico especializado</p>
          <button class="btn btn-primary" routerLink="/citas">Agendar Cita Ahora</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* Hero Section */
    .hero {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 0 2rem;
      margin-top: 70px;
    }

    .hero-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    .hero h1 {
      font-size: 3.5rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 1.5rem;
      line-height: 1.2;
    }

    .hero p {
      font-size: 1.2rem;
      color: #bbb;
      margin-bottom: 2rem;
      line-height: 1.6;
    }

    .hero-buttons {
      display: flex;
      gap: 1rem;
    }

    .btn {
      padding: 1rem 2rem;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      text-align: center;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      color: #fff;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(225, 112, 85, 0.3);
    }

    .btn-secondary {
      background: transparent;
      color: #fff;
      border: 2px solid #e17055;
    }

    .btn-secondary:hover {
      background: #e17055;
      color: #fff;
    }

    .hero-image {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .hero-stats {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
      background: rgba(255,255,255,0.1);
      padding: 2rem;
      border-radius: 15px;
      backdrop-filter: blur(10px);
    }

    .stat {
      text-align: center;
    }

    .stat h3 {
      font-size: 2.5rem;
      color: #e17055;
      margin-bottom: 0.5rem;
    }

    .stat p {
      color: #bbb;
      margin: 0;
    }

    /* Services Section */
    .services-preview {
      padding: 5rem 0;
      background: #f8f9fa;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .services-preview h2 {
      text-align: center;
      font-size: 2.5rem;
      color: #333;
      margin-bottom: 1rem;
    }

    .section-subtitle {
      text-align: center;
      color: #666;
      font-size: 1.1rem;
      margin-bottom: 3rem;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2rem;
    }

    .service-card {
      background: #fff;
      padding: 2rem;
      border-radius: 15px;
      text-align: center;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
    }

    .service-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(0,0,0,0.15);
    }

    .service-icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
    }

    .service-icon i {
      font-size: 2rem;
      color: #fff;
    }

    .service-card h3 {
      font-size: 1.3rem;
      color: #333;
      margin-bottom: 1rem;
    }

    .service-card p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }

    .service-link {
      color: #e17055;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.3s ease;
    }

    .service-link:hover {
      color: #d63031;
    }

    /* Why Choose Us */
    .why-choose-us {
      padding: 5rem 0;
      background: #fff;
    }

    .content-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    .why-choose-us h2 {
      font-size: 2.5rem;
      color: #333;
      margin-bottom: 2rem;
    }

    .feature {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .feature i {
      font-size: 1.5rem;
      color: #e17055;
      margin-top: 0.5rem;
    }

    .feature h3 {
      color: #333;
      margin-bottom: 0.5rem;
      font-size: 1.2rem;
    }

    .feature p {
      color: #666;
      margin: 0;
    }

    .mechanic-image {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      padding: 4rem 2rem;
      border-radius: 15px;
      text-align: center;
      color: #fff;
    }

    .mechanic-image i {
      font-size: 5rem;
      color: #e17055;
      margin-bottom: 1rem;
    }

    .mechanic-image p {
      font-size: 1.2rem;
      margin: 0;
    }

    /* CTA Section */
    .cta-section {
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      padding: 4rem 0;
      text-align: center;
    }

    .cta-content h2 {
      color: #fff;
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .cta-content p {
      color: #fff;
      font-size: 1.2rem;
      margin-bottom: 2rem;
      opacity: 0.9;
    }

    .cta-section .btn-primary {
      background: #fff;
      color: #e17055;
      font-size: 1.1rem;
      padding: 1.2rem 2.5rem;
    }

    .cta-section .btn-primary:hover {
      background: #f0f0f0;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero h1 {
        font-size: 2.5rem;
      }

      .content-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .services-grid {
        grid-template-columns: 1fr;
      }

      .hero-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class HomeComponent {}