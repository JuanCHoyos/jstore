import { CommonModule } from '@angular/common';
import { Component, input, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogService, DynamicDialogModule } from 'primeng/dynamicdialog';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectModule } from 'primeng/select';
import { Table, TableModule, TablePageEvent } from 'primeng/table';

import { Category, Product } from '../../models/product.model';
import { Column } from '../../models/table.model';
import { ProductPlaceholder } from '../product-placeholder/product-placeholder';

@Component({
  selector: 'app-product-table',
  imports: [
    CommonModule,
    IconFieldModule,
    MultiSelectModule,
    ButtonModule,
    SelectModule,
    InputIconModule,
    InputTextModule,
    InputNumberModule,
    FormsModule,
    TableModule,
    DynamicDialogModule,
    ProductPlaceholder,
  ],
  providers: [DialogService, ConfirmationService],
  templateUrl: './product-table.html',
})
export class ProductTable {
  products = input.required<Product[]>();
  loading = input<boolean>();
  categories = input<Category[]>([]);
  selectedProducts = model<Product[]>([]);
  rows = signal<number[]>([5, 10, 20, 25]);
  page = model<number>(0);
  limit = model<number>(this.rows()[0]);
  handleAdd = output();
  handleDelete = output<Product[]>();
  handleEdit = output<Product>();
  handleDetail = output<Product>();

  columns = signal<Column[]>([
    {
      field: 'name',
      header: 'Nombre',
      sort: true,
    },
    {
      field: 'price',
      header: 'Precio',
      filter: true,
      filterType: 'numeric',
    },
    {
      field: 'stock',
      header: 'Stock',
      filter: true,
      filterType: 'numeric',
    },
  ]);

  clear(table: Table) {
    table.clear();
  }

  pageChange({ first, rows }: TablePageEvent) {
    const newPage = Math.floor(first / rows) + 1;
    const newLimit = rows;
    this.page.set(newPage);
    this.page.set(newLimit);
  }

  getCategoryColor(category: string) {
    const foundCategory = this.categories().find((_category) => _category.name === category);
    return foundCategory ? foundCategory.color : null;
  }
}
