import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PricingService } from '../../services/pricing';
import { PricingEditor } from '../pricing-editor/pricing-editor';

@Component({
  selector: 'app-pricing-table',
  standalone: true,
  imports: [CommonModule, PricingEditor],
  templateUrl: './pricing-table.html',
  styleUrl: './pricing-table.scss'
})
export class PricingTable {
  pricing = inject(PricingService);

  onPriceChange(tierId: string, item: string, newPrice: number) {
    this.pricing.updatePrice(tierId, item, newPrice);
  }

  removeTier(tierId: string) {
    this.pricing.removeTier(tierId);
  }

  addTier() {
    const name = prompt('Enter new tier name:');
    if (name) {
      this.pricing.addTier(name);
    }
  }
}
