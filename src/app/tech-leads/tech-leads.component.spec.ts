import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechLeadsComponent } from './tech-leads.component';

describe('TechLeadsComponent', () => {
  let component: TechLeadsComponent;
  let fixture: ComponentFixture<TechLeadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechLeadsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechLeadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
