import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalNewComponent } from './technical-new.component';

describe('TechnicalNewComponent', () => {
  let component: TechnicalNewComponent;
  let fixture: ComponentFixture<TechnicalNewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnicalNewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechnicalNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
