import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    PublisherAccountService,
    CountryService,
    MomentService,
    DateRangePickerService,
    IndividualAccount, CorporateAccount, LocalizationService, AlertsService
} from '../../../../../app';
import { Observable } from 'rxjs';
import {
    UpdateAccountDetailsComponent
} from '../../../../../app/dashboard/account-settings/publisher-account/update-account-details/update-account-details.component';

class MockRouter {
}

class MockPublisherAccountService {
    getAccount(): Observable<any> {
        return Observable.of(null);
    }
}

class MockCountryService {
    isLegacyPublisherIdentificationDataEnabled(): Observable<boolean> {
        return Observable.of(null);
    }
}

class MockMomentService {
}

class MockDateRangePickerService {
}

describe( 'UpdateAccountDetailsComponent Test', () => {
    let underTest: UpdateAccountDetailsComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockRouter = new MockRouter();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockLocalizationService = jasmine.createSpyObj( 'LocalizationService', ['translate'] );
    const mockAlertsService = jasmine.createSpyObj( 'AlertsService', ['showSuccessSimple'] );

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: AlertsService, useValue: mockAlertsService}
            ]
        } );
    } );

    beforeEach( inject( [Router, PublisherAccountService, CountryService, MomentService, DateRangePickerService, LocalizationService, AlertsService],
        ( router: Router, publisherAccountService: PublisherAccountService, countryService: CountryService,
          momentService: MomentService, dateRangePickerService: DateRangePickerService,  localizationService: LocalizationService, alertsService: AlertsService) => {
            underTest = new UpdateAccountDetailsComponent( router, publisherAccountService, countryService,
                momentService, dateRangePickerService, localizationService, alertsService );
        } ) );

    it( 'Method ngOnInit SHOULD set individual account data WHEN publisher account type is Individual', () => {
        // given
        const individual: IndividualAccount = new IndividualAccount();
        individual.accountType = 'INFLUENCER';
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( Observable.of( individual ) );
        spyOn( underTest, 'initDatePicker' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.individual ).toEqual( individual );
        expect( underTest.accountType ).toEqual( individual.accountType );
        expect( underTest.initDatePicker ).toHaveBeenCalled();
        expect(underTest.isIndividual).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD set cooperate account data WHEN publisher account type is Cooperate', () => {
        // given
        const corporateAccount: CorporateAccount = new CorporateAccount();
        corporateAccount.accountType = 'LOCAL_COMPANY';
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( Observable.of( corporateAccount ) );
        spyOn( mockCountryService, 'isLegacyPublisherIdentificationDataEnabled' ).and.returnValue(Observable.of(true));

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.corporate ).toEqual( corporateAccount );
        expect( underTest.accountType ).toEqual( corporateAccount.accountType );
        expect( mockCountryService.isLegacyPublisherIdentificationDataEnabled ).toHaveBeenCalled();
        expect( underTest.isLegacyPublisherIdentificationDataEnabled ).toBeTruthy();
        expect(underTest.isIndividual).toBeFalsy();
    } );
} );
