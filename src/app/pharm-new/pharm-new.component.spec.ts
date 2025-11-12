import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PharmNewComponent } from './pharm-new.component';

describe('PharmNewComponent', () => {
  let component: PharmNewComponent;
  let fixture: ComponentFixture<PharmNewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PharmNewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PharmNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
