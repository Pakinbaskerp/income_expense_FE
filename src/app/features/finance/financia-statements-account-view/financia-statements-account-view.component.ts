import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import {
  TableColumn,
  TableViewComponent,
} from '../../../shared/components/table-view/table-view.component';
import {
  FinanceStateDisplayDetailDto,
  FinancialAccountOutputDto,
  FinancialStatementService,
  FinancialStatementUpsertDto,
  GuidIdNameDto,
} from '../../../core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-financia-statements-account-view',
  standalone: true,
  imports: [CommonModule, TableViewComponent],
  templateUrl: './financia-statements-account-view.component.html',
  styleUrls: ['./financia-statements-account-view.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanciaStatementsAccountViewComponent {
  columns: TableColumn[] = [
    { header: 'Item Name', field: 'accountName'  },
    { header: 'Account Type', field: 'accountType' },
    { header: 'From / To Account', field: 'bankAccountId' },
    { header: 'Amount', field: 'amount', type: 'number', align: 'right' },
  ];

  accountId = '';
  startDate = '';
  endDate = '';

  statementDetail: FinanceStateDisplayDetailDto | null = null;

  rows: FinancialAccountOutputDto[] = [];
  editRows: FinancialAccountOutputDto[] = [];

  // Raw dropdown lists from API
  accountTypeOptions: GuidIdNameDto[] = [];
  bankAccountOptions: GuidIdNameDto[] = [];

  // Dropdown string[] for TableViewComponent
  accountTypeOptionNames: string[] = [];
  bankAccountOptionNames: string[] = [];

  // Maps for conversion
  private accountTypeIdToName = new Map<string, string>();
  private accountTypeNameToId = new Map<string, string>();

  private bankIdToName = new Map<string, string>();
  private bankNameToId = new Map<string, string>();

  isEditMode = false;

  constructor(
    private router: ActivatedRoute,
    private financialStatementService: FinancialStatementService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.router.queryParams.subscribe((q) => {
      this.accountId = q['accountId'] ?? '';
      this.startDate = q['startDate'] ?? '';
      this.endDate = q['endDate'] ?? '';

      if (this.accountId && this.startDate && this.endDate) {
        this.fetchFinancialStatementAccounts();
      }
    });
  }

  enableEdit(): void {
    this.isEditMode = true;
    this.editRows = structuredClone(this.rows ?? []);
  }

  cancelEdit(): void {
    this.isEditMode = false;
    this.editRows = [];
  }

  save(): void {
    const changedRowsUi = this.getChangedRows(this.rows, this.editRows);

    if (changedRowsUi.length === 0) {
      console.log('No changes to save');
      this.isEditMode = false;
      return;
    }

    const changedRowsApi: FinancialAccountOutputDto[] = changedRowsUi.map((r) => ({
      ...r,
      accountType: r.accountType
        ? (this.accountTypeNameToId.get(r.accountType) ?? r.accountType)
        : r.accountType,
      bankAccountId: r.bankAccountId
        ? (this.bankNameToId.get(r.bankAccountId) ?? r.bankAccountId)
        : r.bankAccountId,
    }));

    const payload: FinancialStatementUpsertDto = {
      financialAccountOutputDtos: changedRowsApi,
      financeStatementId: this.accountId,
    };

    console.log('Sending payload (GUIDs):', payload);

    this.financialStatementService.apiV1FinanceStatementUpsertPut(payload).subscribe({
      next: () => {
        this.rows = structuredClone(this.editRows);
        this.isEditMode = false;
        this.cdr.markForCheck();
        this.fetchFinancialStatementAccounts();
      },
      error: (err) => {
        console.error('Upsert failed', err);
      },
    });
  }

  fetchFinancialStatementAccounts(): void {
    this.financialStatementService
      .apiV1FinanceStatementStatementIdGetGet(this.accountId)
      .subscribe({
        next: (res) => {
          this.statementDetail = res;

          this.accountTypeOptions = res.accountTypeDetail ?? [];
          this.bankAccountOptions = res.bankAccountNameDetail ?? [];

          this.accountTypeIdToName = new Map(
            (this.accountTypeOptions ?? [])
              .filter((x) => x.id && x.name)
              .map((x) => [x.id!, x.name!]),
          );

          this.accountTypeNameToId = new Map(
            (this.accountTypeOptions ?? [])
              .filter((x) => x.id && x.name)
              .map((x) => [x.name!, x.id!]),
          );

          this.bankIdToName = new Map(
            (this.bankAccountOptions ?? [])
              .filter((x) => x.id && x.name)
              .map((x) => [x.id!, x.name!]),
          );

          this.bankNameToId = new Map(
            (this.bankAccountOptions ?? [])
              .filter((x) => x.id && x.name)
              .map((x) => [x.name!, x.id!]),
          );

          this.accountTypeOptionNames = (this.accountTypeOptions ?? [])
            .map((x) => x.name ?? '')
            .filter((x) => x.length > 0);

          this.bankAccountOptionNames = (this.bankAccountOptions ?? [])
            .map((x) => x.name ?? '')
            .filter((x) => x.length > 0);

          const apiRows = res.financialAccountOutputDto ?? [];
          this.rows = apiRows.map((r) => ({
            ...r,
            accountType: r.accountType
              ? (this.accountTypeIdToName.get(r.accountType) ?? r.accountType)
              : undefined,
            bankAccountId: r.bankAccountId
              ? (this.bankIdToName.get(r.bankAccountId) ?? r.bankAccountId)
              : undefined,
          }));

          this.columns = [
            { header: 'Item Name', field: 'accountName' },
            {
              header: 'Account Type',
              field: 'accountType',
              type: 'select',
              options: this.accountTypeOptionNames,
            },
            {
              header: 'From / To Account',
              field: 'bankAccountId',
              type: 'select',
              options: this.bankAccountOptionNames,
            },
            { header: 'Amount', field: 'amount', type: 'number', align: 'right' },
          ];

          this.cdr.markForCheck();
        },
        error: (e) => console.error(e),
      });
  }

  addNewRow(): void {
    const newRow: FinancialAccountOutputDto = {
      id: undefined,
      accountName: '',
      amount: 0,
      accountType: undefined, // ✅ name will be selected
      bankAccountId: undefined, // ✅ name will be selected
      creditDate: new Date().toISOString(),
    };

    this.editRows = [...this.editRows, newRow];
    this.cdr.markForCheck();
  }

  getChangedRows(
    original: FinancialAccountOutputDto[],
    edited: FinancialAccountOutputDto[],
  ): FinancialAccountOutputDto[] {
    const originalMap = new Map<string, FinancialAccountOutputDto>(
      (original ?? []).filter((r) => !!r.id).map((r) => [r.id!, r]),
    );

    return (edited ?? []).filter((editedRow) => {
      if (!editedRow.id) return true;

      const originalRow = originalMap.get(editedRow.id);
      if (!originalRow) return true;

      return JSON.stringify(originalRow) !== JSON.stringify(editedRow);
    });
  }
  get totalIncome(): number {
  return (this.rows ?? [])
    .filter(r => r.accountType === 'Income')
    .reduce((sum, r) => sum + (r.amount ?? 0), 0);
}

get totalExpense(): number {
  return (this.rows ?? [])
    .filter(r => r.accountType && r.accountType !== 'Income')
    .reduce((sum, r) => sum + (r.amount ?? 0), 0);
}

get totalSavings(): number {
  return this.totalIncome - this.totalExpense;
}


deletingId: string | null = null;

onDeleteRow(row: FinancialAccountOutputDto): void {
  const accountId = String(row.id);
  if (!accountId) return;

  this.deletingId = accountId;

  this.financialStatementService
    .apiV1FinanceAccountDeleteDelete(accountId)
    .subscribe({
      next: () => {
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Delete failed', err);
        this.deletingId = null;
        this.cdr.markForCheck();
      },
    });
}

}
