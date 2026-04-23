/**
 * Product domain model
 * 
 * Represents a product entity in the system
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  available: boolean;
  totalValue: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * DTO for creating a new product
 */
export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  stock: number;
}

/**
 * DTO for updating an existing product
 */
export interface UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
}
