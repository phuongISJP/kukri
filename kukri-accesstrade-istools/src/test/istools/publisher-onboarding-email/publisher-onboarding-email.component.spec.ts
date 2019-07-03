import { inject, TestBed, async } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { Country,
    PublisherOnboardingEmailType,
    PublisherOnboardingEmail,
    CountryService,
    LocalizationService,
    PermissionService,
    PublisherOnboardingEmailService,
    PublisherOnboardingEmailComponent
    } from '../../../app';
import { DetailsComponent } from '../../../app/istools/publisher-onboarding-email/details/details.component';

class MockCountryService {
    getStaffCountryCode(): Observable<string> {
        return Observable.of( null );
    }

    getPermittedCountries(): Observable<Country[]> {
        return Observable.of( null );
    }
}

class MockLocalizationService {
    
}

class MockPermissionService {
    isAllCountryDataAccessPermitted(): Observable<boolean> {
        return Observable.of( null );
    }
}

class MockPublisherOnboardingEmailService {
    getPublisherOnboardingEmailBy( countryCode: string, onboardingType: PublisherOnboardingEmailType ): Observable<PublisherOnboardingEmail> {
        return Observable.of( null );
    }
}

describe( 'PublisherOnboardingEmailComponent test', () => {
    let underTest: PublisherOnboardingEmailComponent;
    let detailsComponentRef: DetailsComponent;
    const countryCodeIndonesia = "ID";
    const staffCountryCodeSingapore = "SG";
    const onboardingTypeWelcome = PublisherOnboardingEmailType.PUBLISHER_ONBOARDING_WELCOME;
    const selectedOnboardingType = 'PUBLISHER_ONBOARDING_WELCOME';
    const types = [ 'PUBLISHER_ONBOARDING_WELCOME', 'PUBLISHER_ONBOARDING_DAY1',
                    'PUBLISHER_ONBOARDING_DAY2', 'PUBLISHER_ONBOARDING_DAY3',
                    'PUBLISHER_ONBOARDING_DAY4', 'PUBLISHER_ONBOARDING_DAY5',
                    'PUBLISHER_ONBOARDING_DAY6', 'PUBLISHER_ONBOARDING_DAY7' ];
    const countries = [ { code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" },
                        { code: "SG", name: "Singapore", zoneId: "Asia/Singapore" } ];

    const mockCountryService = new MockCountryService();
    const mockLocalizationService = new MockLocalizationService();
    const mockPermissionService = new MockPermissionService();
    const mockPublisherOnboardingEmailService = new MockPublisherOnboardingEmailService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: PublisherOnboardingEmailService, useValue: mockPublisherOnboardingEmailService }
            ]
        });
    });

    beforeEach( inject( [CountryService, LocalizationService, PermissionService, PublisherOnboardingEmailService],
        ( countryService: CountryService,
                localizationService : LocalizationService,
                permissionService: PermissionService,
                publisherOnboardingEmailService: PublisherOnboardingEmailService ) => {
            underTest = new PublisherOnboardingEmailComponent( countryService, permissionService, publisherOnboardingEmailService );
            detailsComponentRef = new DetailsComponent( localizationService, publisherOnboardingEmailService );
    }) );

    it( 'Method ngOnInit SHOULD call getPermittedCountries and setTypes method WHEN called', () => {
        // given
        spyOn( underTest, 'getPermittedCountries' ).and.stub();
        spyOn( underTest, 'setTypes' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.setTypes ).toHaveBeenCalled();
    });

    it( 'Method setTypes SHOULD set correct types and lastOnboardingType WHEN called', () => {
        // when
        underTest.setTypes();

        // then
        expect( underTest.types ).toEqual( types );
        expect( underTest.lastOnboardingType ).toBe( 'PUBLISHER_ONBOARDING_DAY7' );
    });

    it( 'Method selectCountryTab SHOULD set correct countryCode and call setContents WHEN called', () => {
        // given
        spyOn(underTest, 'setContents').and.stub();

        // when
        underTest.selectCountryTab( countryCodeIndonesia );

        // then
        expect( underTest.countryCode ).toEqual( countryCodeIndonesia );
        expect( underTest.setContents ).toHaveBeenCalled();
    });

    it( 'Method selectType SHOULD set correct selectedOnboardingType and call setContents WHEN called', () => {
        // given
        spyOn(underTest, 'setContents').and.stub();

        // when
        underTest.selectType( onboardingTypeWelcome );

        // then
        expect( underTest.selectedOnboardingType ).toEqual( onboardingTypeWelcome );
        expect( underTest.setContents ).toHaveBeenCalled();
    });

    it( 'Method onActivate SHOULD set correct selectedOnboardingType and call setContents WHEN called', () => {
        // given
        spyOn(underTest, 'setContents').and.stub();

        // when
        underTest.onActivate( detailsComponentRef );

        // then
        expect( underTest.componentRef ).toBe( detailsComponentRef );
        expect( underTest.isDetailsPage ).toBe( true );
        expect( underTest.setContents ).toHaveBeenCalled();
    });

    it( 'Method setContents SHOULD set correct countryCode and call getPublisherOnboardingEmailBy WHEN staff country code was found', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        underTest.types = types;
        underTest.selectedOnboardingType = onboardingTypeWelcome;

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.of( staffCountryCodeSingapore ) );
        spyOn( underTest, 'getPublisherOnboardingEmailBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.countryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.componentRef.selectedOnboardingType ).toBe( selectedOnboardingType );
        expect( underTest.isFailed ).toBe( false );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getPublisherOnboardingEmailBy ).toHaveBeenCalled();
    });

    it( 'Method setContents SHOULD set true on failed WHEN error occured', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        underTest.types = types;
        underTest.selectedOnboardingType = onboardingTypeWelcome;

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'getPublisherOnboardingEmailBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.componentRef.selectedOnboardingType ).toBe( selectedOnboardingType );
        expect( underTest.isFailed ).toBe( true );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getPublisherOnboardingEmailBy ).not.toHaveBeenCalled();
    });

    it( 'Method getPublisherOnboardingEmailBy SHOULD set correct details WHEN publisher onboarding email was found', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        underTest.countryCode = staffCountryCodeSingapore;
        underTest.componentRef.selectedOnboardingType = selectedOnboardingType;

        const deliveryEnabled = true;
        const subject = "subject";
        const body = "body";
        const publisherOnboardingEmail: PublisherOnboardingEmail = new PublisherOnboardingEmail( deliveryEnabled, subject, body );
        spyOn( mockPublisherOnboardingEmailService, 'getPublisherOnboardingEmailBy' ).and.returnValue( Observable.of( publisherOnboardingEmail ) );

        // when
        underTest.getPublisherOnboardingEmailBy();

        // then
        expect( underTest.componentRef.selectedCountryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.componentRef.isDeliveryEnabled ).toBe( deliveryEnabled );
        expect( underTest.componentRef.subject ).toBe( subject );
        expect( underTest.componentRef.body ).toBe( body );

        expect( mockPublisherOnboardingEmailService.getPublisherOnboardingEmailBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
    });

    it( 'Method getPublisherOnboardingEmailBy SHOULD true on failed WHEN error occured', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        underTest.countryCode = staffCountryCodeSingapore;
        underTest.componentRef.selectedOnboardingType = selectedOnboardingType;

        spyOn( mockPublisherOnboardingEmailService, 'getPublisherOnboardingEmailBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.getPublisherOnboardingEmailBy();

        // then
        expect( mockPublisherOnboardingEmailService.getPublisherOnboardingEmailBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
        expect( underTest.isFailed ).toBe( true );
    });

    it( 'Method getPermittedCountries SHOULD set correct countries WHEN no error occured', () => {
        // given
        spyOn( mockCountryService, 'getPermittedCountries' ).and.returnValue( Observable.of( countries ) );

        // when
        underTest.getPermittedCountries();

        // then
        expect( mockCountryService.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.countries ).toBe( countries );
    });

    it( 'Method getCountries SHOULD true on failed WHEN error occured', () => {
        // given
        spyOn( mockCountryService, 'getPermittedCountries' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.getPermittedCountries();

        // then
        expect( mockCountryService.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.countries ).toEqual( [] );

        expect( underTest.isFailed ).toBe( true );
    });
});
