import { TestBed, inject } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs'
import { env } from "../../../environments/environment";
import {
    CountryService,
    AffiliationMassRestrictionConditions,
    restrictionTypeDefault,
    AffiliationMassRestrictionService
} from '../../../app';
import { HttpResponse } from '@angular/common/http';
import { AffiliationMassRestrictionComponent } from 'src/app/istools/mass/affiliation-mass-restriction/affiliation-mass-restriction.component';

class MockCampaignService {
};

class MockAffiliationMassRestrictionService {
    insertAffiliationMassRestriction( conditions: AffiliationMassRestrictionConditions ): Observable<any> {
        return null;
    }
};

class MockCountryService {
    getActiveCountries() {
    }

    getStaffCountryCode() {
    }
};

const countries = [{ code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" }, { code: "MY", name: "Malaysia", zoneId: "Asia/Kuala_Lumpur" }];
describe( 'AffiliationMassRestrictionComponent Test', () => {
    let underTest: AffiliationMassRestrictionComponent;
    const mockCountryService = new MockCountryService();
    const mockAffiliationService = new MockAffiliationMassRestrictionService();
    const localizedString = 'localizedString';

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: AffiliationMassRestrictionService, useValue: mockAffiliationService },
            ]
        } );
    } );

    beforeEach( inject( [CountryService, AffiliationMassRestrictionService],
        ( countryService: CountryService,
            affiliationService: AffiliationMassRestrictionService ) => {
            underTest = new AffiliationMassRestrictionComponent( countryService, affiliationService );
        } ) );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        spyOn( underTest, 'initCountryCode' ).and.stub();
        spyOn( underTest, 'initDefaultCondition' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initCountryCode ).toHaveBeenCalled();
        expect( underTest.initDefaultCondition ).toHaveBeenCalled();
    } );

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
    } );

    it( "Method initCountryCode SHOULD set correct values for some variables WHEN error occurs", () => {
        // given
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( throwError( "error" ) );

        // when
        underTest.initCountryCode();

        // then
        expect( underTest.countries ).toEqual( [] );
        expect( underTest.selectedCountryCode ).toBe( "" );
    } );

    it( 'Method initDefaultCondition SHOULD set data correctly WHEN called', () => {
        // when
        underTest.initDefaultCondition();

        // then
        expect( underTest.conditions.includeCampaignIds ).toBeTruthy();
        expect( underTest.conditions.restrictionType ).toBe(restrictionTypeDefault);
    } );

    it( 'Method register SHOULD call processInsertion correctly WHEN not exist invalid ids', () => {
        // given
        underTest.selectedCountryCode = 'ID';
        spyOn( underTest, 'findInvalidIds' ).and.returnValues( [],[],[] );
        spyOn( underTest, 'isInvalidPublisherIds' ).and.returnValue( false );
        spyOn( underTest, 'isInvalidSiteIds' ).and.returnValues( false );
        spyOn( underTest, 'processInsertion' ).and.stub();

        // when
        underTest.register();

        // then
        expect( underTest.processInsertion ).toHaveBeenCalled();
        expect( underTest.conditions.countryCode).toBe('ID');
    } );

    it( 'Method register SHOULD not call processInsertion WHEN exist invalid and restriction type is publisher', () => {
        // given
        underTest.selectedCountryCode = 'ID';
        spyOn( underTest, 'findInvalidIds' ).and.returnValues( ['aaa'],['aaa'],[] );
        spyOn( underTest, 'isInvalidPublisherIds' ).and.returnValue( true );
        spyOn( underTest, 'isInvalidSiteIds' ).and.returnValues( false );
        spyOn( underTest, 'processInsertion' ).and.stub();

        // when
        underTest.register();

        // then
        expect( underTest.processInsertion ).not.toHaveBeenCalled();
        expect( underTest.conditions.countryCode).not.toBe('ID');
    } );

    it( 'Method register SHOULD not call processInsertion WHEN exist invalid and restriction type is site', () => {
        // given
        underTest.selectedCountryCode = 'ID';
        spyOn( underTest, 'findInvalidIds' ).and.returnValues( ['aaa'],[],[''] );
        spyOn( underTest, 'isInvalidPublisherIds' ).and.returnValue( false );
        spyOn( underTest, 'isInvalidSiteIds' ).and.returnValues( true );
        spyOn( underTest, 'processInsertion' ).and.stub();

        // when
        underTest.register();

        // then
        expect( underTest.processInsertion ).not.toHaveBeenCalled();
        expect( underTest.conditions.countryCode).not.toBe('ID');
    } );

    it( 'Method processInsertion SHOULD set correct values for some variables WHEN insertion successfully', () => {
        // given
        const expected: HttpResponse<any> = new HttpResponse( { body: {'campaignIds': ['1'],'publisherIds': [],'siteIds': []}, status: 200 });
        spyOn( mockAffiliationService, 'insertAffiliationMassRestriction' ).and.returnValue( of( expected ) );
        spyOn( underTest, 'setSuccesMessage' ).and.stub();


        // when
        underTest.processInsertion();

        // then
        expect( underTest.invalidCampaignIds ).toEqual(['1'] );
        expect( underTest.invalidPublisherIds ).toEqual( [] );
        expect( underTest.invalidSiteIds ).toEqual( [] );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method processInsertion SHOULD set correct values for some variables WHEN error occurs', () => {
        // given
        underTest.errorAlertSwitch = false;
        const expected: HttpResponse<any> = new HttpResponse( { body: {'campaignIds': ['1'],'publisherIds': [],'siteIds': []}, status: 200 });
        spyOn( mockAffiliationService, 'insertAffiliationMassRestriction' ).and.returnValue( throwError( "error" ) );
        spyOn( underTest, 'setSuccesMessage' ).and.stub();


        // when
        underTest.processInsertion();

        // then
        expect( underTest.errorMessage ).toEqual('Failed to restrict affiliation.');
        expect( underTest.errorAlertSwitch ).toBeTruthy();
    } );

} );