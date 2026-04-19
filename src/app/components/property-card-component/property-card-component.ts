import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Property } from '../../models/property.ts/property.ts-module';

@Component({
  selector: 'app-property-card-component',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './property-card-component.html',
  styleUrl: './property-card-component.css',
})
export class PropertyCardComponent {
  @Input() property!: Property;
}
