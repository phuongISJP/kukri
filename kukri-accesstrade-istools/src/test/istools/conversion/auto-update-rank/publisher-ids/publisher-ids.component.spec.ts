import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Params, Router } from '@angular/router';
import {
    AutoUpdateConversionRankSettingDetails,
    AutoUpdateRankService,
    CampaignService,
    ConversionRank,
    CountryService,
    DateRangePickerService,
    Item,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    RankSetting,
    StaffAccountService
} from '../../../../../app';
import {
    PublisherIdsComponent
} from '../../../../../app/istools/conversion/auto-update-rank/publisher-ids/publisher-ids.component';
import { UntypedFormBuilder } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { Observable, of } from 'rxjs';

class MockCampaignService {
    getCampaigns( keyword: string, countryCode: string ): Item[] {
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
    getEndDateOfMonthByGivenDate( targetMonth: string ): string {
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
    localize() {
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
            valueChanges: of( {} ),
            patchValue: () => {
            },
        };
    }

    control() {
        return {
            valueChanges: of( {} ),
            patchValue: () => {
            },
        };
    }

    get() {

    }
}

class MockAutoUpdateRankService {
    getConversionRankSettingDetails( id: string ): Observable<AutoUpdateConversionRankSettingDetails> {
        return null;
    }

}

class MockRouter {
    navigate(): void {
    }

    url(): void {
    }
}

class MockActivatedRoute {
    params: Observable<Params> = null;
}

class MockCdr {
    detectChanges() {
    }
}

describe( 'PublisherIdsComponent Test', () => {
    let underTest: PublisherIdsComponent;
    const mockMomentService = new MockMomentService();
    let mockRouter = new MockRouter();
    let mockActivatedRoute: {} = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockPermissionService = new MockPermissionService();
    const mockAutoUpdateRankService = new MockAutoUpdateRankService();
    const mockLocalizationService = new MockLocalizationService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockFormBuilder = jasmine.createSpyObj( 'FormGroup', ['get', 'group'] );
    const mockCdr = new MockCdr();
    beforeEach( () => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
            url: jasmine.createSpy( 'url' )
        };
        mockActivatedRoute = {
            snapshot: {
                params: {
                    campaignId: 'Campaign Id'
                }
            }
        };
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: AutoUpdateRankService, useValue: mockAutoUpdateRankService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: UntypedFormBuilder, useValue: mockFormBuilder },
                { provide: ChangeDetectorRef, useValue: mockCdr },
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, CountryService, MonthlyClosureService, MomentService,
            PermissionService, StaffAccountService, DateRangePickerService, LocalizationService, AutoUpdateRankService, Router, ActivatedRoute, ChangeDetectorRef],
        ( campaignService: CampaignService,
          countryService: CountryService,
          monthlyClosureService: MonthlyClosureService,
          momentService: MomentService,
          permissionService: PermissionService,
          staffAccountService: StaffAccountService,
          dateRangePickerService: DateRangePickerService,
          localizationService: LocalizationService,
          autoUpdateRankService: AutoUpdateRankService,
          router: Router,
          activatedRoute: ActivatedRoute,
          cdr: ChangeDetectorRef ) => {
            underTest = new PublisherIdsComponent( campaignService,
                countryService,
                monthlyClosureService,
                momentService,
                permissionService,
                staffAccountService,
                dateRangePickerService,
                localizationService,
                autoUpdateRankService,
                router,
                activatedRoute, cdr );
        } ) );

    it( 'Method getRankSettingDetail SHOULD call api to get rank setting detail for conversion when not occurred error', () => {
        const fromDate = '2020-01-01';
        const toDate = '2020-01-31';
        const conversionRank = new ConversionRank();
        conversionRank.id = '64a122cc27e872108833fe93';
        const rankSettings: RankSetting[] = [new RankSetting( 3, 6, 9 )];
        const expected: AutoUpdateConversionRankSettingDetails =
            new AutoUpdateConversionRankSettingDetails( conversionRank.id, fromDate, toDate, 'Test', rankSettings );
        spyOn( mockAutoUpdateRankService, 'getConversionRankSettingDetails' ).and.returnValue( of( expected ) );
        spyOn( underTest, 'init' ).and.stub();
        // when
        underTest.getRankSettingDetail();

        // then
        expect( underTest.isLoading ).toEqual( false );
        expect( underTest.rankSettingDetail ).toEqual( { ...expected } );
    } );

    it( 'Method init SHOULD set correct values WHEN call target publisher ids', () => {
        // given
        underTest.currentPath = 'target-publisher-ids';
        const fromDate = '2020-01-01';
        const toDate = '2020-01-31';
        const conversionRank = new ConversionRank();
        conversionRank.id = '64a122cc27e872108833fe93';
        const rankSettings: RankSetting[] = [new RankSetting( 3, 6, 9 )];
        const expected: AutoUpdateConversionRankSettingDetails =
            new AutoUpdateConversionRankSettingDetails( conversionRank.id, fromDate, toDate, 'Test', rankSettings );
        expected.targetPublisherIds = [369, 33];
        underTest.rankSettingDetail = { ...expected };
        spyOn( underTest.cdr, 'detectChanges' ).and.stub();
        // when
        underTest.init();

        // then
        expect( underTest.itemIds ).toEqual( underTest.rankSettingDetail.targetPublisherIds );
        expect( underTest.totalItems ).toEqual( underTest.itemIds.length );
        expect( underTest.pageSize ).toEqual( 10 );
    } );

    it( 'Method init SHOULD set correct values WHEN call exclude pubisher IDs', () => {
        // given
        underTest.currentPath = 'exclude-publisher-ids';
        const fromDate = '2020-01-01';
        const toDate = '2020-01-31';
        const conversionRank = new ConversionRank();
        conversionRank.id = '64a122cc27e872108833fe93';
        const rankSettings: RankSetting[] = [new RankSetting( 3, 6, 9 )];
        const expected: AutoUpdateConversionRankSettingDetails =
            new AutoUpdateConversionRankSettingDetails( conversionRank.id, fromDate, toDate, 'Test', rankSettings );
        expected.excludePublisherIds = [369, 33];
        underTest.rankSettingDetail = { ...expected };
        spyOn( underTest.cdr, 'detectChanges' ).and.stub();

        // when
        underTest.init();

        // then
        expect( underTest.itemIds ).toEqual( underTest.rankSettingDetail.excludePublisherIds );
        expect( underTest.totalItems ).toEqual( underTest.itemIds.length );
        expect( underTest.pageSize ).toEqual( 10 );
    } );

    it( 'Method ngOnInit SHOULD set correct values WHEN called', () => {
        // given
        spyOn( underTest, 'getRankSettingDetail' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.pageSize ).toEqual( underTest.conditions.pageSize );
        expect( underTest.getRankSettingDetail ).toHaveBeenCalled();
    } );

    it( 'Method pageChange SHOULD set correct values WHEN called ', () => {
        // given
        underTest.itemIds = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
        underTest.currentPath = 'target-publisher-ids';
        underTest.fromItem = 5;
        underTest.toItem = 10;
        underTest.conditions.fromItem = 5;
        underTest.conditions.toItem = 10;
        underTest.totalItems = 15;
        underTest.pageSize = 5;
        underTest.currentPageData = [15, 16, 17, 18, 19];
        const expected = [20, 21, 22, 23, 24];
        spyOn( underTest, 'chunkData' ).and.returnValue( of( expected ) );

        // when
        underTest.pageChanged( 3 );

        // then
        expect( underTest.chunkData ).toHaveBeenCalledWith( underTest.currentPageData );
        expect( underTest.currentPageData ).toEqual( expected );
        expect( underTest.fromItem ).toEqual( 11 );
        expect( underTest.totalItems ).toEqual( 15 );
        expect( underTest.conditions.fromItem ).toEqual( 11 );
        expect( underTest.conditions.toItem ).toEqual( 15 );
    } );

} );
