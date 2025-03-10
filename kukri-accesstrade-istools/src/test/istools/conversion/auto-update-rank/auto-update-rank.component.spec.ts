import {
    AutoUpdateConversionCondition,
    AutoUpdateConversionRankSettingDetails,
    AutoUpdateRankComponent,
    autoUpdateRankPopup,
    AutoUpdateRankService,
    CampaignService,
    ConversionRank,
    ConversionRankHistories,
    CountryService,
    DateRangePickerService,
    Item,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    RankSetting,
    StaffAccountService
} from '../../../../app';
import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { UntypedFormBuilder, UntypedFormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { HttpErrorResponse } from '@angular/common/http';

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
    hasPermission( param: any ): Observable<any> {
        return of( true );
    }
}

class MockLocalizationService {
    localizeWithParameters( localizationString: string, parameters = {} ): Observable<string> {
        return of( '' );
    }

    localize( localizationString: string ): Observable<string> {
        return of( '' );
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
    getRankSettingsHistories( id: string ): Observable<ConversionRankHistories[]> {
        return null;
    }

    getRankSettings( conditions: AutoUpdateConversionCondition,
                     zoneId: string ): Observable<any> {
        return null;
    }

    getConversionRankSettingDetails( id: string ): Observable<any> {
        return null;
    }

    updateStatusConversionRankSettings( payload: any ): Observable<any> {
        return null;
    }

    calculateRankSetting(): Observable<any> {
        return null;
    }

}

class MockMatDialog {
    open() {
    }
}

describe( 'AutoUpdateRankComponent Test', () => {

    let underTest: AutoUpdateRankComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockPermissionService = new MockPermissionService();
    const mockAutoUpdateRankService = new MockAutoUpdateRankService();
    const mockLocalizationService = new MockLocalizationService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockFormBuilder = jasmine.createSpyObj( 'FormGroup', ['get', 'group'] );
    const mockMatDialog = new MockMatDialog();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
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
                { provide: MatDialog, useValue: mockMatDialog }
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, CountryService, MomentService, MonthlyClosureService,
            PermissionService, LocalizationService,
            StaffAccountService, DateRangePickerService,
            UntypedFormBuilder, AutoUpdateRankService, MatDialog],
        ( campaignService: CampaignService,
          countryService: CountryService,
          momentService: MomentService,
          monthlyClosureService: MonthlyClosureService,
          permissionService: PermissionService,
          localizationService: LocalizationService,
          staffAccountService: StaffAccountService,
          dateRangePickerService: DateRangePickerService,
          formBuilder: UntypedFormBuilder,
          autoUpdateRankService: AutoUpdateRankService,
          dialog: MatDialog ) => {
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
                autoUpdateRankService,
                dialog );
        } ) );

    it( 'Method ngOnInit SHOULD call method correct WHEN component initialize', () => {
        // given
        const fromDate = '2020-01-01';
        const toDate = '2020-01-31';
        const mockProcessedValue = [1, 2, 3];
        const mockControl = new UntypedFormControl();
        const subFormGroupMock = jasmine.createSpyObj( 'FormGroup', ['get'] );
        underTest.maxLines = 5;
        underTest.conditions.fromDate = fromDate;
        underTest.conditions.toDate = toDate;
        underTest.searchForm = new UntypedFormBuilder().group( {
            publisherId: subFormGroupMock,
            campaignId: subFormGroupMock,
        } );
        underTest.publisherIds = mockProcessedValue;
        underTest.campaignIds = mockProcessedValue;
        spyOn( underTest.searchForm, 'get' ).and.returnValue( mockControl );
        spyOn( underTest, 'initForm' ).and.stub();
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'initDateRangePicker' ).and.stub();
        spyOn( underTest, 'init' ).and.stub();
        spyOn( underTest, 'setPermissions' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initForm ).toHaveBeenCalled();
        expect( underTest.searchForm.get ).toHaveBeenCalledWith( 'publisherId' );
        expect( underTest.searchForm.get ).toHaveBeenCalledWith( 'campaignId' );
        expect( underTest.conditions.fromDate ).toEqual( fromDate );
        expect( underTest.conditions.toDate ).toEqual( toDate );
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.initDateRangePicker ).toHaveBeenCalled();
        expect( underTest.publisherIds ).toEqual( mockProcessedValue );
        expect( underTest.campaignIds ).toEqual( mockProcessedValue );
        expect( underTest.init ).toHaveBeenCalled();
        expect( underTest.setPermissions ).toHaveBeenCalled();
    } );

    it( 'Method getHasPermission SHOULD set errorMessage WHEN hasCalculatePermission and hasCreatePermission and hasCalculatePermission is false', () => {
        // given
        underTest.hasCalculatePermission = false;
        underTest.hasCreatePermission = false;
        underTest.hasViewPermission = false;

        // when
        underTest.getHasPermission();

        // then
        expect( underTest.errorMessage ).toEqual( 'You do not have permission to update the conversion.' );
        expect( underTest.hasPermission ).toBeFalsy();
    } );

    it( 'Method getHasPermission SHOULD set errorMessage WHEN hasCalculatePermission is true', () => {
        // given
        underTest.hasCalculatePermission = true;
        underTest.hasCreatePermission = true;
        underTest.hasViewPermission = false;

        // when
        underTest.getHasPermission();

        // then
        expect( underTest.errorMessage ).toBeUndefined();
        expect( underTest.hasPermission ).toBeTruthy();
    } );

    it( 'Method processInputValue SHOULD return array of string WHEN input is not empty', () => {
        // given
        const input = '1\n2\n3';

        // when
        const result = underTest.processInputValue( input );

        // then
        expect( result ).toEqual( [1, 2, 3] );
    } );

    it( 'Method history SHOULD set correct conversion rank setting data WHEN not occurred error', () => {
        // given
        const conversionRank = new ConversionRank();
        conversionRank.id = '64a122cc27e872108833fe93';
        const expected: ConversionRankHistories[] = [new ConversionRankHistories( 'CREATE',
            'obs-dev@interspace.ne.jp', 'details', '2023-07-02 14:10:04', )];
        spyOn( underTest, 'openRankHistory' ).and.stub();
        spyOn( mockAutoUpdateRankService, 'getRankSettingsHistories' ).and.returnValue( of( expected ) );

        // when
        underTest.showHistory( conversionRank );

        // then
        expect( underTest.isLoading ).toEqual( false );
        expect( underTest.openRankHistory ).toHaveBeenCalledWith( expected );
    } );

    it( 'Method handleSearch SHOULD set correct conversion rank setting data WHEN not occurred error', () => {
        // given
        const conversionRank: ConversionRank[] = [{
            id: '64a122cc27e872108833fe93',
            status: true,
            campaignIds: [30, 39],
            campaignNames: ['Super Sale 1577- Shop Online', 'iLightPlus - Affiliate campaign'],
            fromDate: '2023-06-30',
            toDate: '2023-07-01',
            resultIds: [33, 66, 99, 11],
            categoryId: 'laptop',
        }];
        const zoneId = 'Asia/Jakarta';
        spyOn( underTest, 'prepareConditions' ).and.stub();
        spyOn( mockAutoUpdateRankService, 'getRankSettings' ).and.returnValue( of( {
            content: conversionRank,
            totalCount: 3
        } ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );

        // when
        underTest.handleSearch();

        // then
        expect( underTest.currentPageData ).toEqual( conversionRank );
        expect( underTest.totalItems ).toEqual( 3 );
        expect( underTest.isEmptyData ).toEqual( underTest.currentPageData.length === 0 );
        expect( underTest.isLoading ).toEqual( false );
    } );

    it( 'Method addMoreConversionRankSetting SHOULD set correct conversion rank setting data WHEN not occurred error', () => {
        // given
        const fromDate = '2020-01-01';
        const toDate = '2020-01-31';
        const conversionRank = new ConversionRank();
        conversionRank.id = '64a122cc27e872108833fe93';
        const rankSettings: RankSetting[] = [new RankSetting( 3, 6, 9 )];
        const expected: AutoUpdateConversionRankSettingDetails =
            new AutoUpdateConversionRankSettingDetails( conversionRank.id, fromDate, toDate, 'Test', rankSettings );
        spyOn( underTest, 'processUpdate' ).and.stub();
        spyOn( mockAutoUpdateRankService, 'getConversionRankSettingDetails' ).and.returnValue( of( expected ) );

        // when
        underTest.addMoreConversionRankSetting( conversionRank );

        // then
        expect( underTest.isLoading ).toEqual( false );
        expect( underTest.processUpdate ).toHaveBeenCalledWith( expected );
    } );

    it( 'Method changeStatus SHOULD call method popupConfiguration and set param True WHEN change status to Active', () => {
        // given
        const conversionRank = new ConversionRank( '64a122cc27e872108833fe93' );
        conversionRank.status = false;
        spyOn( underTest, 'popupConfiguration' ).and.stub();

        // when
        underTest.changeStatus( conversionRank, true );

        // then
        expect( underTest.changedStatusItem ).toEqual( conversionRank );
        expect( underTest.changedStatusItem.status ).toEqual( true );
        expect( underTest.popupConfiguration ).toHaveBeenCalledWith( true );
    } );

    it( 'Method changeStatus SHOULD call method popupConfiguration and set param False WHEN change status to Deactive', () => {
        // given
        const conversionRank = new ConversionRank( '64a122cc27e872108833fe93' );
        conversionRank.status = true;
        spyOn( underTest, 'popupConfiguration' ).and.stub();

        // when
        underTest.changeStatus( conversionRank, false );

        // then
        expect( underTest.changedStatusItem ).toEqual( conversionRank );
        expect( underTest.changedStatusItem.status ).toEqual( false );
        expect( underTest.popupConfiguration ).toHaveBeenCalledWith( false );
    } );

    it( 'Method confirmProcess SHOULD call api to update status WHEN isConfirmed is true and not occurred error', () => {
        // given
        const conversionRank = new ConversionRank( '64a122cc27e872108833fe93' );
        conversionRank.status = true;
        const response = { status: 200 };
        spyOn( underTest, 'setInFormationPopupConfiguration' ).and.stub();
        underTest.changedStatusItem = conversionRank;
        spyOn( mockAutoUpdateRankService, 'updateStatusConversionRankSettings' ).and.returnValue( of( response ) );

        // when
        underTest.confirmProcess( true );

        // then
        expect( underTest.isLoading ).toEqual( false );
        expect( underTest.setInFormationPopupConfiguration ).toHaveBeenCalledWith( 'Update Success',
            'The status have been updated success' );
    } );

    it( 'Method confirmProcess SHOULD show the error popup WHEN isConfirmed is true and occurred error', () => {
        // given
        const conversionRank = new ConversionRank( '64a122cc27e872108833fe93' );
        conversionRank.status = true;
        const response = { status: 500 };
        spyOn( underTest, 'setInFormationPopupConfiguration' ).and.stub();
        underTest.changedStatusItem = conversionRank;
        spyOn( mockAutoUpdateRankService, 'updateStatusConversionRankSettings' ).and.returnValue( of( response ) );

        // when
        underTest.confirmProcess( true );

        // then
        expect( underTest.isLoading ).toEqual( false );
        expect( underTest.setInFormationPopupConfiguration ).toHaveBeenCalledWith( 'Update Fail',
            'Failed to update the status. Please try again.' );
    } );

    it( 'Method processConversionRankSettingDetails SHOULD show the error popup WHEN occurred error', () => {
        // given
        const id = '64a122cc27e872108833fe93';
        const errorResponse = new HttpErrorResponse( { status: 500 } );
        const clickedCampaign = 39;
        spyOn( underTest, 'setInFormationPopupConfiguration' ).and.stub();
        spyOn( mockAutoUpdateRankService, 'getConversionRankSettingDetails' ).and.returnValue( throwError( errorResponse ) );

        // when
        underTest.processConversionRankSettingDetails( id, clickedCampaign );

        // then
        expect( underTest.isLoading ).toEqual( false );
        expect( underTest.setInFormationPopupConfiguration ).toHaveBeenCalledWith( 'Search Fail',
            'Failed to search conversion rank setting Details. Please try again.' );
    } );

    it( 'Method processConversionRankSettingDetails SHOULD show the details popup WHEN not occurred error', () => {
        // given
        const id = '64a122cc27e872108833fe93';
        const responseData = { details: 'conversion details' };
        const clickedCampaign = 39;
        spyOn( mockMatDialog, 'open' ).and.stub();
        spyOn( mockAutoUpdateRankService, 'getConversionRankSettingDetails' ).and.returnValue( of( responseData ) );

        // when
        underTest.processConversionRankSettingDetails( id, clickedCampaign );

        // then
        expect( underTest.isLoading ).toEqual( false );
        expect( mockMatDialog.open ).toHaveBeenCalled();
    } );
    it( 'Method pageChanged SHOULD call method handleSearch WHEN currentPage different page', () => {
        // given
        underTest.page = 3;
        spyOn( underTest, 'handleSearch' ).and.stub();
        const event = 1;

        // when
        underTest.pageChanged( event );

        // then
        expect( underTest.handleSearch ).toHaveBeenCalled();
    } );

    it( 'Method pageChanged SHOULD not call method handleSearch WHEN currentPage same page', () => {
        // given
        underTest.page = 3;
        spyOn( underTest, 'handleSearch' ).and.stub();
        const event = 3;

        // when
        underTest.pageChanged( event );

        // then
        expect( underTest.handleSearch ).not.toHaveBeenCalled();
    } );

    it( 'Method setTablePageSize SHOULD call method handleSearch WHEN called', () => {
        // given
        spyOn( underTest, 'handleSearch' ).and.stub();

        // when
        underTest.setTablePageSize( 3 );

        // then
        expect( underTest.handleSearch ).toHaveBeenCalled();
    } );

    it( 'Method openDetail SHOULD call method processConversionRankSettingDetails WHEN called', () => {
        // given
        const conversionRank = new ConversionRank();
        conversionRank.campaignIds = [39];
        conversionRank.id = '64a122cc27e872108833fe93';
        const clickedCampaign = 0;
        spyOn( underTest, 'processConversionRankSettingDetails' ).and.stub();

        // when
        underTest.openDetail( conversionRank, clickedCampaign );

        // then
        expect( underTest.processConversionRankSettingDetails ).toHaveBeenCalledWith( '64a122cc27e872108833fe93', 39 );
    } );

    it( 'Method calculation SHOULD show the confirm popup WHEN called', () => {
        // when
        underTest.calculation();

        // then
        expect( underTest.isShowCalculateConfirmPopup ).toEqual( true );
    } );

    it( 'Method confirmCalculateProcess SHOULD call method calculateRankSetting WHEN isConfirmed is true', () => {
        // give
        spyOn( mockAutoUpdateRankService, 'calculateRankSetting' ).and.returnValue( of() );
        spyOn( underTest, 'setInFormationPopupConfiguration' ).and.stub();
        // when
        underTest.confirmCalculateProcess( true );

        // then
        expect( underTest.isShowConfirmPopup ).toBe( false );
        expect( mockAutoUpdateRankService.calculateRankSetting ).toHaveBeenCalledTimes( 1 );
        expect( underTest.setInFormationPopupConfiguration ).toHaveBeenCalledWith( autoUpdateRankPopup.requestCalculateTitle,
            autoUpdateRankPopup.requestCalculateMessage );
    } );

    it( 'Method confirmCalculateProcess SHOULD set isShowConfirmPopup to false WHEN isConfirmed is false', () => {
        // given
        spyOn( mockAutoUpdateRankService, 'calculateRankSetting' ).and.returnValue( of() );
        spyOn( underTest, 'setInFormationPopupConfiguration' ).and.stub();

        // when
        underTest.confirmCalculateProcess( false );

        // then
        expect( underTest.isShowConfirmPopup ).toBe( false );
        expect( mockAutoUpdateRankService.calculateRankSetting ).not.toHaveBeenCalledTimes( 1 );
        expect( underTest.setInFormationPopupConfiguration ).not.toHaveBeenCalledWith( autoUpdateRankPopup.requestCalculateTitle,
            autoUpdateRankPopup.requestCalculateMessage );
    } );

    it( 'Method setPermissions SHOULD set permissions correctly WHEN called', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' )
            .withArgs( 'automatic_update_conversion_rank_setting:view' ).and.returnValue( of( true ) )
            .withArgs( 'automatic_update_conversion_rank_setting:create' ).and.returnValue( of( true ) )
            .withArgs( 'automatic_update_conversion_rank_setting:calculate' ).and.returnValue( of( true ) );

        // when
        underTest.setPermissions();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'automatic_update_conversion_rank_setting:view' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'automatic_update_conversion_rank_setting:create' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'automatic_update_conversion_rank_setting:calculate' );
        expect( underTest.hasPermission ).toBeTruthy();
        expect( underTest.hasViewPermission ).toBeTruthy();
        expect( underTest.hasCreatePermission ).toBeTruthy();
        expect( underTest.hasCalculatePermission ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );
} );
