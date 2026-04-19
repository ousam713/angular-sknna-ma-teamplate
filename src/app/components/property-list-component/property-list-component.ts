import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyCardComponent } from '../property-card-component/property-card-component';
import { Property } from '../../models/property.ts/property.ts-module';


@Component({
  selector: 'app-property-list-component',
  standalone:true,
  imports: [CommonModule, PropertyCardComponent],
  templateUrl: './property-list-component.html',
  styleUrl: './property-list-component.css',
})
export class PropertyListComponent {
  properties: Property[] = [
    {
      id: 1,
      title: 'Modern Apartment in Casablanca',
      city: 'Casablanca',
      price: 4500,
      type: 'Apartment',
      image: 'https://via.placeholder.com/400x250',
      tags: ['WiFi', 'Furnished']
    },
    {
      id: 2,
      title: 'Cozy Studio in Rabat',
      city: 'Rabat',
      price: 3000,
      type: 'Studio',
      image: 'https://via.placeholder.com/400x250',
      tags: ['Balcony']
    },
    {
      id: 3,
      title: 'Shared Room in Marrakech',
      city: 'Marrakech',
      price: 1500,
      type: 'Room',
      image: 'https://via.placeholder.com/400x250',
      tags: ['Cheap', 'Center']
    }
  ];
}
