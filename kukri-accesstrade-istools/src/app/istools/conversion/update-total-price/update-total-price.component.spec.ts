import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateTotalPriceComponent } from './update-total-price.component';

describe('UpdateTotalPriceComponent', () => {
  let component: UpdateTotalPriceComponent;
  let fixture: ComponentFixture<UpdateTotalPriceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UpdateTotalPriceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateTotalPriceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
