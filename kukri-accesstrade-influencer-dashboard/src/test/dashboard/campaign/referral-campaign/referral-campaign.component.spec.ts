import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferralCampaignComponent } from './referral-campaign.component';

describe('ReferralCampaignComponent', () => {
  let component: ReferralCampaignComponent;
  let fixture: ComponentFixture<ReferralCampaignComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReferralCampaignComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReferralCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
