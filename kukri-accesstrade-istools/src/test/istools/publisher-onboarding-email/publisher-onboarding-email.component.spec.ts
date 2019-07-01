import { inject, TestBed, async } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { Country,
    PublisherOnboardingEmailType,
    PublisherOnboardingEmail,
    CountryService,
    PermissionService,
    PublisherOnboardingEmailService,
    PublisherOnboardingEmailComponent,
    } from '../../../app';
import { DetailsComponent } from '../../../app/istools/publisher-onboarding-email/details/details.component';

class MockCountryService {
    getStaffCountryCode(): Observable<string> {
        return Observable.of( null );
    }
    
    getCountries(): Observable<Country[]> {
        return Observable.of( null );
    }
}

class MockPermissionService {
    isAllCountryDataAccessPermitted(): Observable<boolean> {
        return Observable.of( null );
    }
}

class MockPublisherOnboardingEmailService {
    getPublisherOnboardingEmailBy( countryCode: string, onboardingTypeId: PublisherOnboardingEmailType ): Observable<PublisherOnboardingEmail> {
        return Observable.of( null );
    }
}

describe( 'PublisherOnboardingEmailComponent test', () => {
    let underTest: PublisherOnboardingEmailComponent;
    let detailsComponentRef: DetailsComponent;
    const countryCodeIndonesia = "ID";
    const staffCountryCodeSingapore = "SG";
    const onboardingTypeWelcome = PublisherOnboardingEmailType.Welcome;
    const types = [ 'Welcome', 'Day1', 'Day2', 'Day3', 'Day4', 'Day5', 'Day6', 'Day7' ];
    const countries = [ { code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" }, { code: "SG", name: "Singapore", zoneId: "Asia/Singapore" } ];

    const mockCountryService = new MockCountryService();
    const mockPermissionService = new MockPermissionService();
    const mockPublisherOnboardingEmailService = new MockPublisherOnboardingEmailService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: PublisherOnboardingEmailService, useValue: mockPublisherOnboardingEmailService }
            ]
        });
    });

    beforeEach( inject( [CountryService, PermissionService, PublisherOnboardingEmailService],
        ( countryService: CountryService,
                permissionService: PermissionService,
                publisherOnboardingEmailService: PublisherOnboardingEmailService ) => {
            underTest = new PublisherOnboardingEmailComponent( countryService, permissionService, publisherOnboardingEmailService );
            detailsComponentRef = new DetailsComponent( publisherOnboardingEmailService );
    }) );

    it( 'Method ngOnInit SHOULD call getCountries and setTypes method WHEN called', () => {
        // given
        spyOn( underTest, 'getCountries' ).and.stub();
        spyOn( underTest, 'setTypes' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getCountries ).toHaveBeenCalled();
        expect( underTest.setTypes ).toHaveBeenCalled();
    });

    it( 'Method setTypes SHOULD set correct types and lastOnboardingType WHEN called', () => {
        // given
        const expectedType = [ 'Welcome', 'Day1', 'Day2', 'Day3', 'Day4', 'Day5', 'Day6', 'Day7' ];

        // when
        underTest.setTypes();

        // then
        expect( underTest.types ).toEqual( expectedType );
        expect( underTest.lastOnboardingType ).toBe( 'Day7' );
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
        const onboardingType = 'Welcome';

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.of( staffCountryCodeSingapore ) );
        spyOn( underTest, 'getPublisherOnboardingEmailBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.countryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.componentRef.selectedOnboardingType ).toBe( onboardingType );
        expect( underTest.isFailed ).toBe( false );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getPublisherOnboardingEmailBy ).toHaveBeenCalled();
    });

    it( 'Method setContents SHOULD set true on failed WHEN error occured', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        underTest.types = types;
        underTest.selectedOnboardingType = onboardingTypeWelcome;
        const onboardingType = 'Welcome';

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'getPublisherOnboardingEmailBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.componentRef.selectedOnboardingType ).toBe( onboardingType );
        expect( underTest.isFailed ).toBe( true );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getPublisherOnboardingEmailBy ).not.toHaveBeenCalled();
    });

    it( 'Method getPublisherOnboardingEmailBy SHOULD set correct details WHEN publisher onboarding email was found', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        underTest.countryCode = staffCountryCodeSingapore;
        underTest.componentRef.selectedOnboardingType = 'Welcome';

        const isDelivery = true;
        const subject = "subject";
        const htmlBody = "htmlBody";
        const publisherOnboardingEmail: PublisherOnboardingEmail = new PublisherOnboardingEmail( isDelivery, subject, htmlBody );
        spyOn( mockPublisherOnboardingEmailService, 'getPublisherOnboardingEmailBy' ).and.returnValue( Observable.of( publisherOnboardingEmail ) );

        // when
        underTest.getPublisherOnboardingEmailBy();

        // then
        expect( underTest.componentRef.selectedCountryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.componentRef.isDelivery ).toBe( isDelivery );
        expect( underTest.componentRef.subject ).toBe( subject );
        expect( underTest.componentRef.htmlBody ).toBe( htmlBody );

        expect( mockPublisherOnboardingEmailService.getPublisherOnboardingEmailBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, underTest.componentRef.selectedOnboardingType );
    });

    it( 'Method getPublisherOnboardingEmailBy SHOULD true on failed WHEN error occured', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        underTest.countryCode = staffCountryCodeSingapore;
        underTest.componentRef.selectedOnboardingType = 'Welcome';

        spyOn( mockPublisherOnboardingEmailService, 'getPublisherOnboardingEmailBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.getPublisherOnboardingEmailBy();

        // then
        expect( mockPublisherOnboardingEmailService.getPublisherOnboardingEmailBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, underTest.componentRef.selectedOnboardingType );
        expect( underTest.isFailed ).toBe( true );
    });

    it( 'Method getCountries SHOULD set correct countries WHEN countries was found and all country data access permitted is permitted', () => {
        // given
        const isPermitted = true;
        spyOn( mockCountryService, 'getCountries' ).and.returnValue( Observable.of( countries ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( Observable.of( isPermitted ) );

        // when
        underTest.getCountries();

        // then
        expect( mockCountryService.getCountries ).toHaveBeenCalled();
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).toHaveBeenCalled();

        expect( underTest.countries ).toBe( countries );
    });

    it( 'Method getCountries SHOULD set correct countries WHEN countries was found and all country data access permitted is not permitted', () => {
        // given
        const isPermitted = false;
        spyOn( mockCountryService, 'getCountries' ).and.returnValue( Observable.of( countries ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( Observable.of( isPermitted ) );
        underTest.countryCode = staffCountryCodeSingapore;

        // when
        underTest.getCountries();

        // then
        expect( mockCountryService.getCountries ).toHaveBeenCalled();
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).toHaveBeenCalled();

        expect( underTest.countries ).toEqual( [Object( { code: 'SG', name: 'Singapore', zoneId: 'Asia/Singapore' })] );
    });

    it( 'Method getCountries SHOULD true on failed WHEN error occured', () => {
        // given
        const isPermitted = false;
        spyOn( mockCountryService, 'getCountries' ).and.returnValue( Observable.throw( countries ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        underTest.countryCode = staffCountryCodeSingapore;

        // when
        underTest.getCountries();

        // then
        expect( mockCountryService.getCountries ).toHaveBeenCalled();
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).toHaveBeenCalled();
        expect( underTest.countries ).toEqual( [] );

        expect( underTest.isFailed ).toBe( true );
    });
});
