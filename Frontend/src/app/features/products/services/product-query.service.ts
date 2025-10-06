import { inject, Injectable } from '@angular/core';
import {
  injectMutation,
  injectQuery,
  keepPreviousData,
  QueryClient,
} from '@tanstack/angular-query-experimental';
import { firstValueFrom } from 'rxjs';

import { CreateProductInput, Product, UpdateProductInput } from '../models/product.model';
import { ProductService } from './product.service';

const PRODUCT_KEY = 'products';
@Injectable({
  providedIn: 'root',
})
export class ProductQueryService {
  private readonly productService = inject(ProductService);
  private readonly queryClient = inject(QueryClient);

  queryAll = injectQuery(() => ({
    queryKey: [PRODUCT_KEY],
    queryFn: () => firstValueFrom(this.productService.getAll()),
    placeholderData: keepPreviousData,
  }));

  queryCategories = injectQuery(() => ({
    queryKey: ['categories'],
    queryFn: () => firstValueFrom(this.productService.getAllCategories()),
    retry: 0,
  }));

  query = (_id: string) =>
    injectQuery(() => ({
      queryKey: ['product', _id],
      queryFn: () => firstValueFrom(this.productService.getById(_id)),
      retry: 0,
    }));

  create = injectMutation(() => ({
    mutationFn: (product: CreateProductInput) =>
      firstValueFrom(this.productService.create(product)),
    onSuccess: () => {
      this.invalidateProductRequests();
    },
  }));

  update = injectMutation(() => ({
    mutationFn: (product: UpdateProductInput) =>
      firstValueFrom(this.productService.update(product)),
    onSuccess: () => {
      this.invalidateProductRequests();
    },
  }));

  delete = injectMutation(() => ({
    mutationFn: (products: Product[]) =>
      firstValueFrom(this.productService.delete(products.map(({ _id }) => _id))),
    onSuccess: () => {
      this.invalidateProductRequests();
    },
  }));

  invalidateProductRequests() {
    this.queryClient.invalidateQueries({ queryKey: [PRODUCT_KEY] });
  }
}
