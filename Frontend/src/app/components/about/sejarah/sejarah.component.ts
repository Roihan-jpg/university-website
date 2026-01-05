import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sejarah',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sejarah.component.html',
  styleUrls: ['./sejarah.component.css']
})
export class SejarahComponent {
  // ✅ Tidak perlu ngOnInit() karena scroll dihandle oleh Router
}
