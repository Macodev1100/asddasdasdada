import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="contact-hero">
      <div class="container">
        <h1>Contacto</h1>
        <p>Estamos aquí para ayudarte con cualquier consulta</p>
      </div>
    </section>

    <section class="contact-section">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <h2>Información de Contacto</h2>
            
            <div class="contact-item">
              <div class="contact-icon">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div class="contact-details">
                <h3>Dirección</h3>
                <p>Av. Principal 123, Centro<br>Ciudad, Estado 12345</p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">
                <i class="fas fa-phone"></i>
              </div>
              <div class="contact-details">
                <h3>Teléfono</h3>
                <p>+1 234 567 8900<br>+1 234 567 8901</p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">
                <i class="fas fa-envelope"></i>
              </div>
              <div class="contact-details">
                <h3>Email</h3>
                <p>info&#64;tallerpro.com<br>soporte&#64;tallerpro.com</p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">
                <i class="fas fa-clock"></i>
              </div>
              <div class="contact-details">
                <h3>Horarios de Atención</h3>
                <p>
                  <strong>Lun - Vie:</strong> 8:00 AM - 6:00 PM<br>
                  <strong>Sábado:</strong> 8:00 AM - 2:00 PM<br>
                  <strong>Domingo:</strong> Cerrado
                </p>
              </div>
            </div>

            <div class="social-links">
              <h3>Síguenos en:</h3>
              <div class="social-icons">
                <a href="#" class="social-icon">
                  <i class="fab fa-facebook"></i>
                </a>
                <a href="#" class="social-icon">
                  <i class="fab fa-instagram"></i>
                </a>
                <a href="#" class="social-icon">
                  <i class="fab fa-whatsapp"></i>
                </a>
                <a href="#" class="social-icon">
                  <i class="fab fa-twitter"></i>
                </a>
              </div>
            </div>
          </div>

          <div class="contact-form-container">
            <h2>Envíanos un Mensaje</h2>
            
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="name">Nombre Completo *</label>
                  <input 
                    type="text" 
                    id="name" 
                    formControlName="name"
                    [class.error]="contactForm.get('name')?.invalid && contactForm.get('name')?.touched">
                  <div class="error-message" *ngIf="contactForm.get('name')?.invalid && contactForm.get('name')?.touched">
                    El nombre es requerido
                  </div>
                </div>

                <div class="form-group">
                  <label for="email">Correo Electrónico *</label>
                  <input 
                    type="email" 
                    id="email" 
                    formControlName="email"
                    [class.error]="contactForm.get('email')?.invalid && contactForm.get('email')?.touched">
                  <div class="error-message" *ngIf="contactForm.get('email')?.invalid && contactForm.get('email')?.touched">
                    Ingrese un correo válido
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="phone">Teléfono</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    formControlName="phone">
                </div>

                <div class="form-group">
                  <label for="subject">Asunto *</label>
                  <select 
                    id="subject" 
                    formControlName="subject"
                    [class.error]="contactForm.get('subject')?.invalid && contactForm.get('subject')?.touched">
                    <option value="">Seleccione un asunto</option>
                    <option value="informacion">Solicitar Información</option>
                    <option value="cotizacion">Solicitar Cotización</option>
                    <option value="cita">Agendar Cita</option>
                    <option value="queja">Queja o Reclamo</option>
                    <option value="sugerencia">Sugerencia</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label for="message">Mensaje *</label>
                <textarea 
                  id="message" 
                  formControlName="message" 
                  rows="5"
                  placeholder="Escribe tu mensaje aquí..."
                  [class.error]="contactForm.get('message')?.invalid && contactForm.get('message')?.touched"></textarea>
                <div class="error-message" *ngIf="contactForm.get('message')?.invalid && contactForm.get('message')?.touched">
                  El mensaje es requerido
                </div>
              </div>

              <div class="form-group checkbox-group">
                <label class="checkbox-label">
                  <input type="checkbox" formControlName="acceptTerms">
                  <span class="checkmark"></span>
                  Acepto los términos y condiciones y autorizo el tratamiento de mis datos personales
                </label>
                <div class="error-message" *ngIf="contactForm.get('acceptTerms')?.invalid && contactForm.get('acceptTerms')?.touched">
                  Debe aceptar los términos y condiciones
                </div>
              </div>

              <button 
                type="submit" 
                class="btn-submit" 
                [disabled]="contactForm.invalid || isSubmitting">
                <i class="fas fa-paper-plane" *ngIf="!isSubmitting"></i>
                <i class="fas fa-spinner fa-spin" *ngIf="isSubmitting"></i>
                {{ isSubmitting ? 'Enviando...' : 'Enviar Mensaje' }}
              </button>
            </form>

            <div class="success-message" *ngIf="submitSuccess">
              <i class="fas fa-check-circle"></i>
              <h3>¡Mensaje Enviado!</h3>
              <p>Gracias por contactarnos. Te responderemos pronto.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="map-section">
      <div class="container">
        <h2>Nuestra Ubicación</h2>
        <div class="map-container">
          <div class="map-placeholder">
            <i class="fas fa-map-marked-alt"></i>
            <h3>Encuéntranos aquí</h3>
            <p>Av. Principal 123, Centro<br>Ciudad, Estado 12345</p>
            <div class="map-actions">
              <button class="btn-map">Ver en Google Maps</button>
              <button class="btn-map">Cómo llegar</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-hero {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      padding: 120px 0 80px;
      text-align: center;
      color: #fff;
    }

    .contact-hero h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .contact-hero p {
      font-size: 1.2rem;
      opacity: 0.9;
    }

    .contact-section {
      padding: 5rem 0;
      background: #f8f9fa;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 4rem;
    }

    .contact-info h2 {
      color: #333;
      margin-bottom: 2rem;
    }

    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .contact-icon {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .contact-icon i {
      font-size: 1.5rem;
      color: #fff;
    }

    .contact-details h3 {
      color: #333;
      margin-bottom: 0.5rem;
    }

    .contact-details p {
      color: #666;
      line-height: 1.5;
    }

    .social-links {
      background: #fff;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .social-links h3 {
      color: #333;
      margin-bottom: 1rem;
    }

    .social-icons {
      display: flex;
      gap: 1rem;
    }

    .social-icon {
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 1.2rem;
      transition: all 0.3s ease;
    }

    .social-icon:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(225, 112, 85, 0.3);
    }

    .contact-form-container {
      background: #fff;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .contact-form-container h2 {
      color: #333;
      margin-bottom: 2rem;
      text-align: center;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group {
      margin-bottom: 1rem;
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
    .form-group select.error,
    .form-group textarea.error {
      border-color: #dc3545;
    }

    .error-message {
      color: #dc3545;
      font-size: 0.9rem;
      margin-top: 0.5rem;
    }

    .checkbox-group {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
    }

    .checkbox-label {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      cursor: pointer;
      font-size: 0.9rem;
    }

    .checkbox-label input[type="checkbox"] {
      width: auto;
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

    .map-section {
      padding: 5rem 0;
      background: #fff;
      text-align: center;
    }

    .map-section h2 {
      color: #333;
      margin-bottom: 3rem;
    }

    .map-container {
      max-width: 800px;
      margin: 0 auto;
    }

    .map-placeholder {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      color: #fff;
      padding: 4rem 2rem;
      border-radius: 15px;
      text-align: center;
    }

    .map-placeholder i {
      font-size: 4rem;
      color: #e17055;
      margin-bottom: 1rem;
    }

    .map-placeholder h3 {
      margin-bottom: 1rem;
    }

    .map-placeholder p {
      margin-bottom: 2rem;
      opacity: 0.9;
    }

    .map-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn-map {
      background: rgba(255,255,255,0.1);
      color: #fff;
      border: 2px solid #e17055;
      padding: 0.8rem 1.5rem;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-map:hover {
      background: #e17055;
      color: #fff;
    }

    @media (max-width: 768px) {
      .contact-hero h1 {
        font-size: 2rem;
      }

      .contact-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .social-icons {
        justify-content: center;
      }

      .map-actions {
        flex-direction: column;
        align-items: center;
      }
    }
  `]
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  contactForm: FormGroup;
  isSubmitting = false;
  submitSuccess = false;

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      
      const contactData = this.contactForm.value;
      
      // Simular envío
      setTimeout(() => {
        // En producción aquí iría la llamada al API del backend
        console.log('Mensaje enviado:', contactData);
        
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.contactForm.reset();
        
        // Ocultar mensaje de éxito después de 5 segundos
        setTimeout(() => {
          this.submitSuccess = false;
        }, 5000);
      }, 2000);
    }
  }
}