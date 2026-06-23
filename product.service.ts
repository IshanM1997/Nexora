import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from './cart.service';

const PRODUCTS: Product[] = [
  { id:1, name:'Wireless Headphones', price:79.99, category:'Electronics', rating:4.7, image:'https://picsum.photos/seed/hdph/300/200', description:'Premium noise-cancelling wireless headphones with 30hr battery life.' },
  { id:2, name:'Mechanical Keyboard', price:129.99, category:'Electronics', rating:4.5, image:'https://picsum.photos/seed/kb/300/200', description:'Tactile clicky switches, RGB backlight, and USB-C.' },
  { id:3, name:'Standing Desk Mat', price:39.99, category:'Office', rating:4.3, image:'https://picsum.photos/seed/dsk/300/200', description:'Anti-fatigue mat with bevelled edges and durable foam.' },
  { id:4, name:'Webcam 4K', price:99.99, category:'Electronics', rating:4.6, image:'https://picsum.photos/seed/wcam/300/200', description:'4K UHD webcam with autofocus and built-in microphone.' },
  { id:5, name:'Desk Organiser', price:24.99, category:'Office', rating:4.2, image:'https://picsum.photos/seed/org/300/200', description:'Bamboo desk organiser with multiple compartments.' },
  { id:6, name:'Monitor Light Bar', price:44.99, category:'Electronics', rating:4.8, image:'https://picsum.photos/seed/mlt/300/200', description:'Asymmetric optical design with no glare on screen.' },
  { id:7, name:'Notebook A5', price:12.99, category:'Stationery', rating:4.1, image:'https://picsum.photos/seed/nb/300/200', description:'Dotted grid pages, 200 sheets, lay-flat binding.' },
  { id:8, name:'Cable Management Kit', price:19.99, category:'Office', rating:4.4, image:'https://picsum.photos/seed/cmk/300/200', description:'Adhesive clips, velcro ties and cable sleeves.' },
];

@Injectable({ providedIn: 'root' })
export class ProductService {
  getAll(): Observable<Product[]>                  { return of(PRODUCTS); }
  getById(id: number): Observable<Product | undefined> { return of(PRODUCTS.find(p => p.id === id)); }
  getCategories(): string[]                         { return [...new Set(PRODUCTS.map(p => p.category))]; }
}
