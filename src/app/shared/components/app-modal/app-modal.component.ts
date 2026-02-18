import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal', // ✅ FIXED
  standalone: true, // ✅ REQUIRED
  imports: [CommonModule], // ✅ REQUIRED
  templateUrl: './app-modal.component.html',
  styleUrl: './app-modal.component.css',
})
export class AppModalComponent {
  @Input() open = false; // ✅ MATCHES USAGE
  @Input() title = '';

  @Output() close = new EventEmitter<void>(); // ✅ MATCHES USAGE
  @Output() confirm = new EventEmitter<void>(); // optional

  onClose(): void {
    this.close.emit();
  }

  onConfirm(): void {
    this.confirm.emit();
  }
}
