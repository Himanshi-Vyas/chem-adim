import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadcategoryComponent } from './leadcategory.component';

describe('LeadcategoryComponent', () => {
  let component: LeadcategoryComponent;
  let fixture: ComponentFixture<LeadcategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadcategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeadcategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
