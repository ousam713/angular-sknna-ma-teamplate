import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// src/app/models/property.model.ts
export interface Property {
  id: number;
  title: string;
  city: string;
  price: number;
  type: 'Apartment' | 'Studio' | 'Room';
  image: string;
  tags: string[];
}

@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ]
})
export class PropertyTsModule { }
