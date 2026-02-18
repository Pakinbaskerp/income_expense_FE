import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface TableColumn {
  header: string;
  field: string;
  type?: 'text' | 'number' | 'select';
  options?: string[];
  align?: 'left' | 'right' | 'center';
}

@Component({
  selector: 'app-table-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table-view.component.html',
  styleUrls: ['./table-view.component.css'],
})
export class TableViewComponent {
  @Input() columns: TableColumn[] = [];

  @Input() rows: any[] = [];
  @Input() rowCount = 8;

  @Input() mode: 'view' | 'edit' = 'view';

  @Input() showAddRow = false;
  @Output() addRow = new EventEmitter<void>();

  @Output() rowsChange = new EventEmitter<any[]>();

  // ✅ NEW: delete support
  @Input() showDelete = true;

  // ✅ Parent will set this id when API call is running
  @Input() deletingId: string | null = null;

  @Output() deleteRow = new EventEmitter<any>();

  get displayRows(): any[] {
    return this.rows ?? [];
  }

  onCellChange(): void {
    this.rowsChange.emit(this.displayRows);
  }

  trackByIndex(i: number): number {
    return i;
  }

  requestDelete(row: any): void {
    this.deleteRow.emit(row);
  }

  isDeleting(row: any): boolean {
    if (this.deletingId == null) return false;
    return String(row?.id) === String(this.deletingId);
  }
}
