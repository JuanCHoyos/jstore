import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse } from '@/core/models/api-response.model';
import { extractData } from '@/core/utils/rxjs-helpers';
import { environment } from '@/enviroments/environment';

import { Category, CreateProductInput, Product, UpdateProductInput } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly httpClient = inject(HttpClient);
  private readonly API_URL = environment.apiBaseUrl;

  getAll(): Observable<Product[]> {
    return this.httpClient
      .get<ApiResponse<Product[]>>(`${this.API_URL}/products`)
      .pipe(extractData<Product[]>());
  }

  getAllCategories(): Observable<Category[]> {
    return this.httpClient
      .get<ApiResponse<Category[]>>(`${this.API_URL}/products/categories`)
      .pipe(extractData<Category[]>());
  }

  getById(_id: Product['_id']): Observable<Product | undefined> {
    return this.httpClient
      .get<ApiResponse<Product>>(`${this.API_URL}/products/${_id}`)
      .pipe(extractData<Product>());
  }

  create(product: CreateProductInput): Observable<Product> {
    return this.httpClient
      .post<ApiResponse<Product>>(`${this.API_URL}/products/create`, product)
      .pipe(extractData<Product>());
  }

  update(product: UpdateProductInput): Observable<Product> {
    return this.httpClient
      .put<ApiResponse<Product>>(`${this.API_URL}/products/update/${product._id}`, product)
      .pipe(extractData<Product>());
  }

  delete(ids: string[]): Observable<Product[]> {
    return this.httpClient
      .delete<ApiResponse<Product[]>>(`${this.API_URL}/products/delete`, {
        body: { ids },
      })
      .pipe(extractData<Product[]>());
  }
}
