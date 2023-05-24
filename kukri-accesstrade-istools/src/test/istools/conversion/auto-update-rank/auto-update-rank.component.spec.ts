import {
    AutoUpdateRankComponent,
    CampaignService,
    CountryService, DateRangePickerService,
    Item,
    LocalizationService, maxOneYearPeriod,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService
} from "../../../../app";
import {inject, TestBed} from "@angular/core/testing";
import {Observable, of} from "rxjs";
import {FormBuilder, FormControl} from "@angular/forms";
import {MatDialog} from "@angular/material/dialog";
import {ChangeDetectorRef} from "@angular/core";

class MockCampaignService {
    getCampaigns(keyword: string, countryCode: string): Item[] {
        return null;
    }
}

class MockCountryService {
    getActiveCountries() {
    }

    getStaffCountryCode() {
    }
}

class MockMomentService {
    getEndDateOfMonthByGivenDate(targetMonth: string): string {
        return '';
    }

    getDateToday(): string {
        return '';
    }
}

class MockMonthlyClosureService {
    getClosedMonths() {
    }
}

class MockPermissionService {
    hasPermission() {
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return of("");
    }

    localize( localizationString: string ): Observable<string> {
        return of( "" );
    }
}

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
}

class MockDateRangePickerService {
}

class MockFormBuilder {
    group() {
        return {
            valueChanges: of({}),
            patchValue: () => {
            },
        };
    }

    control() {
        return {
            valueChanges: of({}),
            patchValue: () => {
            },
        };
    }

    get () {

    }
}

describe('AutoUpdateRankComponent Test', () => {
    let underTest: AutoUpdateRankComponent;
    const mockCountryService = new MockCountryService();
    const mockCampaignService = new MockCampaignService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockPermissionService = new MockPermissionService();
    const mockMomentService = new MockMomentService();
    const mockLocalizationService = new MockLocalizationService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockFormBuilder = jasmine.createSpyObj('FormGroup', ['get', 'group'])


    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: CampaignService, useValue: mockCampaignService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: MonthlyClosureService, useValue: mockMonthlyClosureService},
                {provide: PermissionService, useValue: mockPermissionService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: StaffAccountService, useValue: mockStaffAccountService},
                {provide: DateRangePickerService, useValue: mockDateRangePickerService},
                {provide: FormBuilder, useValue: mockFormBuilder},
            ]
        });
    });

    beforeEach(inject([CampaignService, CountryService, MomentService,
            MonthlyClosureService, PermissionService, LocalizationService, StaffAccountService, DateRangePickerService],
        (
            campaignService: CampaignService,
            countryService: CountryService,
            momentService: MomentService,
            monthlyClosureService: MonthlyClosureService,
            permissionService: PermissionService,
            localizationService: LocalizationService,
            staffAccountService: StaffAccountService,
            dateRangePickerService: DateRangePickerService,
            formBuilder: FormBuilder,
            dialog: MatDialog,
            cdr: ChangeDetectorRef
        ) => {
            underTest = new AutoUpdateRankComponent(
                campaignService,
                countryService,
                momentService,
                monthlyClosureService,
                permissionService,
                localizationService,
                staffAccountService,
                dateRangePickerService,
                formBuilder,
                dialog,
                cdr,
            );

            underTest.searchForm = jasmine.createSpyObj('FormGroup', ['get', 'group']);
        }));

    it('Method ngOnInit SHOULD call method correct WHEN component initialize', () => {
        // given
        const fromDate = '2020-01-01';
        const toDate = '2020-01-31';
        const mockProcessedValue = [1,2,3];
        const mockControl = new FormControl()
        const subFormGroupMock = jasmine.createSpyObj('FormGroup', ['get']);
        underTest.maxLines = 5;
        underTest.conditions.fromDate = fromDate;
        underTest.conditions.toDate = toDate;
        underTest.searchForm = new FormBuilder().group({
            publisherId: subFormGroupMock,
            campaignId: subFormGroupMock,
        });
        underTest.publisherIds = mockProcessedValue;
        underTest.campaignIds = mockProcessedValue;
        spyOn(underTest.searchForm, 'get').and.returnValue(mockControl);
        spyOn(underTest, 'initForm').and.stub();
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(underTest, 'initDateRangePicker').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initForm).toHaveBeenCalled();
        expect(underTest.searchForm.get).toHaveBeenCalledWith('publisherId');
        expect(underTest.searchForm.get).toHaveBeenCalledWith('campaignId');
        expect(underTest.conditions.fromDate).toEqual(fromDate);
        expect(underTest.conditions.toDate).toEqual(toDate);
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.initDateRangePicker).toHaveBeenCalled();
        expect(underTest.publisherIds).toEqual(mockProcessedValue);
        expect(underTest.campaignIds).toEqual(mockProcessedValue);
    });


    it('Method processInputValue SHOULD return array of string WHEN input is not empty', () => {
        // given
        const input = '1\n2\n3';

        // when
        const result = underTest.processInputValue(input);

        // then
        expect(result).toEqual([1, 2, 3]);
    });

});