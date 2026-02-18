import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnderDevelopemtComponent } from './under-developemt.component';

describe('UnderDevelopemtComponent', () => {
  let component: UnderDevelopemtComponent;
  let fixture: ComponentFixture<UnderDevelopemtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnderDevelopemtComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnderDevelopemtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
