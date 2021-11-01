import { CampaignClosureComponent } from './../../../app/istools/campaign-closure/campaign-closure.component';
import { TestBed, inject } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs'
import {
    CountryService,
    MomentService,
    CampaignService,
    DateRangePickerService,
    CampaignClosureConditions,
    Item
} from '../../../app';

class MockMomentService {
    getMonthToday(): string {
        return '';
    }
    getMonthMonthsBefore(): string {
        return '';
    }
};

class MockDateRangePickerService {
};

class MockCountryService {
    getActiveCountries() {
    }

    getStaffCountryCode() {
    }
};

class MockCampaignService {
    getCampaigns( keyword: string, countryCode: string ): Item[] {
        return null;
    }
};

const countries = [{ code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" }, { code: "MY", name: "Malaysia", zoneId: "Asia/Kuala_Lumpur" }];
describe( 'CampaignClosureComponent Test', () => {
    let underTest: CampaignClosureComponent;
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockCampaignService = new MockCampaignService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: CampaignService, useValue: mockCampaignService },
            ]
        });
    });

    beforeEach( inject( [CountryService, MomentService, DateRangePickerService, CampaignService],
        ( countryService: CountryService,
            momentService: MomentService,
            dateRangePickerService: DateRangePickerService,
            campaignService: CampaignService ) => {
            underTest = new CampaignClosureComponent( countryService, momentService, dateRangePickerService, campaignService );
        }) );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        underTest.conditions = new CampaignClosureConditions( 'fromMonth', 'toMonth' );
        spyOn( underTest, 'initCountryCode' ).and.stub();
        spyOn( underTest, 'initDefaultCondition' ).and.stub();
        spyOn( underTest, 'initMonthRangePicker' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initCountryCode ).toHaveBeenCalled();
        expect( underTest.initDefaultCondition ).toHaveBeenCalled();
        expect( underTest.initMonthRangePicker ).toHaveBeenCalledWith(underTest.conditions.fromMonth, underTest.conditions.toMonth);
    });

    it( 'Method initCountryCode SHOULD set correct values for some variables WHEN error does not occurs and country selector is enabled', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        const countryCode: string = 'countryCode';
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( countryCode ) );

        // when
        underTest.initCountryCode();

        // then
        expect( underTest.selectedCountryCode ).toBe( 'countryCode' );
        expect( underTest.countries ).toEqual( countries );
    });

    it( "Method initCountryCode SHOULD set correct values for some variables WHEN error occurs", () => {
        // given
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( throwError( "error" ) );

        // when
        underTest.initCountryCode();

        // then
        expect( underTest.countries ).toEqual( [] );
        expect( underTest.selectedCountryCode ).toBe( "" );
    });

    it( 'Method initDefaultCondition SHOULD set data correctly WHEN called', () => {
        // given
        const fromMonth = 'fromMonth';
        const toMonth = 'toMonth';
        spyOn( mockMomentService, 'getMonthMonthsBefore' ).and.returnValue( fromMonth );
        spyOn( mockMomentService, 'getMonthToday' ).and.returnValue( toMonth );
        
        // when
        underTest.initDefaultCondition();

        // then
        expect( fromMonth ).toEqual( underTest.conditions.fromMonth );
        expect( toMonth ).toEqual( underTest.conditions.toMonth );
    });

    it( 'Method loadCampaigns SHOULD load campaigns correctly WHEN called', () => {
        // given
        const inputConditions = 'conditions';
        const campaignNames = [new Item("campaign name", "")]
        spyOn( mockCampaignService, 'getCampaigns' ).and.returnValue( of(campaignNames) );
        
        // when
        underTest.loadCampaigns(inputConditions);

        // then
        expect( campaignNames ).toEqual( underTest.campaignNames );
    });

});