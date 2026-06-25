import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-urun-detay',
  standalone: false,
  templateUrl: './urun-detay.component.html',
  styleUrl: './urun-detay.component.scss',
})
export class UrunDetayComponent {
@Input() items:any;
}
