import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="appointment-hero">
      <div class="container">
        <h1>Agendar Cita</h1>
        <p>Programa tu cita de manera rápida y sencilla</p>
      </div>
    </section>

    <section class="appointment-section">
      <div class="container">
        <div class="appointment-grid">
          <div class="appointment-info">
            <h2>¿Por qué agendar con nosotros?</h2>
            
            <div class="benefit">
              <i class="fas fa-clock"></i>
              <div>
                <h3>Horarios Flexibles</h3>
                <p>De lunes a viernes de 8:00 AM a 6:00 PM</p>
              </div>
            </div>

            <div class="benefit">
              <i class="fas fa-tools"></i>
              <div>
                <h3>Diagnóstico Gratuito</h3>
                <p>Evaluación inicial sin costo con tu cita agendada</p>
              </div>
            </div>

            <div class="benefit">
              <i class="fas fa-shield-alt"></i>
              <div>
                <h3>Garantía Total</h3>
                <p>Todos nuestros trabajos incluyen garantía</p>
              </div>
            </div>

            <div class="benefit">
              <i class="fas fa-phone"></i>
              <div>
                <h3>Soporte 24/7</h3>
                <p>Atención telefónica para emergencias</p>
              </div>
            </div>

            <div class="contact-emergency">
              <h3>¿Emergencia?</h3>
              <p>Llámanos ahora: <strong>+1 234 567 8900</strong></p>
            </div>
          </div>

          <div class="appointment-form-container">
            <h2>Información de la Cita</h2>
            
            <form [formGroup]="appointmentForm" (ngSubmit)="onSubmit()" class="appointment-form">
              <div class="form-section">
                <h3>Datos del Cliente</h3>
                
                <div class="form-group">
                  <label for="customerName">Nombre Completo *</label>
                  <input 
                    type="text" 
                    id="customerName" 
                    formControlName="customerName"
                    [class.error]="appointmentForm.get('customerName')?.invalid && appointmentForm.get('customerName')?.touched">
                  <div class="error-message" *ngIf="appointmentForm.get('customerName')?.invalid && appointmentForm.get('customerName')?.touched">
                    El nombre es requerido
                  </div>
                </div>

                <div class="form-group">
                  <label for="email">Correo Electrónico *</label>
                  <input 
                    type="email" 
                    id="email" 
                    formControlName="email"
                    [class.error]="appointmentForm.get('email')?.invalid && appointmentForm.get('email')?.touched">
                  <div class="error-message" *ngIf="appointmentForm.get('email')?.invalid && appointmentForm.get('email')?.touched">
                    Ingrese un correo válido
                  </div>
                </div>

                <div class="form-group">
                  <label for="phone">Teléfono *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    formControlName="phone"
                    [class.error]="appointmentForm.get('phone')?.invalid && appointmentForm.get('phone')?.touched">
                  <div class="error-message" *ngIf="appointmentForm.get('phone')?.invalid && appointmentForm.get('phone')?.touched">
                    El teléfono es requerido
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3>Datos del Vehículo</h3>
                
                <div class="form-row">
                  <div class="form-group">
                    <label for="brand">Marca *</label>
                    <select 
                      id="brand" 
                      formControlName="brand"
                      [class.error]="appointmentForm.get('brand')?.invalid && appointmentForm.get('brand')?.touched">
                      <option value="">Seleccione marca</option>
                      <option value="Toyota">Toyota</option>
                      <option value="Honda">Honda</option>
                      <option value="Ford">Ford</option>
                      <option value="Chevrolet">Chevrolet</option>
                      <option value="Nissan">Nissan</option>
                      <option value="Hyundai">Hyundai</option>
                      <option value="Kia">Kia</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label for="model">Modelo *</label>
                    <input 
                      type="text" 
                      id="model" 
                      formControlName="model"
                      [class.error]="appointmentForm.get('model')?.invalid && appointmentForm.get('model')?.touched">
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="year">Año *</label>
                    <input 
                      type="number" 
                      id="year" 
                      formControlName="year" 
                      min="1990" 
                      max="2025"
                      [class.error]="appointmentForm.get('year')?.invalid && appointmentForm.get('year')?.touched">
                  </div>

                  <div class="form-group">
                    <label for="licensePlate">Placa</label>
                    <input 
                      type="text" 
                      id="licensePlate" 
                      formControlName="licensePlate"
                      style="text-transform: uppercase;">
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3>Detalles de la Cita</h3>
                
                <div class="form-row">
                  <div class="form-group">
                    <label for="date">Fecha Preferida *</label>
                    <input 
                      type="date" 
                      id="date" 
                      formControlName="date"
                      [min]="getTomorrowDate()"
                      [class.error]="appointmentForm.get('date')?.invalid && appointmentForm.get('date')?.touched">
                  </div>

                  <div class="form-group">
                    <label for="time">Hora Preferida *</label>
                    <select 
                      id="time" 
                      formControlName="time"
                      [class.error]="appointmentForm.get('time')?.invalid && appointmentForm.get('time')?.touched">
                      <option value="">Seleccione hora</option>
                      <option value="08:00">8:00 AM</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                      <option value="17:00">5:00 PM</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label for="serviceType">Tipo de Servicio *</label>
                  <select 
                    id="serviceType" 
                    formControlName="serviceType"
                    [class.error]="appointmentForm.get('serviceType')?.invalid && appointmentForm.get('serviceType')?.touched">
                    <option value="">Seleccione servicio</option>
                    <option value="Diagnóstico">Diagnóstico General</option>
                    <option value="Cambio de Aceite">Cambio de Aceite</option>
                    <option value="Frenos">Reparación de Frenos</option>
                    <option value="Motor">Reparación de Motor</option>
                    <option value="Mantenimiento">Mantenimiento Preventivo</option>
                    <option value="Suspensión">Sistema de Suspensión</option>
                    <option value="Eléctrico">Sistema Eléctrico</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>

                <div class="form-group">
                  <label for="description">Descripción del Problema</label>
                  <textarea 
                    id="description" 
                    formControlName="description" 
                    rows="4"
                    placeholder="Describa los síntomas o problemas que presenta su vehículo..."></textarea>
                </div>
              </div>

              <button 
                type="submit" 
                class="btn-submit" 
                [disabled]="appointmentForm.invalid || isSubmitting">
                <i class="fas fa-calendar-check" *ngIf="!isSubmitting"></i>
                <i class="fas fa-spinner fa-spin" *ngIf="isSubmitting"></i>
                {{ isSubmitting ? 'Agendando...' : 'Agendar Cita' }}
              </button>
            </form>

            <div class="success-message" *ngIf="submitSuccess">
              <i class="fas fa-check-circle"></i>
              <h3>¡Cita Agendada Exitosamente!</h3>
              <p>Nos pondremos en contacto contigo para confirmar la cita.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .appointment-hero {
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

    .appointment-hero h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .appointment-hero p {
      font-size: 1.2rem;
      opacity: 0.9;
    }

    .appointment-section {
      padding: 5rem 0;
      background: #f8f9fa;
    }

    .appointment-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 4rem;
    }

    .appointment-info h2 {
      color: #333;
      margin-bottom: 2rem;
      font-size: 1.8rem;
    }

    .benefit {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .benefit i {
      font-size: 1.5rem;
      color: #e17055;
      margin-top: 0.5rem;
    }

    .benefit h3 {
      color: #333;
      margin-bottom: 0.5rem;
    }

    .benefit p {
      color: #666;
      margin: 0;
    }

    .contact-emergency {
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      color: #fff;
      padding: 2rem;
      border-radius: 10px;
      text-align: center;
      margin-top: 2rem;
    }

    .contact-emergency h3 {
      margin-bottom: 0.5rem;
    }

    .appointment-form-container {
      background: #fff;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .appointment-form-container h2 {
      color: #333;
      margin-bottom: 2rem;
      text-align: center;
    }

    .form-section {
      margin-bottom: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid #eee;
    }

    .form-section:last-of-type {
      border-bottom: none;
    }

    .form-section h3 {
      color: #e17055;
      margin-bottom: 1rem;
      font-size: 1.2rem;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      color: #333;
      font-weight: 600;
    }

    .form-group input,
    .form-group select,
    .form-group textarea {
      width: 100%;
      padding: 0.8rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #e17055;
    }

    .form-group input.error,
    .form-group select.error {
      border-color: #dc3545;
    }

    .error-message {
      color: #dc3545;
      font-size: 0.9rem;
      margin-top: 0.5rem;
    }

    .btn-submit {
      width: 100%;
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      color: #fff;
      border: none;
      padding: 1rem 2rem;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(225, 112, 85, 0.3);
    }

    .btn-submit:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .success-message {
      background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
      color: #fff;
      padding: 2rem;
      border-radius: 10px;
      text-align: center;
      margin-top: 2rem;
    }

    .success-message i {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .success-message h3 {
      margin-bottom: 0.5rem;
    }

    @media (max-width: 768px) {
      .appointment-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .appointment-hero h1 {
        font-size: 2rem;
      }
    }
  `]
})
export class AppointmentComponent {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  appointmentForm: FormGroup;
  isSubmitting = false;
  submitSuccess = false;

  constructor() {
    this.appointmentForm = this.fb.group({
      customerName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      brand: ['', [Validators.required]],
      model: ['', [Validators.required]],
      year: ['', [Validators.required, Validators.min(1990), Validators.max(2025)]],
      licensePlate: [''],
      date: ['', [Validators.required]],
      time: ['', [Validators.required]],
      serviceType: ['', [Validators.required]],
      description: ['']
    });
  }

  getTomorrowDate(): string {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }

  onSubmit() {
    if (this.appointmentForm.valid) {
      this.isSubmitting = true;
      
      const appointmentData = {
        customer: {
          name: this.appointmentForm.get('customerName')?.value,
          email: this.appointmentForm.get('email')?.value,
          phone: this.appointmentForm.get('phone')?.value
        },
        vehicle: {
          brand: this.appointmentForm.get('brand')?.value,
          model: this.appointmentForm.get('model')?.value,
          year: this.appointmentForm.get('year')?.value,
          licensePlate: this.appointmentForm.get('licensePlate')?.value || null
        },
        date: this.appointmentForm.get('date')?.value,
        time: this.appointmentForm.get('time')?.value,
        serviceType: this.appointmentForm.get('serviceType')?.value,
        description: this.appointmentForm.get('description')?.value || '',
        status: 'Pendiente'
      };

      // Simular envío al backend
      setTimeout(() => {
        // En producción, aquí iría la llamada al API:
        // this.http.post('http://localhost:9090/appointments', appointmentData).subscribe(...)
        
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.appointmentForm.reset();
        
        // Ocultar mensaje de éxito después de 5 segundos
        setTimeout(() => {
          this.submitSuccess = false;
        }, 5000);
      }, 2000);
    }
  }
}