import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="services-hero">
      <div class="container">
        <h1>Nuestros Servicios</h1>
        <p>Especialistas en reparación y mantenimiento automotriz</p>
      </div>
    </section>

    <section class="services-section">
      <div class="container">
        <div class="services-grid">
          <div class="service-category">
            <h2><i class="fas fa-search"></i> Diagnóstico</h2>
            <div class="service-items">
              <div class="service-item" *ngFor="let service of diagnosticoServices">
                <div class="service-content">
                  <h3>{{ service.name }}</h3>
                  <p>{{ service.description }}</p>
                  <div class="service-price">\${{ service.price }}</div>
                </div>
                <button class="btn-agendar">Agendar</button>
              </div>
            </div>
          </div>

          <div class="service-category">
            <h2><i class="fas fa-oil-can"></i> Mantenimiento</h2>
            <div class="service-items">
              <div class="service-item" *ngFor="let service of mantenimientoServices">
                <div class="service-content">
                  <h3>{{ service.name }}</h3>
                  <p>{{ service.description }}</p>
                  <div class="service-price">\${{ service.price }}</div>
                </div>
                <button class="btn-agendar">Agendar</button>
              </div>
            </div>
          </div>

          <div class="service-category">
            <h2><i class="fas fa-tools"></i> Reparación</h2>
            <div class="service-items">
              <div class="service-item" *ngFor="let service of reparacionServices">
                <div class="service-content">
                  <h3>{{ service.name }}</h3>
                  <p>{{ service.description }}</p>
                  <div class="service-price">\${{ service.price }}</div>
                </div>
                <button class="btn-agendar">Agendar</button>
              </div>
            </div>
          </div>

          <div class="service-category">
            <h2><i class="fas fa-cog"></i> Motor</h2>
            <div class="service-items">
              <div class="service-item" *ngFor="let service of motorServices">
                <div class="service-content">
                  <h3>{{ service.name }}</h3>
                  <p>{{ service.description }}</p>
                  <div class="service-price">\${{ service.price }}</div>
                </div>
                <button class="btn-agendar">Agendar</button>
              </div>
            </div>
          </div>
        </div>

        <div class="process-section">
          <h2>Nuestro Proceso de Trabajo</h2>
          <div class="process-steps">
            <div class="process-step">
              <div class="step-number">1</div>
              <h3>Diagnóstico</h3>
              <p>Evaluación completa de tu vehículo para identificar problemas</p>
            </div>
            <div class="process-step">
              <div class="step-number">2</div>
              <h3>Cotización</h3>
              <p>Presupuesto detallado y transparente sin costos ocultos</p>
            </div>
            <div class="process-step">
              <div class="step-number">3</div>
              <h3>Reparación</h3>
              <p>Trabajo realizado por mecánicos certificados con repuestos originales</p>
            </div>
            <div class="process-step">
              <div class="step-number">4</div>
              <h3>Entrega</h3>
              <p>Vehículo listo con garantía en todos los trabajos realizados</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .services-hero {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      padding: 120px 0 80px;
      text-align: center;
      color: #fff;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .services-hero h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .services-hero p {
      font-size: 1.2rem;
      opacity: 0.9;
    }

    .services-section {
      padding: 5rem 0;
      background: #f8f9fa;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
      gap: 3rem;
      margin-bottom: 5rem;
    }

    .service-category {
      background: #fff;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .service-category h2 {
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      color: #fff;
      padding: 1.5rem;
      margin: 0;
      font-size: 1.5rem;
    }

    .service-category h2 i {
      margin-right: 0.5rem;
    }

    .service-items {
      padding: 1.5rem;
    }

    .service-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 0;
      border-bottom: 1px solid #eee;
    }

    .service-item:last-child {
      border-bottom: none;
    }

    .service-content h3 {
      color: #333;
      margin-bottom: 0.5rem;
      font-size: 1.1rem;
    }

    .service-content p {
      color: #666;
      font-size: 0.9rem;
      margin-bottom: 0.5rem;
      line-height: 1.4;
    }

    .service-price {
      color: #e17055;
      font-weight: 700;
      font-size: 1.1rem;
    }

    .btn-agendar {
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      color: #fff;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-agendar:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(225, 112, 85, 0.3);
    }

    .process-section {
      background: #fff;
      padding: 3rem;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .process-section h2 {
      text-align: center;
      color: #333;
      margin-bottom: 3rem;
      font-size: 2rem;
    }

    .process-steps {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
    }

    .process-step {
      text-align: center;
      padding: 1rem;
    }

    .step-number {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0 auto 1rem;
    }

    .process-step h3 {
      color: #333;
      margin-bottom: 0.5rem;
    }

    .process-step p {
      color: #666;
      line-height: 1.5;
    }

    @media (max-width: 768px) {
      .services-grid {
        grid-template-columns: 1fr;
      }
      
      .services-hero h1 {
        font-size: 2rem;
      }

      .service-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }
    }
  `]
})
export class ServicesComponent implements OnInit {
  private http = inject(HttpClient);
  
  diagnosticoServices: any[] = [
    { name: 'Diagnóstico Computarizado', description: 'Escaneo completo del sistema electrónico del vehículo', price: 45 },
    { name: 'Diagnóstico de Motor', description: 'Análisis detallado del funcionamiento del motor', price: 60 },
    { name: 'Diagnóstico de Transmisión', description: 'Evaluación del sistema de transmisión automática/manual', price: 55 }
  ];

  mantenimientoServices: any[] = [
    { name: 'Cambio de Aceite', description: 'Cambio de aceite motor con filtro incluido', price: 35 },
    { name: 'Mantenimiento Preventivo', description: 'Revisión general de 21 puntos', price: 80 },
    { name: 'Cambio de Filtros', description: 'Reemplazo de filtros de aire, aceite y combustible', price: 25 }
  ];

  reparacionServices: any[] = [
    { name: 'Reparación de Frenos', description: 'Pastillas, discos y sistema hidráulico', price: 120 },
    { name: 'Sistema Eléctrico', description: 'Reparación de alternador, batería y cableado', price: 90 },
    { name: 'Suspensión', description: 'Amortiguadores, resortes y brazos de suspensión', price: 150 }
  ];

  motorServices: any[] = [
    { name: 'Reparación de Motor', description: 'Reconstrucción parcial o total del motor', price: 800 },
    { name: 'Ajuste de Motor', description: 'Sincronización y ajuste de válvulas', price: 200 },
    { name: 'Sistema de Refrigeración', description: 'Radiador, bomba de agua y termostato', price: 180 }
  ];

  ngOnInit() {
    // Aquí se podrían cargar los servicios desde el backend
    // this.loadServicesFromAPI();
  }

  private loadServicesFromAPI() {
    // Ejemplo de como cargar desde el backend
    // this.http.get('http://localhost:9090/services').subscribe(services => {
    //   // Procesar servicios por categoría
    // });
  }
}