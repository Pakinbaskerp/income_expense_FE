import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { AccountDetailDto, AccountResponseDto, AccountService } from '../../../core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

import { AppModalComponent } from '../../../shared/components/app-modal/app-modal.component';

@Component({
  selector: 'app-account-detail',
  standalone: true,
  imports: [
    CommonModule,
    CurrencyPipe,
    FormsModule,
    MatSlideToggleModule,
    MatButtonModule,
    AppModalComponent,
  ],
  templateUrl: './account-detail.component.html',
  styleUrl: './account-detail.component.css',
})
export class AccountDetailComponent implements OnInit {
  accountDto: AccountResponseDto[] = [];

  userId = 'E256BD22-5BA5-4C56-B9BF-BCE906209949';

  // ✅ modal state
  isAddAccountOpen = false;
  isSaving = false;

  // ✅ form model
  newAccount = {
    accountName: '',
    balance: 0,
    isCountable: true, // map this to your API field
  };

  constructor(
    private router: Router,
    private accountService: AccountService,
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.accountService.apiV1AccountUserUserIdListGet(this.userId).subscribe({
      next: (res) => {
        this.accountDto = res ?? [];
      },
      error: (err) => {
        console.error('Failed to load users', err);
      },
    });
  }

  get total(): number {
    return this.accountDto
      .filter((a) => a.isCalculated)
      .reduce((sum, a) => sum + (a.balance ?? 0), 0);
  }

  onToggleInclude(acc: AccountResponseDto, checked: boolean): void {
    acc.isCalculated = !checked;

    // ✅ Optional: call API to persist toggle
    // If you have an endpoint like update/isCalculated, tell me and I’ll plug it in.
  }

  onDelete(acc: AccountResponseDto): void {
    this.accountService.apiV1AccountDeleteAccountDetailBankAccountDetailIdDelete(acc.accountId ?? '').subscribe({
      next: () => {
         this.loadUsers();
      },
      error: (err) => {
        console.error('Failed to delete account', err);
      },
    });
    // this.accountDto = this.accountDto.filter((a) => a !== acc);

  }

  goToEdit(): void {
    this.router.navigate(['/personal/edit']);
  }



  openAddAccountModal(): void {
    this.newAccount = {
      accountName: '',
      balance: 0,
      isCountable: true,
    };
    this.isAddAccountOpen = true;
  }

  closeAddAccountModal(): void {
    if (this.isSaving) return; // avoid closing while saving
    this.isAddAccountOpen = false;
  }

  saveAccountFromModal(): void {
    if (!this.newAccount.accountName?.trim()) return;

    this.isSaving = true;

    const dto: AccountDetailDto = {
      bankName: this.newAccount.accountName,
      balance: this.newAccount.balance,
      isCountable: this.newAccount.isCountable,
    } as AccountDetailDto;

    this.accountService.apiV1AccountUserUserIdCreateAccountDetailPost(this.userId, dto).subscribe({
      next: (created) => {
        // API may return AccountResponseDto or AccountDetailDto
        // We'll push minimal UI item safely:
        const added: AccountResponseDto = {
          accountName: this.newAccount.accountName,
          balance: this.newAccount.balance,
          isCalculated: true,
          ...(created as any),
        };

        this.accountDto = [...this.accountDto, added];
        this.isSaving = false;
        this.closeAddAccountModal();
      },
      error: (err) => {
        console.error('Failed to create account', err);
        this.isSaving = false;
      },
    });
  }
}
