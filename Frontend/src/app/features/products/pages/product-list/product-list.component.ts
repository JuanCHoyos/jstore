import { CommonModule } from '@angular/common';
import { Component, inject, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '@features/products/models/product.model';
import { ProductQueryService } from '@features/products/services/product-query.service';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogService, DynamicDialogModule, DynamicDialogRef } from 'primeng/dynamicdialog';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectModule } from 'primeng/select';
import { Table, TableModule, TablePageEvent } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToolbarModule } from 'primeng/toolbar';

import { DeleteConfirmationService } from '@/core/utils/delete-confirmation.service';
import { UIICon } from '@/shared/icon/ui-icon';
import { Heading, UITitle } from '@/shared/ui-title/ui-title';

import { ProductTable } from '../../components/product-table/product-table';
import { ProductUIService } from '../../services/product-ui.service';
@Component({
  selector: 'app-product-list',
  imports: [
    CommonModule,
    IconFieldModule,
    MultiSelectModule,
    ButtonModule,
    SelectModule,
    TagModule,
    InputIconModule,
    InputTextModule,
    InputNumberModule,
    FormsModule,
    TableModule,
    ToolbarModule,
    DynamicDialogModule,
    ProductTable,
    UITitle,
    UIICon,
  ],
  providers: [DialogService, ConfirmationService],
  templateUrl: './product-list.component.html',
})
export class ProductListComponent {
  private readonly deleteConfirmationService = inject(DeleteConfirmationService);
  private readonly productQueryService = inject(ProductQueryService);
  private readonly productUIService = inject(ProductUIService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  ref = signal<DynamicDialogRef | undefined>(undefined);
  products = signal<Product[]>([]);
  clonedProducts = signal<Record<string, Product>>({});
  queryCategories = this.productQueryService.queryCategories;

  page = signal(0);
  limit = signal(5);
  query = this.productQueryService.queryAll;
  selectedProducts = model<Product[]>([]);
  Heading = Heading;

  constructor() {
    const queryParams = this.route.snapshot.queryParamMap;
    const pageParam = Number(queryParams.get('page')) || 1;
    const limitParam = Number(queryParams.get('limit')) || 10;

    this.page = signal(pageParam);
    this.limit = signal(limitParam);
  }

  clear(table: Table) {
    table.clear();
  }

  pageChange({ first, rows }: TablePageEvent) {
    const newPage = Math.floor(first / rows) + 1;
    const newLimit = rows;
    this.page.set(newPage);
    this.limit.set(newLimit);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: newPage, limit: newLimit },
      queryParamsHandling: 'merge', // mantiene otros params
    });
  }

  goToDetailPage(product: Product) {
    this.router.navigateByUrl(`/products/${product._id}`);
  }

  openProductAddEditDialog(product?: Product) {
    this.productUIService.openProductAddEditDialog(product);
  }

  onDelete(products: Product[]) {
    const multiple = products.length > 1;
    this.deleteConfirmationService
      .confirm({
        message: multiple
          ? `¿Deseas eliminar estos ${products.length} productos?`
          : `¿Deseas eliminar el producto "${products[0].name}"?`,
        header: multiple ? 'Eliminar productos' : 'Eliminar producto',
      })
      .subscribe((confirmed) => {
        if (confirmed) {
          this.productQueryService.delete.mutate(products);
        }
      });
  }
}
