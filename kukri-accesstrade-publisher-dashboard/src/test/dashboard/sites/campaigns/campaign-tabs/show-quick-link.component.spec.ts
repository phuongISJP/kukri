import { TestBed, inject } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { SiteService, CreativeService, CampaignTabService, QuickLink } from 'src/app';
import { ShowQuickLinkComponent } from 'src/app/dashboard/sites/campaigns/campaign-tabs/show-quick-link/show-quick-link.component';
import { LocalStorageService } from 'src/app/shared/services/common/local-storage.service';

class MockTranslateService {
  get: Observable<any> = null;
}

class MockLocalStorageService {
  getStringItem(key: string): string | null {
    return '';
  }
}

class MockSiteService {
  getCurrentSiteId(): number {
    return 0;
  }
}

class MockCreativeService {
  getQuickLink(siteId: number, campaignId: number): Observable<QuickLink> { return null };
};

class MockCampaignTabService {
  selectCampaign(): void { }
  closeTabs(): void { }
}

describe('ShowQuickLinkComponent', () => {
  let underTest: ShowQuickLinkComponent;
  const mockLocalStorageService = new MockLocalStorageService();
  const mockSiteService = new MockSiteService();
  const mockCreativeService = new MockCreativeService();
  const mockTranslateService = new MockTranslateService();
  const mockCampaignTabService = new MockCampaignTabService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LocalStorageService, useValue: mockLocalStorageService },
        { provide: SiteService, useValue: mockSiteService },
        { provide: CreativeService, useValue: mockCreativeService },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: CampaignTabService, useValue: mockCampaignTabService }
      ]
    });
  });

  beforeEach(inject([CreativeService, SiteService, LocalStorageService, TranslateService, CampaignTabService],
    (siteService: SiteService,
      localStorageService: LocalStorageService,
      creativeService: CreativeService,
      translateService: TranslateService,
      campaignTabService: CampaignTabService) => {
      underTest = new ShowQuickLinkComponent(
        creativeService,
        siteService,
        localStorageService,
        translateService,
        campaignTabService);
    }));

  it('Method customize SHOULD call closeTabs and selectCampaign WHEN call', () => {
    // given
    spyOn(mockCampaignTabService, 'closeTabs').and.callThrough();
    spyOn(mockCampaignTabService, 'selectCampaign').and.callThrough();
    underTest.quickLink = new QuickLink();

    // when
    underTest.customize();

    // then
    expect(mockCampaignTabService.closeTabs).toHaveBeenCalled();
    expect(mockCampaignTabService.selectCampaign).toHaveBeenCalled();
  });

});


