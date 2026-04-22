import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PricingTable } from './components/pricing-table/pricing-table';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PricingTable],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'Dynamic Pricing UI';
}
