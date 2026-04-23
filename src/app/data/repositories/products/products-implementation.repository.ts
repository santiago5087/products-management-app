import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductsRepository } from '../../../domain/repositories';
import { CreateProductDto, Product, UpdateProductDto, PaginatedResponse, PaginationParams } from '../../../domain/models';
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

  public getPaginated(params: PaginationParams): Observable<PaginatedResponse<Product>> {
    let httpParams = new HttpParams()
      .set('page', params.page.toString())
      .set('limit', params.limit.toString());

    if (params.sortBy) {
      httpParams = httpParams.set('sortBy', params.sortBy);
    }

    if (params.order) {
      httpParams = httpParams.set('order', params.order);
    }

    return this.http.get<PaginatedResponse<Product>>(this.apiUrl, { params: httpParams });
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
