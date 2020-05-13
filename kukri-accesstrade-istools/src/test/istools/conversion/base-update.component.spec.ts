import { inject, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs'
import {
    BaseUpdateComponent,
    CampaignService,
    ConversionMassApprovalConditions,
    CountryService,
    ClosureTargetMonth,
    Item,
    ItemGroup,
    MonthlyClosureService,
    MomentService,
    PermissionService
} from '../../../app';

class MockCampaignService {
    getCampaigns( keyword: string, countryCode: string ): Item[] {
        return null;
    }
};

class MockCountryService {
    getCountries() {
    }

    getStaffCountryCode() {
    }
};

class MockMomentService {
    getEndDateOfMonthByGivenDate( targetMonth: string ): string {
        return '';
    }
    getDateToday(): string {
        return '';
    }
};

class MockMonthlyClosureService {
    getClosedMonths() {
    }
};

class MockPermissionService {
    hasPermission() {
    }
};

const countries = [{ code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" }, { code: "MY", name: "Malaysia", zoneId: "Asia/Kuala_Lumpur" }];
const closedMonths: ClosureTargetMonth[] = [{ countryCode: "ID", targetMonth: "2019-01" }, { countryCode: "MY", targetMonth: "2019-06" }];

describe( 'BaseUpdateComponent Test', () => {
    let underTest: BaseUpdateComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockPermissionService = new MockPermissionService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
                { provide: PermissionService, useValue: mockPermissionService },
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, CountryService, MomentService,
        MonthlyClosureService, PermissionService],
        ( campaignService: CampaignService,
            countryService: CountryService,
            momentService: MomentService,
            monthlyClosureService: MonthlyClosureService,
            permissionService: PermissionService ) => {
            underTest = new BaseUpdateComponent( campaignService, countryService, momentService,
                monthlyClosureService, permissionService );
        } ) );

    it( 'Method init SHOULD set correct values for some variables WHEN error does not occurs and country selector is enabled', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        const countryCode: string = 'countryCode';
        spyOn( mockCountryService, 'getCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( countryCode ) );
        spyOn( mockMonthlyClosureService, 'getClosedMonths' ).and.returnValue( of( closedMonths ) );
        spyOn( underTest, 'setLastDayOfClosedMonthBySelectedCountry' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();

        // when
        underTest.init();

        // then
        expect( underTest.selectedCountryCode ).toBe( 'countryCode' );
        expect( underTest.countries ).toEqual( countries );
        expect( underTest.closedMonths ).toEqual( closedMonths );
        expect( underTest.setLastDayOfClosedMonthBySelectedCountry ).toHaveBeenCalled();
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( "Method init SHOULD set correct values for some variables WHEN error occurs", () => {
        // given
        spyOn( mockCountryService, 'getCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( throwError( "error" ) );
        spyOn( mockMonthlyClosureService, 'getClosedMonths' ).and.returnValue( of( closedMonths ) );
        spyOn( underTest, 'setLastDayOfClosedMonthBySelectedCountry' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();

        // when
        underTest.init();

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.countries ).toEqual( [] );
        expect( underTest.selectedCountryCode ).toBe( "" );
        expect( underTest.closedMonths ).toEqual( [] );
        expect( underTest.loadCampaigns ).not.toHaveBeenCalled();
        expect( underTest.setLastDayOfClosedMonthBySelectedCountry ).not.toHaveBeenCalled();
    } );

    it( 'Method hasMassActionApproveCsvShowPermisson SHOULD set hasPermissionOfActionApproveCsv correctly when called', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );

        // when
        underTest.hasMassActionApproveCsvShowPermisson();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:confirmed_date_update_csv' );
        expect( underTest.hasPermissionOfActionApproveCsv ).toBeTruthy();
    } );

    it( 'Method setLastDayOfClosedMonth SHOULD set lastDayOfClosedTargetMonth WHEN API call is successful', () => {
        // given
        const lastDayOfClosedTargetMonth: string = '2019-01-31';
        spyOn( mockMonthlyClosureService, 'getClosedMonths' ).and.returnValue( of( closedMonths ) );
        spyOn( mockMomentService, 'getEndDateOfMonthByGivenDate' ).and.returnValue( lastDayOfClosedTargetMonth );

        // when
        underTest.setLastDayOfClosedMonth();

        // then
        expect( mockMonthlyClosureService.getClosedMonths ).toHaveBeenCalled();
        expect( mockMomentService.getEndDateOfMonthByGivenDate ).toHaveBeenCalledWith( '2019-01' );
        expect( underTest.lastDayOfClosedTargetMonth ).toBe( lastDayOfClosedTargetMonth );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method setLastDayOfClosedMonth SHOULD set lastDayOfClosedTargetMonth WHEN error occurred', () => {
        // given
        const error = new Error();
        spyOn( mockMonthlyClosureService, 'getClosedMonths' ).and.returnValue( throwError( error ) );

        // when
        underTest.setLastDayOfClosedMonth();

        // then
        expect( mockMonthlyClosureService.getClosedMonths ).toHaveBeenCalled();
        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method setLastDayOfClosedMonthBySelectedCountry SHOULD set correct lastDayOfClosedTargetMonth WHEN called', () => {
        // given
        const lastDayOfClosedTargetMonth = '2019-01-31';
        underTest.selectedCountryCode = 'ID';
        underTest.closedMonths = closedMonths;
        spyOn( mockMomentService, 'getEndDateOfMonthByGivenDate' ).and.returnValue( lastDayOfClosedTargetMonth );

        // when
        underTest.setLastDayOfClosedMonthBySelectedCountry();

        // then
        expect( mockMomentService.getEndDateOfMonthByGivenDate ).toHaveBeenCalled();
        expect( underTest.lastDayOfClosedTargetMonth ).toBe( lastDayOfClosedTargetMonth );
    } );

    it( 'Method loadCampaigns SHOULD set campaigns to campaignsForSelector WHEN API call is successful', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        const countryCode: string = 'ID';
        underTest.selectedCountryCode = countryCode;
        spyOn( mockCampaignService, 'getCampaigns' ).and.returnValue( of( campaigns ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( mockCampaignService.getCampaigns ).toHaveBeenCalledWith( '', countryCode );
        expect( underTest.campaignsForSelector ).toBe( campaigns );
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isCampaignLoading ).toBeFalsy();
    } );

    it( 'Method loadCampaigns SHOULD not set campaigns to campaignsForSelector WHEN error occurred and error instance is error', () => {
        // given
        const error: Error = new Error();
        const countryCode: string = 'ID';
        underTest.selectedCountryCode = countryCode;
        spyOn( mockCampaignService, 'getCampaigns' ).and.returnValue( throwError( error ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( mockCampaignService.getCampaigns ).toHaveBeenCalledWith( '', countryCode );
        expect( underTest.campaignsForSelector ).toEqual( [] );
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isCampaignLoading ).toBeFalsy();
    } );

    it( 'Method onCampaignChanged SHOULD set correct selectedCampaign WHEN selectedCampaign is not null', () => {
        // given
        const selectedCampaign: Item = new Item( 'test', 1 );
        underTest.conditions = new ConversionMassApprovalConditions();

        // when
        underTest.onCampaignChanged( selectedCampaign );

        // then
        expect( underTest.selectedCampaign ).toBe( selectedCampaign );
        expect( underTest.conditions.selectedCampaignId ).toBe( 1 );
        expect( underTest.conditions.selectedCampaignName ).toBe( 'test' );
    } );

    it( 'Method onCampaignChanged SHOULD set null WHEN selectedCampaign is null', () => {
        // given
        const selectedCampaign = null;
        underTest.conditions = new ConversionMassApprovalConditions();

        // when
        underTest.onCampaignChanged( selectedCampaign );

        // then
        expect( underTest.selectedCampaign ).toBeNull();
        expect( underTest.conditions.selectedCampaignId ).toBeNull();
        expect( underTest.conditions.selectedCampaignName ).toBeNull();
    } );

    it( 'Method onCountryChanged SHOULD set correct methods and set selectedCampaign to be null WHEN called', () => {
        // given
        spyOn( underTest, 'setLastDayOfClosedMonthBySelectedCountry' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        underTest.selectedCampaign = new Item;

        // when
        underTest.onCountryChanged();

        // then
        expect( underTest.setLastDayOfClosedMonthBySelectedCountry ).toHaveBeenCalled();
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.selectedCampaign).toBeNull();
    } );
} );