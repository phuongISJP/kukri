import {inject, TestBed} from '@angular/core/testing';
import {Observable} from 'rxjs';
import {
    apiParamValueSeparator,
    BonusReport,
    BonusReportComponent,
    BonusReportConditions,
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService, ConversionReportConditions,
    CountryService,
    DateRangePickerService,
    EmailService,
    FileService,
    GoogleChartsService,
    Item,
    ItemValuesPipe,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService
} from '../../../../app';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatDialog} from '@angular/material';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder} from '@angular/forms';
import {Angular5Csv} from 'angular5-csv/dist/Angular5-csv';
import * as XLSX from 'xlsx';

class MockDateRangePickerService {
}

class MockMomentService {
    getMomentStartDateOfThisMonth(): string {
        return '';
    }

    getDateToday(): string {
        return '';
    }

    formatDate(momentDate: any) {
        return '';
    }
}

class MockLocalizationService {

}

class MockFileService {

}

class MockCheckboxService {

}

export class MockCheckboxFilterPipe {
    transform(checkboxes: Checkbox[]): Checkbox[] {
        return checkboxes;
    };
}

class MockItemValuesPipe {
    transform(items: Item[], separator: string): string {
        return items.map(function(item: Item) {
            return item.value.toString();
        }).join(separator);
    }
}

class MockMerchantAccountService {

}

class MockPublisherAccountService {

}

class MockCampaignService {

}

class MockSiteService {

}

class MockReportService {
    getBonusReport(conditions: BonusReportConditions):
        Observable<BonusReport> {
        return null;
    };
}

class MockGoogleChartsService {

}

class MockCategoryService {

}

class MockPublisherAgencyService {

}

class MockCountryService {

}

class MockEmailService {

}

class MockPermissionService {

}

const mockReportData = [
    {
        id: 1,
        campaignId: 100,
        siteId: 1001,
        confirmationTime: '2022-09-12 22:10:19',
        status: 'APPROVED',
        at_bonus: 100,
        publisher_bonus: 1000,
        merchant_agent_bonus: 0,
        publisher_agent_bonus: 0,
        at_bonus_in_usd: 1,
        publisher_bonus_in_usd: 14,
        merchant_agent_bonus_in_usd: 0,
        publisher_agent_bonus_in_usd: 0,
        bonus_setting_id: 1,
        created_on: '2022-02-12 00:10:22',
        created_by: 'Cuong Nguyen'
    },
    {
        id: 2,
        campaignId: 100,
        siteId: 1001,
        confirmationTime: '2022-09-12 22:10:19',
        status: 'PENDING',
        at_bonus: 100,
        publisher_bonus: 1000,
        merchant_agent_bonus: 0,
        publisher_agent_bonus: 0,
        at_bonus_in_usd: 1,
        publisher_bonus_in_usd: 14,
        merchant_agent_bonus_in_usd: 0,
        publisher_agent_bonus_in_usd: 0,
        bonus_setting_id: 3,
        created_on: '2022-02-12 00:10:22',
        created_by: 'Anthony'
    }
] as any;

describe('BonusReportComponent Test', () => {
    let underTest: BonusReportComponent;
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockMomentService = new MockMomentService();
    const mockLocalizationService = new MockLocalizationService();
    const mockFileService = new MockFileService();
    const mockCheckboxService = new MockCheckboxService();
    const mockCheckboxFilterPipe = new MockCheckboxFilterPipe();
    const mockItemValuesPipe = new MockItemValuesPipe();
    const mockMerchantAccountService = new MockMerchantAccountService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockReportService = new MockReportService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockCategoryService = new MockCategoryService();
    const mockPublisherAgencyService = new MockPublisherAgencyService();
    const mockCountryService = new MockCountryService();
    const mockEmailService = new MockEmailService();
    const mockPermissionService = new MockPermissionService();
    const mockSnackBar = jasmine.createSpyObj('MatSnackBar', ['open']);
    const mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    const mockFormbuilder = jasmine.createSpyObj('FormBuilder', ['group']);
    const mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    const mockActivatedRoute = jasmine.createSpyObj('ActivatedRoute', ['snapshot']);

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: DateRangePickerService, useValue: mockDateRangePickerService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: FileService, useValue: mockFileService},
                {provide: CheckboxService, useValue: mockCheckboxService},
                {provide: CheckboxFilterPipe, useValue: mockCheckboxFilterPipe},
                {provide: ItemValuesPipe, useValue: mockItemValuesPipe},
                {provide: MerchantAccountService, useValue: mockMerchantAccountService},
                {provide: PublisherAccountService, useValue: mockPublisherAccountService},
                {provide: CampaignService, useValue: mockCampaignService},
                {provide: SiteService, useValue: mockSiteService},
                {provide: ReportService, useValue: mockReportService},
                {provide: GoogleChartsService, useValue: mockGoogleChartsService},
                {provide: CategoryService, useValue: mockCategoryService},
                {provide: PublisherAgencyService, useValue: mockPublisherAgencyService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: EmailService, useValue: mockEmailService},
                {provide: PermissionService, useValue: mockPermissionService},
                {provide: MatSnackBar, useValue: mockSnackBar},
                {provide: MatDialog, useValue: mockDialog},
                {provide: FormBuilder, useValue: mockFormbuilder},
                {provide: Router, useValue: mockRouter},
                {provide: ActivatedRoute, useValue: mockActivatedRoute},
            ]
        });
    });

    beforeEach(inject([DateRangePickerService, MomentService, LocalizationService,
            FileService, CheckboxService, CheckboxFilterPipe, ItemValuesPipe,
            MerchantAccountService, PublisherAccountService,
            CampaignService, SiteService, ReportService, GoogleChartsService,
            CategoryService, PublisherAgencyService, CountryService, EmailService, PermissionService, MatSnackBar, MatDialog, FormBuilder],
        (dateRangePickerService: DateRangePickerService,
         momentService: MomentService,
         localizationService: LocalizationService, fileService: FileService,
         checkboxService: CheckboxService, checkboxFilterPipe: CheckboxFilterPipe,
         itemValuesPipe: ItemValuesPipe,
         merchantAccountService: MerchantAccountService,
         publisherAccountService: PublisherAccountService, campaignService: CampaignService,
         siteService: SiteService, reportService: ReportService,
         googleChartsService: GoogleChartsService,
         categoryService: CategoryService,
         publisherAgencyService: PublisherAgencyService,
         countryService: CountryService, emailService: EmailService,
         permissionService: PermissionService, snackBar: MatSnackBar,
         dialog: MatDialog, formBuilder: FormBuilder) => {
            underTest = new BonusReportComponent(dateRangePickerService, momentService, localizationService,
                fileService, checkboxService, checkboxFilterPipe, itemValuesPipe, merchantAccountService,
                publisherAccountService, campaignService, siteService, reportService, googleChartsService,
                categoryService, publisherAgencyService, countryService, emailService,
                permissionService, snackBar, dialog, formBuilder);
        }));

    it('Method exists SHOULD return true WHEN item was selected taxes', () => {
        // given
        spyOn(underTest, 'exists').and.returnValue(true);
        underTest.selectedReportItems = mockReportData[0];

        // when
        const actual = underTest.exists(mockReportData[0]);

        // then
        expect(actual).toBe(true);
    });


    it('Method initConditions SHOULD set value to from date and to date WHEN called', () => {
        // given
        const startDateOfThisMonth = '1538319600000';
        const fromDate = '2018-10-01';
        const toDate = '2018-10-17';
        spyOn(mockMomentService, 'getMomentStartDateOfThisMonth').and.returnValue(startDateOfThisMonth);
        spyOn(mockMomentService, 'formatDate').and.returnValue(fromDate);
        spyOn(mockMomentService, 'getDateToday').and.returnValue(toDate);

        // when
        underTest.initConditions();

        // then
        expect(fromDate).toBe(underTest.conditions.fromDate);
        expect(toDate).toBe(underTest.conditions.toDate);

        expect(mockMomentService.getMomentStartDateOfThisMonth).toHaveBeenCalled();
        expect(mockMomentService.formatDate).toHaveBeenCalledWith(startDateOfThisMonth);
        expect(mockMomentService.getDateToday).toHaveBeenCalled();
    });

    it('Method downloadReport SHOULD call showDownloadConfirmationPopup WHEN it called', () => {
        // give
        spyOn(underTest, 'showDownloadConfirmationPopup').and.stub();
        spyOn(underTest, 'prepareReportConditions').and.stub();

        // when
        underTest.downloadBonusReport();

        // then
        expect(underTest.prepareReportConditions).toHaveBeenCalled();
        expect(underTest.showDownloadConfirmationPopup).toHaveBeenCalledWith(underTest.getConditions());
    });

});
