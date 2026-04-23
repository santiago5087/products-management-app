import { Observable } from 'rxjs';
import { CreateProductDto, Product, UpdateProductDto, PaginatedResponse, PaginationParams } from '../models';

/**
 * Abstract repository for products
 * 
 * Defines the contract for data access operations.
 * Implementations should be provided in the data layer.
 */
export abstract class ProductsRepository {
  /**
   * Get all products
   */
  public abstract getAll(): Observable<Product[]>;

  /**
   * Get paginated products
   */
  public abstract getPaginated(params: PaginationParams): Observable<PaginatedResponse<Product>>;

  /**
   * Get a product by ID
   */
  public abstract getById(id: string): Observable<Product>;

  /**
   * Create a new product
   */
  public abstract create(product: CreateProductDto): Observable<Product>;

  /**
   * Update an existing product
   */
  public abstract update(id: string, product: UpdateProductDto): Observable<Product>;

  /**
   * Delete a product
   */
  public abstract delete(id: string): Observable<void>;
}
