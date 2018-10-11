import { TestBed, async, inject } from '@angular/core/testing';
import { ConversionReportComponent, DateRangePickerService, MomentService,
    LocalizationService, FileService, CheckboxService, CheckboxFilterPipe,
    ItemValuesPipe, MerchantAccountService, PublisherAccountService,
    MerchantCampaignService, PublisherSiteService, ReportService} from '../../../../app';

export class MockDateRangePickerService {
    
}

export class MockMomentService {
    getDateDaysBefore( numberOfDaysBefore: number ): string {
        return '';
    }
    getDateToday(): string {
        return '';
    }
}

export class MockLocalizationService {
    
}

export class MockFileService {
    
}

export class MockCheckboxService {
    
}

export class MockCheckboxFilterPipe {
    
}

export class MockItemValuesPipe {
    
}

export class MockMerchantAccountService {
    
}

export class MockPublisherAccountService {
    
}

export class MockMerchantCampaignService {
    
}

export class MockPublisherSiteService {
    
}

export class MockReportService {
    
}

describe('ConversionReportComponent Test', () => {
  let underTest: ConversionReportComponent;
  let mockDateRangePickerService = new MockDateRangePickerService();
  let mockMomentService = new MockMomentService();
  let mockLocalizationService = new MockLocalizationService();
  let mockFileService = new MockFileService();
  let mockCheckboxService = new MockCheckboxService();
  let mockCheckboxFilterPipe = new MockCheckboxFilterPipe();
  let mockItemValuesPipe = new MockItemValuesPipe();
  let mockMerchantAccountService = new MockMerchantAccountService();
  let mockPublisherAccountService = new MockPublisherAccountService();
  let mockMerchantCampaignService = new MockMerchantCampaignService();
  let mockPublisherSiteService = new MockPublisherSiteService();
  let mockReportService = new MockReportService();

  beforeEach(() => {
    TestBed.configureTestingModule({
        providers: [ConversionReportComponent,
            { provide: DateRangePickerService, useValue: mockDateRangePickerService },
            { provide: MomentService, useValue: mockMomentService },
            { provide: LocalizationService, useValue: mockLocalizationService },
            { provide: FileService, useValue: mockFileService },
            { provide: CheckboxService, useValue: mockCheckboxService },
            { provide: CheckboxFilterPipe, useValue: mockCheckboxFilterPipe },
            { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
            { provide: MerchantAccountService, useValue: mockMerchantAccountService },
            { provide: PublisherAccountService, useValue: mockPublisherAccountService },
            { provide: MerchantCampaignService, useValue: mockMerchantCampaignService },
            { provide: PublisherSiteService, useValue: mockPublisherSiteService },
            { provide: ReportService, useValue: mockReportService },
            ]
    });
  });

  beforeEach(inject([ConversionReportComponent], (
          conversionReportComponent: ConversionReportComponent) => {
      underTest = conversionReportComponent;
  }));

  it('Method initConditions SHOULD set value to from date and to date WHEN called', () => {
      // given
      let fromDate = '2018-05-03';
      let toDate = '2018-10-17';
      spyOn(mockMomentService, 'getDateDaysBefore').and.returnValue(fromDate);
      spyOn(mockMomentService, 'getDateToday').and.returnValue(toDate);

      // when
      underTest.initConditions();

      // then
      expect(fromDate).toBe(underTest.conditions.fromDate);
      expect(toDate).toBe(underTest.conditions.toDate);
  });

  it('Method showReport SHOULD set report items WHEN called', () => {
      // given
      
      // when
      
      // then
  });
});
