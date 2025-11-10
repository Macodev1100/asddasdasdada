import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="about-hero">
      <div class="container">
        <h1>Sobre Nosotros</h1>
        <p>Más de 15 años de experiencia cuidando tu vehículo</p>
      </div>
    </section>

    <section class="about-story">
      <div class="container">
        <div class="story-content">
          <div class="story-text">
            <h2>Nuestra Historia</h2>
            <p>
              TallerPro nació en 2009 con la visión de brindar el mejor servicio técnico automotriz 
              en la región. Comenzamos como un pequeño taller familiar y hoy somos reconocidos como 
              uno de los centros de servicio más confiables de la ciudad.
            </p>
            <p>
              Nuestra pasión por la mecánica automotriz y el compromiso con la excelencia nos han 
              permitido crecer junto a nuestros clientes, manteniéndose siempre a la vanguardia 
              de la tecnología automotriz.
            </p>
          </div>
          <div class="story-stats">
            <div class="stat-item">
              <div class="stat-number">1500+</div>
              <div class="stat-label">Vehículos Reparados</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">15</div>
              <div class="stat-label">Años de Experiencia</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">98%</div>
              <div class="stat-label">Clientes Satisfechos</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">24/7</div>
              <div class="stat-label">Soporte de Emergencia</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="mission-vision">
      <div class="container">
        <div class="mv-grid">
          <div class="mv-card">
            <div class="mv-icon">
              <i class="fas fa-bullseye"></i>
            </div>
            <h3>Misión</h3>
            <p>
              Brindar servicios de reparación y mantenimiento automotriz de la más alta calidad, 
              utilizando tecnología moderna y repuestos originales, para garantizar la seguridad 
              y confiabilidad de los vehículos de nuestros clientes.
            </p>
          </div>
          
          <div class="mv-card">
            <div class="mv-icon">
              <i class="fas fa-eye"></i>
            </div>
            <h3>Visión</h3>
            <p>
              Ser el taller mecánico de referencia en la región, reconocido por nuestra excelencia 
              técnica, innovación constante y compromiso con la satisfacción total de nuestros clientes.
            </p>
          </div>
          
          <div class="mv-card">
            <div class="mv-icon">
              <i class="fas fa-heart"></i>
            </div>
            <h3>Valores</h3>
            <p>
              Honestidad, transparencia, calidad, respeto y compromiso son los pilares que guían 
              cada una de nuestras acciones y decisiones empresariales.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="team-section">
      <div class="container">
        <h2>Nuestro Equipo</h2>
        <p class="team-subtitle">Profesionales certificados comprometidos con la excelencia</p>
        
        <div class="team-grid">
          <div class="team-member">
            <div class="member-photo">
              <i class="fas fa-user"></i>
            </div>
            <h4>Carlos Rodríguez</h4>
            <p class="member-role">Jefe de Taller - 15 años exp.</p>
            <p class="member-description">
              Especialista en diagnóstico automotriz y reparación de motores. 
              Certificado por múltiples marcas automotrices.
            </p>
          </div>
          
          <div class="team-member">
            <div class="member-photo">
              <i class="fas fa-user"></i>
            </div>
            <h4>María González</h4>
            <p class="member-role">Especialista en Frenos - 12 años exp.</p>
            <p class="member-description">
              Experta en sistemas de frenado y suspensión. 
              Técnica certificada en seguridad vehicular.
            </p>
          </div>
          
          <div class="team-member">
            <div class="member-photo">
              <i class="fas fa-user"></i>
            </div>
            <h4>Luis Martínez</h4>
            <p class="member-role">Técnico Eléctrico - 10 años exp.</p>
            <p class="member-description">
              Especialista en sistemas eléctricos y electrónicos modernos. 
              Certificado en diagnóstico computarizado.
            </p>
          </div>
          
          <div class="team-member">
            <div class="member-photo">
              <i class="fas fa-user"></i>
            </div>
            <h4>Ana Torres</h4>
            <p class="member-role">Asesora de Servicio - 8 años exp.</p>
            <p class="member-description">
              Encargada de atención al cliente y coordinación de servicios. 
              Especialista en satisfacción del cliente.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="certifications">
      <div class="container">
        <h2>Certificaciones y Reconocimientos</h2>
        <div class="cert-grid">
          <div class="cert-item">
            <i class="fas fa-award"></i>
            <h4>Certificación ISO 9001</h4>
            <p>Sistema de gestión de calidad certificado</p>
          </div>
          <div class="cert-item">
            <i class="fas fa-medal"></i>
            <h4>Taller Autorizado</h4>
            <p>Certificado por principales marcas automotrices</p>
          </div>
          <div class="cert-item">
            <i class="fas fa-shield-alt"></i>
            <h4>Garantía Extendida</h4>
            <p>Todos nuestros trabajos incluyen garantía</p>
          </div>
          <div class="cert-item">
            <i class="fas fa-leaf"></i>
            <h4>Compromiso Ambiental</h4>
            <p>Manejo responsable de residuos y materiales</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-about">
      <div class="container">
        <h2>¿Listo para experimentar la diferencia?</h2>
        <p>Confía en los expertos para el cuidado de tu vehículo</p>
        <div class="cta-buttons">
          <button class="btn btn-primary" routerLink="/citas">Agendar Cita</button>
          <button class="btn btn-secondary" routerLink="/contacto">Contactanos</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-hero {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      padding: 120px 0 80px;
      text-align: center;
      color: #fff;
    }

    .about-hero h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .about-hero p {
      font-size: 1.2rem;
      opacity: 0.9;
    }

    .about-story {
      padding: 5rem 0;
      background: #fff;
    }

    .story-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    .story-text h2 {
      color: #333;
      font-size: 2.5rem;
      margin-bottom: 2rem;
    }

    .story-text p {
      color: #666;
      line-height: 1.8;
      margin-bottom: 1.5rem;
      font-size: 1.1rem;
    }

    .story-stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }

    .stat-item {
      text-align: center;
      padding: 2rem 1rem;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }

    .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      color: #e17055;
      margin-bottom: 0.5rem;
    }

    .stat-label {
      color: #666;
      font-weight: 600;
    }

    .mission-vision {
      padding: 5rem 0;
      background: #f8f9fa;
    }

    .mv-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .mv-card {
      background: #fff;
      padding: 3rem 2rem;
      border-radius: 15px;
      text-align: center;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
    }

    .mv-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 50px rgba(0,0,0,0.15);
    }

    .mv-icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 2rem;
    }

    .mv-icon i {
      font-size: 2rem;
      color: #fff;
    }

    .mv-card h3 {
      color: #333;
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }

    .mv-card p {
      color: #666;
      line-height: 1.6;
    }

    .team-section {
      padding: 5rem 0;
      background: #fff;
      text-align: center;
    }

    .team-section h2 {
      color: #333;
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .team-subtitle {
      color: #666;
      font-size: 1.2rem;
      margin-bottom: 3rem;
    }

    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .team-member {
      background: #fff;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
    }

    .team-member:hover {
      transform: translateY(-5px);
    }

    .member-photo {
      width: 100px;
      height: 100px;
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1rem;
    }

    .member-photo i {
      font-size: 2.5rem;
      color: #fff;
    }

    .team-member h4 {
      color: #333;
      margin-bottom: 0.5rem;
    }

    .member-role {
      color: #e17055;
      font-weight: 600;
      margin-bottom: 1rem;
    }

    .member-description {
      color: #666;
      line-height: 1.5;
      font-size: 0.9rem;
    }

    .certifications {
      padding: 5rem 0;
      background: #f8f9fa;
      text-align: center;
    }

    .certifications h2 {
      color: #333;
      font-size: 2.5rem;
      margin-bottom: 3rem;
    }

    .cert-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
    }

    .cert-item {
      background: #fff;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }

    .cert-item i {
      font-size: 3rem;
      color: #e17055;
      margin-bottom: 1rem;
    }

    .cert-item h4 {
      color: #333;
      margin-bottom: 0.5rem;
    }

    .cert-item p {
      color: #666;
      font-size: 0.9rem;
    }

    .cta-about {
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      padding: 4rem 0;
      text-align: center;
      color: #fff;
    }

    .cta-about h2 {
      margin-bottom: 1rem;
    }

    .cta-about p {
      margin-bottom: 2rem;
      opacity: 0.9;
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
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
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: #fff;
      color: #e17055;
    }

    .btn-primary:hover {
      background: #f0f0f0;
    }

    .btn-secondary {
      background: transparent;
      color: #fff;
      border: 2px solid #fff;
    }

    .btn-secondary:hover {
      background: #fff;
      color: #e17055;
    }

    @media (max-width: 768px) {
      .about-hero h1 {
        font-size: 2rem;
      }

      .story-content {
        grid-template-columns: 1fr;
      }

      .story-stats {
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
      }

      .stat-item {
        padding: 1rem;
      }

      .stat-number {
        font-size: 2rem;
      }

      .cta-buttons {
        flex-direction: column;
        align-items: center;
      }
    }
  `]
})
export class AboutComponent {}