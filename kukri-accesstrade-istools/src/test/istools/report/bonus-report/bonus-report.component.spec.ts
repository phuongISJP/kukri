import { inject, TestBed } from "@angular/core/testing";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material";
import { ActivatedRoute, Router } from "@angular/router";
import { of } from "rxjs";
import {
    BonusReportComponent,
    BonusReportConditions,
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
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
    periodBase,
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SharedFunctions,
    SiteService
} from "../../../../app";
import any = jasmine.any;

class MockDateRangePickerService {
}

class MockMomentService {
    getMomentStartDateOfThisMonth(): string {
        return "";
    }

    getDateToday(): string {
        return "";
    }

    formatDate( momentDate: any ) {
        return "";
    }
}

class MockLocalizationService {

}

class MockFileService {

}

class MockCheckboxService {

}

export class MockCheckboxFilterPipe {
    transform( checkboxes: Checkbox[] ): Checkbox[] {
        return checkboxes;
    };
}

class MockItemValuesPipe {
    transform( items: Item[], separator: string ): string {
        return items.map( function( item: Item ) {
            return item.value.toString();
        } ).join( separator );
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

class MockSharedFunctions {
    transformTextToTitleCase( text: string ): string {
        return null;
    }
}

class MockFormBuilder {
    group( conditions: any ) {
        return {
            value: conditions,
            valid: true
        }
    }
}

describe( "BonusReportComponent Test", () => {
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
    const mockDialog = jasmine.createSpyObj( "MatDialog", ["open"] );
    const mockFormBuilder = new MockFormBuilder();
    const mockRouter = jasmine.createSpyObj( "Router", ["navigate"] );
    const mockActivatedRoute = jasmine.createSpyObj( "ActivatedRoute", ["snapshot"] );
    const mockSharedFunctions = new MockSharedFunctions();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: FileService, useValue: mockFileService },
                { provide: CheckboxService, useValue: mockCheckboxService },
                { provide: CheckboxFilterPipe, useValue: mockCheckboxFilterPipe },
                { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
                { provide: MerchantAccountService, useValue: mockMerchantAccountService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: PublisherAgencyService, useValue: mockPublisherAgencyService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailService, useValue: mockEmailService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: FormBuilder, useValue: mockFormBuilder },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SharedFunctions, useValue: mockSharedFunctions }
            ]
        } );
    } );

    beforeEach( inject( [DateRangePickerService, MomentService, LocalizationService,
            FileService, CheckboxService, CheckboxFilterPipe, ItemValuesPipe,
            MerchantAccountService, PublisherAccountService,
            CampaignService, SiteService, ReportService, GoogleChartsService,
            CategoryService, PublisherAgencyService, CountryService, EmailService, PermissionService, MatDialog, FormBuilder, SharedFunctions],
        ( dateRangePickerService: DateRangePickerService,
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
            permissionService: PermissionService,
            dialog: MatDialog, formBuilder: FormBuilder, fn: SharedFunctions ) => {
            underTest = new BonusReportComponent( dateRangePickerService, momentService, localizationService,
                fileService, checkboxService, checkboxFilterPipe, itemValuesPipe, merchantAccountService,
                publisherAccountService, campaignService, siteService, reportService, googleChartsService,
                categoryService, publisherAgencyService, countryService, emailService,
                permissionService, dialog, formBuilder, fn );
            const conditions = new BonusReportConditions('2018-01-01', '2018-01-31')
            underTest.getConditions = () => conditions;

        } ) );

    it("Method ngOnInit SHOULD call correct methods WHEN compontent is initialized", () => {
        // given
        const fromDate = underTest.getConditions().fromDate;
        const toDate = underTest.getConditions().toDate;
        spyOn(underTest, "initConditions").and.stub();
        spyOn(underTest, "getActiveCountriesAndSetDefaultSelectedCountryCode").and.stub();
        spyOn(underTest, "initDateRangePicker").and.returnValues(of(fromDate, toDate, 180));

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.getConditions().fromDate).toEqual("2018-01-01");
        expect(underTest.getConditions().toDate).toEqual("2018-01-31");
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.getActiveCountriesAndSetDefaultSelectedCountryCode).toHaveBeenCalled();
        expect(underTest.initDateRangePicker).toHaveBeenCalledWith(fromDate, toDate, 180);
    });

    it( "Method initConditions SHOULD set value to from date and to date WHEN called", () => {
        // given
        const startDateOfThisMonth = "1538319600000";
        const fromDate = "2018-10-01";
        const toDate = "2018-10-17";
        spyOn( mockMomentService, "getMomentStartDateOfThisMonth" ).and.returnValue( startDateOfThisMonth );
        spyOn( mockMomentService, "formatDate" ).and.returnValue( fromDate );
        spyOn( mockMomentService, "getDateToday" ).and.returnValue( toDate );

        // when
        underTest.initConditions();

        // then
        expect( fromDate ).toBe( underTest.conditions.fromDate );
        expect( toDate ).toBe( underTest.conditions.toDate );

        expect( mockMomentService.getMomentStartDateOfThisMonth ).toHaveBeenCalled();
        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( startDateOfThisMonth );
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
    } );

    it( "Method downloadBonusReport SHOULD call showDownloadConfirmationPopup WHEN it called", () => {
        // give
        spyOn( underTest, "showDownloadConfirmationPopup" ).and.stub();
        spyOn( underTest, "prepareReportConditions" ).and.stub();

        // when
        underTest.downloadBonusReport();

        // then
        expect( underTest.prepareReportConditions ).toHaveBeenCalled();
        expect( underTest.showDownloadConfirmationPopup ).toHaveBeenCalledWith( underTest.getConditions() );
    } );

    it( "Method initConditions SHOULD set value to from date and to date WHEN called", () => {
        // given
        const startDateOfThisMonth = "1538319600000";
        const fromDate = "2018-10-01";
        const toDate = "2018-10-17";
        spyOn( mockMomentService, "getMomentStartDateOfThisMonth" ).and.returnValue( startDateOfThisMonth );
        spyOn( mockMomentService, "formatDate" ).and.returnValue( fromDate );
        spyOn( mockMomentService, "getDateToday" ).and.returnValue( toDate );

        // when
        underTest.initConditions();

        // then
        expect( fromDate ).toBe( underTest.conditions.fromDate );
        expect( toDate ).toBe( underTest.conditions.toDate );

        expect( mockMomentService.getMomentStartDateOfThisMonth ).toHaveBeenCalled();
        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( startDateOfThisMonth );
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
    } );

    it( "Method prepareReportConditions SHOULD call setSelectedItem correctly WHEN it called", () => {
        // given
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        setSelectedItems();

        // when
        underTest.prepareReportConditions();

        // then
        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
    } );

    it("Method handleSearch SHOULD call correct methods WHEN search button is clicked and bonus type is all and searchBonusConfig is valid", () => {
        // given
        const conditions = new BonusReportConditions('2018-01-01', '2018-01-31');
        console.log(underTest.conditions);
        underTest.selectedStatuses = [
            new Checkbox( "APPROVED", true ),
            new Checkbox( "PENDING", true ),
            new Checkbox( "REJECTED", false )
        ];
        const fb = new FormBuilder();
        underTest.searchBonusConfig = fb.group({
            bonusType: ['ALL'],
            bonusStatus: ['APPROVED,PENDING'],
            fromDate: ['2018-01-01'],
            toDate: ['2018-01-31']
        });
        underTest.conversionBonusConditions = new BonusReportConditions('2018-01-01', '2018-01-31');
        underTest.conversionBonusConditions.selectedBonusType = 'CONVERSION'
        underTest.fixedBonusConditions = new BonusReportConditions('2018-01-01', '2018-01-31');
        underTest.fixedBonusConditions.selectedBonusType = 'FIXED'
        underTest.isAllBonusType = true;
        underTest.isFixedBonus = false;
        underTest.isConversionBonus = false;
        underTest.selectedStatusLabels = ['APPROVED', 'PENDING']
        underTest.bonusProps.selectedStatusLabels = underTest.selectedStatusLabels;

        spyOn(underTest, "prepareReportConditions").and.stub();
        spyOn(underTest, 'setConditionsForBonusType').and.returnValue(of(conditions));
        spyOn(underTest, 'getConversionBonusReport').and.returnValue(of(underTest.conversionBonusConditions))
        spyOn(underTest, 'getFixedBonusReport').and.returnValue(of(underTest.fixedBonusConditions))
        spyOn(underTest, 'showFilterStatuses').and.stub();

    });

    function createBonusReportConditions( confirmationDate: string ): BonusReportConditions {
        const conditions = new BonusReportConditions( '2018-01-01', '2018-01-31' );
        conditions.selectedPeriodBase = confirmationDate;
        underTest.conditions = conditions;
        return conditions;
    }

    function setSelectedItems(): void {
        const formBuilder = new FormBuilder();
        underTest.searchBonusConfig = formBuilder.group( {
            period: new FormControl(),
            periodBase: new FormControl( periodBase.confirmationDate ),
            bonusType: new FormControl(  ),
            bonusSettingIds: new FormControl(),
            campaignName: new FormControl(),
            campaignId: new FormControl(null),
            siteName: new FormControl(),
            siteIds: new FormControl(),
            selectedStatuses: new FormControl(  [new Checkbox( 'APPROVED', true )] )
        } );
        const conditions = createBonusReportConditions( periodBase.confirmationDate );
        underTest.conditions = conditions;
        underTest.conditions.countryCode = "VN";
        underTest.selectedCountryCode = "VN";
        underTest.searchBonusConfig.value.periodBase = periodBase.confirmationDate;
        const selectedBonusType = undefined;
        underTest.searchBonusConfig.value.bonusType = selectedBonusType;
        const selectedSites = [new Item( '', '' )];
        underTest.selectedSiteNames = selectedSites;
        const siteIds = '';
        underTest.searchBonusConfig.value.siteIds = siteIds;
        const campaignIds = null;
        underTest.searchBonusConfig.value.campaignIds = campaignIds;
        const bonusSettingIds = '';
        underTest.searchBonusConfig.value.bonusSettingIds = bonusSettingIds;
        const selectedCampaignNames = [new Item( '', '' )];
        underTest.selectedCampaignNames = selectedCampaignNames;
        const selectedSitesNames = [new Item( '', '' )];
        underTest.selectedSiteNames = selectedSitesNames;
        const selectedStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true )];
        underTest.selectedStatuses = selectedStatuses;
    }

    function verifyMockItemValuesPipeTransform(): void {
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteNames, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedCampaignNames, '|' );
    }

    function verifyMockCheckboxFilterPipeTransform(): void {
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.selectedStatuses );
    }

    function assertSelectedSearchConditions () : void {
        expect( underTest.conditions.countryCode ).toEqual( 'VN' );
        expect(underTest.conditions.selectedCountryCode).toEqual('VN');
        expect( underTest.conditions.bonusTypes ).toEqual( undefined );
        expect( underTest.conditions.selectedStatuses ).toEqual( underTest.selectedStatuses );
        expect( underTest.conditions.selectedPeriodBase ).toEqual( periodBase.confirmationDate );
        expect( underTest.conditions.siteIds ).toEqual( '' );
        expect( underTest.conditions.campaignIds ).toEqual( null );
        expect( underTest.conditions.bonusSettingIds ).toEqual( '' );
    }
} );