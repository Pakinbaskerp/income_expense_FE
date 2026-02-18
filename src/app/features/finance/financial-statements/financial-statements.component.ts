import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  FinanceAccountResponseDto,
  FinancialStatementService,
  GuidIdNameDto,
  TaxYearService,
} from '../../../core';
import { Router } from '@angular/router';
import { AppModalComponent } from '../../../shared/components/app-modal/app-modal.component';

@Component({
  selector: 'app-financial-statements',
  standalone: true,
  imports: [CommonModule, FormsModule, AppModalComponent],
  templateUrl: './financial-statements.component.html',
  styleUrl: './financial-statements.component.css',
})
export class FinancialStatementsComponent {
  constructor(
    private router: Router,
    private taxYearService: TaxYearService,
    private financeStatementService: FinancialStatementService,
  ) {}

  selectedYear?: GuidIdNameDto;
  yearList: GuidIdNameDto[] = [];

  financialStatementAccounts: FinanceAccountResponseDto[] = [];

  isAddModalOpen = false;

  newFinancialStatementAccounts: Partial<FinanceAccountResponseDto> = {
    accountName: '',
    startDate: undefined,
    endDate: undefined,
  };

  userId: string = 'E256BD22-5BA5-4C56-B9BF-BCE906209949';

  ngOnInit(): void {
    this.fetchYearList();
  }

  fetchYearList() {
    this.taxYearService.apiV1TaxYearListGet().subscribe({
      next: (res) => {
        this.yearList = res;
        if (this.yearList.length > 0) {
          this.selectedYear = this.yearList[0];
          this.onYearSelected();
        }
      },
    });
  }

  onYearSelected(): void {
    if (!this.selectedYear) return;
    this.fetchAccountStatementList(this.selectedYear);
  }

  fetchAccountStatementList(taxYear: GuidIdNameDto) {
    if (!this.selectedYear) return;

    this.financeStatementService
      .apiV1FinanceStatementListGet(this.selectedYear.id, this.userId)
      .subscribe({
        next: (res) => {
          this.financialStatementAccounts = res;
        },
      });
  }

  openAddModal() {
    this.newFinancialStatementAccounts = {
      accountName: '',
      startDate: undefined,
      endDate: undefined,
    };

    this.isAddModalOpen = true;
  }

  openAccount(p: any): void {
    this.router.navigate(['/financial/statement'], {
      queryParams: {
        accountId: p.accountId,
        startDate: p.startDate,
        endDate: p.endDate,
      },
    });
  }

  closeAddModal() {
    this.isAddModalOpen = false;
  }

  savePeriod() {
    if (
      !this.newFinancialStatementAccounts.accountName ||
      !this.newFinancialStatementAccounts.startDate ||
      !this.newFinancialStatementAccounts.endDate
    ) {
      return;
    }

    this.financeStatementService
      .apiV1FinanceStatementCreatePost(
        this.selectedYear?.id,
        this.userId,
        this.newFinancialStatementAccounts,
      )
      .subscribe({
        next: (res) => {
          this.fetchAccountStatementList(this.selectedYear!);
        },
      });

    this.closeAddModal();
  }

  // swipe state
private swipeStartX = 0;
private swipeActiveId: string | null = null;
private swipeMoved = false;

openSwipeId: string | null = null; // which card is currently open

isSwipeOpen(id: any): boolean {
  return this.openSwipeId === String(id);
}

onPointerDown(ev: PointerEvent, id: any): void {
  // only care on touch devices
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  this.swipeStartX = ev.clientX;
  this.swipeActiveId = String(id);
  this.swipeMoved = false;
}

onPointerMove(ev: PointerEvent, id: any): void {
  if (!this.swipeActiveId) return;
  if (this.swipeActiveId !== String(id)) return;

  const dx = ev.clientX - this.swipeStartX;
  if (Math.abs(dx) > 8) this.swipeMoved = true; // user is swiping
}

onPointerUp(ev: PointerEvent, id: any): void {
  if (!this.swipeActiveId) return;
  if (this.swipeActiveId !== String(id)) return;

  const dx = ev.clientX - this.swipeStartX;

  // swipe left to open (threshold)
  if (dx < -50) {
    this.openSwipeId = String(id);
  }
  // swipe right to close
  else if (dx > 30) {
    this.openSwipeId = null;
  }

  this.swipeActiveId = null;
}

deletePeriod(p: any, ev: Event): void {
  ev.stopPropagation(); // ✅ don't open the card
  this.openSwipeId = null; // close swipe UI

  // call your delete API
  const accountId = String(p.accountId ?? p.id);
  if (!accountId) return;

  const ok = confirm(`Delete "${p.accountName}"?`);
  if (!ok) return;

  // TODO: replace with your actual delete service method
  // Example:
  // this.financialStatementService.apiV1FinanceStatementDeleteDelete(accountId, 'response')
  //   .subscribe({ next: () => this.onYearSelected(), error: console.error });

  this.financeStatementService
    .apiV1FinanceStatementDeleteDelete(accountId, 'response')
    .subscribe({
      next: () => {
        this.onYearSelected(); // refresh list
        // this.cdr.markForCheck();
      },
      error: (err) => console.error('Delete failed', err),
    });
}

}
