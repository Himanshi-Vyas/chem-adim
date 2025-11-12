import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PharmLeadsComponent } from './pharm-leads.component';

describe('PharmLeadsComponent', () => {
  let component: PharmLeadsComponent;
  let fixture: ComponentFixture<PharmLeadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PharmLeadsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PharmLeadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
