import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogService } from 'primeng/dynamicdialog';

import { DeleteConfirmationService } from '@/core/utils/delete-confirmation.service';
import { UIICon } from '@/shared/icon/ui-icon';
import { Heading, UITitle } from '@/shared/ui-title/ui-title';

import { Product } from '../../models/product.model';
import { ProductQueryService } from '../../services/product-query.service';
import { ProductUIService } from '../../services/product-ui.service';
import { injectQuery } from '@tanstack/angular-query-experimental';
import { firstValueFrom } from 'rxjs';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, ButtonModule, UIICon, UITitle],
  providers: [DialogService, ConfirmationService],
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent {
  Heading = Heading;
  private readonly productService = inject(ProductService);
  private readonly productQueryService = inject(ProductQueryService);
  private readonly productUIService = inject(ProductUIService);
  private readonly deleteConfirmationService = inject(DeleteConfirmationService);
  private readonly router = inject(Router);
  @Input() id = '';

  query = injectQuery(() => ({
    queryKey: ['products', this.id],
    queryFn: () => firstValueFrom(this.productService.getById(this.id)),
    retry: 0,
  }));

  back() {
    this.router.navigateByUrl('/products');
  }

  openProductAddEditDialog(product?: Product) {
    this.productUIService.openProductAddEditDialog(product);
  }

  onDelete(products: Product[]) {
    this.deleteConfirmationService
      .confirm({
        message: `¿Deseas eliminar el producto "${products[0].name}"?`,
        header: 'Eliminar producto',
      })
      .subscribe((confirmed) => {
        if (confirmed) {
          this.productQueryService.delete.mutate(products);
        }
      });
  }
}
