import { Injectable, signal, computed } from '@angular/core';

export interface PricingTier {
  id: string;
  name: string;
  values: Record<string, number>;
}

export interface PricingData {
  tiers: PricingTier[];
  items: string[];
}

@Injectable({
  providedIn: 'root'
})
export class PricingService {
  // Mocked state: "Display item tiers as columns and corresponding prices as rows"
  // So tiers (Basic, Premium) are columns, and items (Flat Fee, Size M, Extra) are rows.
  public state = signal<PricingData>({
    tiers: [
      { id: '1', name: 'Starter', values: { 'Flat Fee': 100, 'Size M Charge': 50, 'Extra Percentage': 5 } },
      { id: '2', name: 'Professional', values: { 'Flat Fee': 200, 'Size M Charge': 80, 'Extra Percentage': 10 } },
      { id: '3', name: 'Enterprise', values: { 'Flat Fee': 400, 'Size M Charge': 120, 'Extra Percentage': 15 } }
    ],
    items: ['Flat Fee', 'Size M Charge', 'Extra Percentage']
  });

  public tiers = computed(() => this.state().tiers);
  public items = computed(() => this.state().items);

  updatePrice(tierId: string, item: string, newPrice: number) {
    this.state.update(data => {
      const tiers = data.tiers.map(t => {
        if (t.id === tierId) {
          return { ...t, values: { ...t.values, [item]: newPrice } };
        }
        return t;
      });
      return { ...data, tiers };
    });
  }

  addTier(name: string) {
    this.state.update(data => {
      const newId = Date.now().toString();
      const newTier: PricingTier = { id: newId, name, values: {} };
      data.items.forEach(item => newTier.values[item] = 0);
      return { ...data, tiers: [...data.tiers, newTier] };
    });
  }

  removeTier(tierId: string) {
    this.state.update(data => ({
      ...data,
      tiers: data.tiers.filter(t => t.id !== tierId)
    }));
  }
}
