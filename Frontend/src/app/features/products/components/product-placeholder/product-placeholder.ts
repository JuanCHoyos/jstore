import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';

import { UIICon } from '@/shared/icon/ui-icon';
import { Heading, UITitle } from '@/shared/ui-title/ui-title';

@Component({
  selector: 'app-product-placeholder',
  imports: [CommonModule, ButtonModule, UIICon, UITitle],
  templateUrl: './product-placeholder.html',
})
export class ProductPlaceholder {
  Heading = Heading;
  showAddButton = input<boolean>(true);
  buttonLabel = input<string>('Add');
  title = input.required<string>();
  description = input.required<string>();
  handleClick = output<boolean>();

  handleAddButton() {
    this.handleClick.emit(true);
  }
}
