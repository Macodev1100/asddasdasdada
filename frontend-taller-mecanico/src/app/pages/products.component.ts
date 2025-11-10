import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="products-hero">
      <div class="container">
        <h1>Productos y Repuestos</h1>
        <p>Repuestos originales y de alta calidad para tu vehículo</p>
      </div>
    </section>

    <section class="products-section">
      <div class="container">
        <div class="categories-filter">
          <button 
            class="filter-btn" 
            [class.active]="selectedCategory === 'all'"
            (click)="filterByCategory('all')">
            Todos
          </button>
          <button 
            class="filter-btn" 
            [class.active]="selectedCategory === 'frenos'"
            (click)="filterByCategory('frenos')">
            Frenos
          </button>
          <button 
            class="filter-btn" 
            [class.active]="selectedCategory === 'motor'"
            (click)="filterByCategory('motor')">
            Motor
          </button>
          <button 
            class="filter-btn" 
            [class.active]="selectedCategory === 'suspension'"
            (click)="filterByCategory('suspension')">
            Suspensión
          </button>
          <button 
            class="filter-btn" 
            [class.active]="selectedCategory === 'aceites'"
            (click)="filterByCategory('aceites')">
            Aceites
          </button>
        </div>

        <div class="products-grid">
          <div class="product-card" *ngFor="let product of filteredProducts">
            <div class="product-image">
              <i class="fas fa-cog"></i>
            </div>
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="product-description">{{ product.description }}</p>
              <div class="product-meta">
                <span class="category">{{ product.category }}</span>
                <span class="stock" [class.low-stock]="product.stock < 5">
                  Stock: {{ product.stock }}
                </span>
              </div>
              <div class="product-price">\${{ product.price }}</div>
              <button class="btn-contact">Consultar Precio</button>
            </div>
          </div>
        </div>

        <div class="empty-state" *ngIf="filteredProducts.length === 0">
          <i class="fas fa-search"></i>
          <h3>No se encontraron productos</h3>
          <p>Prueba con otra categoría o contactanos para productos específicos</p>
        </div>
      </div>
    </section>

    <section class="contact-section">
      <div class="container">
        <div class="contact-info">
          <h2>¿No encuentras lo que buscas?</h2>
          <p>Contáctanos y te ayudamos a conseguir el repuesto que necesitas</p>
          <div class="contact-methods">
            <div class="contact-method">
              <i class="fas fa-phone"></i>
              <span>+1 234 567 8900</span>
            </div>
            <div class="contact-method">
              <i class="fab fa-whatsapp"></i>
              <span>WhatsApp</span>
            </div>
            <div class="contact-method">
              <i class="fas fa-envelope"></i>
              <span>repuestos@tallerpro.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .products-hero {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      padding: 120px 0 80px;
      text-align: center;
      color: #fff;
    }

    .products-hero h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .products-hero p {
      font-size: 1.2rem;
      opacity: 0.9;
    }

    .products-section {
      padding: 5rem 0;
      background: #f8f9fa;
    }

    .categories-filter {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }

    .filter-btn {
      background: #fff;
      border: 2px solid #e9ecef;
      padding: 0.8rem 1.5rem;
      border-radius: 25px;
      color: #666;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .filter-btn:hover,
    .filter-btn.active {
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      border-color: #e17055;
      color: #fff;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 2rem;
    }

    .product-card {
      background: #fff;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
    }

    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(0,0,0,0.15);
    }

    .product-image {
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      height: 200px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .product-image i {
      font-size: 4rem;
      color: #fff;
    }

    .product-info {
      padding: 1.5rem;
    }

    .product-info h3 {
      color: #333;
      margin-bottom: 0.5rem;
      font-size: 1.2rem;
    }

    .product-description {
      color: #666;
      font-size: 0.9rem;
      margin-bottom: 1rem;
      line-height: 1.4;
    }

    .product-meta {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
      font-size: 0.9rem;
    }

    .category {
      background: #e9ecef;
      color: #666;
      padding: 0.2rem 0.5rem;
      border-radius: 10px;
      font-size: 0.8rem;
    }

    .stock {
      color: #28a745;
    }

    .stock.low-stock {
      color: #dc3545;
      font-weight: 600;
    }

    .product-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: #e17055;
      margin-bottom: 1rem;
    }

    .btn-contact {
      width: 100%;
      background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
      color: #fff;
      border: none;
      padding: 0.8rem;
      border-radius: 8px;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-contact:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(225, 112, 85, 0.3);
    }

    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      color: #666;
    }

    .empty-state i {
      font-size: 4rem;
      color: #ddd;
      margin-bottom: 1rem;
    }

    .contact-section {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
      padding: 4rem 0;
      text-align: center;
      color: #fff;
    }

    .contact-section h2 {
      margin-bottom: 1rem;
    }

    .contact-section p {
      margin-bottom: 2rem;
      opacity: 0.9;
    }

    .contact-methods {
      display: flex;
      justify-content: center;
      gap: 2rem;
      flex-wrap: wrap;
    }

    .contact-method {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255,255,255,0.1);
      padding: 1rem 1.5rem;
      border-radius: 10px;
      transition: all 0.3s ease;
    }

    .contact-method:hover {
      background: rgba(255,255,255,0.2);
    }

    .contact-method i {
      font-size: 1.2rem;
      color: #e17055;
    }

    @media (max-width: 768px) {
      .products-hero h1 {
        font-size: 2rem;
      }

      .products-grid {
        grid-template-columns: 1fr;
      }

      .contact-methods {
        flex-direction: column;
        align-items: center;
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
  private http = inject(HttpClient);
  
  selectedCategory = 'all';
  products: any[] = [
    {
      id: 1,
      name: 'Pastillas de Freno Delanteras',
      description: 'Pastillas de freno cerámicas para máximo rendimiento',
      category: 'frenos',
      price: 89.99,
      stock: 15
    },
    {
      id: 2,
      name: 'Aceite Motor 5W-30',
      description: 'Aceite sintético premium para motores modernos',
      category: 'aceites',
      price: 24.99,
      stock: 32
    },
    {
      id: 3,
      name: 'Filtro de Aire',
      description: 'Filtro de aire de alta eficiencia',
      category: 'motor',
      price: 15.99,
      stock: 8
    },
    {
      id: 4,
      name: 'Amortiguadores Traseros',
      description: 'Par de amortiguadores para suspensión trasera',
      category: 'suspension',
      price: 180.00,
      stock: 6
    },
    {
      id: 5,
      name: 'Discos de Freno',
      description: 'Discos de freno ventilados delanteros',
      category: 'frenos',
      price: 120.00,
      stock: 4
    },
    {
      id: 6,
      name: 'Bujías Iridium',
      description: 'Set de 4 bujías de iridium larga duración',
      category: 'motor',
      price: 45.99,
      stock: 20
    }
  ];
  
  filteredProducts: any[] = [];

  ngOnInit() {
    this.filteredProducts = this.products;
    // En producción se cargarían desde el backend
    // this.loadProductsFromAPI();
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    if (category === 'all') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(product => 
        product.category === category
      );
    }
  }

  private loadProductsFromAPI() {
    // this.http.get('http://localhost:9090/products').subscribe(products => {
    //   this.products = products;
    //   this.filterByCategory(this.selectedCategory);
    // });
  }
}