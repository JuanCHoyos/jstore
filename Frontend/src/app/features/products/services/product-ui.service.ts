import { inject, Injectable } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';

import { ProductAddEditComponent } from '../components/product-add-edit/product-add-edit.component';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductUIService {
  private readonly dialogService = inject(DialogService);
  openProductAddEditDialog(product?: Product) {
    return this.dialogService.open(ProductAddEditComponent, {
      header: 'Nuevo Producto',
      modal: true,
      data: {
        product,
      },
      closeOnEscape: true,
      dismissableMask: true,
      closable: true,
      breakpoints: {
        '960px': '75vw',
        '640px': '95vw',
      },
    });
  }
}
