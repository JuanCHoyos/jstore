import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  CreateProductInput,
  Product,
  UpdateProductInput,
} from '@features/products/models/product.model';
import { ProductQueryService } from '@features/products/services/product-query.service';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';

import { UIICon } from '@/shared/icon/ui-icon';

import { PRODUCT_CATEGORIES } from '../../mocks/products.mocks';

@Component({
  selector: 'app-product-add-edit',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputNumberModule,
    InputTextModule,
    MessageModule,
    SelectModule,
    TextareaModule,
    ToastModule,
    UIICon,
  ],
  providers: [MessageService],
  templateUrl: './product-add-edit.component.html',
})
export class ProductAddEditComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogConfig = inject(DynamicDialogConfig);
  private readonly dialogRef = inject(DynamicDialogRef);
  private readonly messageService = inject(MessageService);
  private readonly productQueryService = inject(ProductQueryService);

  productCreateQuery = this.productQueryService.create;
  productUpdateQuery = this.productQueryService.update;
  queryCategories = this.productQueryService.queryCategories;

  productForm = signal<FormGroup>(this.fb.group({}));
  categories = signal(this.queryCategories.data());
  isEdition = signal<boolean>(false);
  product = signal<Product | undefined>(undefined);

  constructor() {
    this.initializeProductForm();
    const product = this.dialogConfig.data['product'] as Product;
    if (product) this.setupEditProductForm(product);
  }

  initializeProductForm() {
    this.productForm.set(
      this.fb.group({
        name: [undefined, Validators.required],
        category: [undefined],
        description: [undefined],
        price: [undefined, [Validators.required, Validators.min(0)]],
        stock: [undefined, [Validators.required, Validators.min(0)]],
        urlImage: [undefined],
      })
    );
  }

  setupEditProductForm(product: Product) {
    this.productForm().patchValue(product);
    this.product.set(product);
    this.isEdition.set(true);
  }

  submit() {
    if (!this.productForm().valid) return;
    if (!this.isEdition()) return this.createProduct();
    return this.updateProduct();
  }

  createProduct() {
    this.productCreateQuery.mutate(this.getProductFormValue<CreateProductInput>());
    this.displaySuccessNotification('Producto creado con exito');
    this.closeDialog();
  }

  updateProduct() {
    this.productUpdateQuery.mutate({
      ...this.getProductFormValue<UpdateProductInput>(),
      _id: this.product()!._id,
    });
    this.displaySuccessNotification('Producto actualizado con exito');
    this.closeDialog();
  }

  getProductFormValue<T>(): T {
    return Object.fromEntries(
      Object.entries(this.productForm().value).filter(([_, v]) => v !== null && v !== '')
    ) as T;
  }

  displaySuccessNotification(message: string) {
    this.messageService.clear();
    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: message,
      life: 5000,
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }
}
