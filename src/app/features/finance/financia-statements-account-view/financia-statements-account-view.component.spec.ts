import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinanciaStatementsAccountViewComponent } from './financia-statements-account-view.component';

describe('FinanciaStatementsAccountViewComponent', () => {
  let component: FinanciaStatementsAccountViewComponent;
  let fixture: ComponentFixture<FinanciaStatementsAccountViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinanciaStatementsAccountViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FinanciaStatementsAccountViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
