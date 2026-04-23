import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductsRepository } from '../../../domain/repositories';
import { CreateProductDto, Product, UpdateProductDto } from '../../../domain/models';
import { environment } from '../../../../environments/environment';

/**
 * Products repository implementation using HttpClient
 * 
 * Implements the ProductsRepository contract with HTTP calls to the backend API
 */
@Injectable()
export class ProductsImplementationRepository extends ProductsRepository {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/products`;

  public getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  public getById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  public create(product: CreateProductDto): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  public update(id: string, product: UpdateProductDto): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  public delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
