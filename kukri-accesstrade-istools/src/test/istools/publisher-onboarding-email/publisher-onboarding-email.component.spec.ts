import { inject, TestBed, async } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { Country,
    CountryService,
    EmailTemplate,
    EmailTemplateService,
    EmailTemplateType,
    PermissionService,
    PublisherOnboardingEmailComponent
} from '../../../app';
import { DetailsComponent } from '../../../app/istools/publisher-onboarding-email/details/details.component';

class MockCountryService {
    getPermittedCountries() { }
}

class MockPermissionService {
    isAllCountryDataAccessPermitted() { }

    hasPermission(): Observable<any> {
        return Observable.of( null );
    }
}

class MockEmailTemplateService {
    getEmailTemplateBy( countryCode: string, onboardingType: EmailTemplateType ) { }
}

describe( 'PublisherOnboardingEmailComponent test', () => {
    let underTest: PublisherOnboardingEmailComponent;
    let detailsComponentRef: DetailsComponent;
    const countryCodeIndonesia = "ID";
    const staffCountryCodeSingapore = "SG";
    const publisherOnboardingWelcome = EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME;
    const selectedOnboardingType = 'PUBLISHER_ONBOARDING_WELCOME';
    const types = [ 'PUBLISHER_ONBOARDING_WELCOME', 'PUBLISHER_ONBOARDING_DAY1',
                    'PUBLISHER_ONBOARDING_DAY2', 'PUBLISHER_ONBOARDING_DAY3',
                    'PUBLISHER_ONBOARDING_DAY4', 'PUBLISHER_ONBOARDING_DAY5',
                    'PUBLISHER_ONBOARDING_DAY6', 'PUBLISHER_ONBOARDING_DAY7' ];
    const countries = [ { code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" },
                        { code: "SG", name: "Singapore", zoneId: "Asia/Singapore" } ];

    const mockCountryService = new MockCountryService();
    const mockPermissionService = new MockPermissionService();
    const mockEmailTemplateService = new MockEmailTemplateService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService }
            ]
        });
    });

    beforeEach( inject( [CountryService, EmailTemplateService, PermissionService],
        ( countryService: CountryService,
                emailTemplateService: EmailTemplateService,
                permissionService: PermissionService ) => {
            underTest = new PublisherOnboardingEmailComponent( countryService, emailTemplateService, permissionService );
            detailsComponentRef = new DetailsComponent( countryService, emailTemplateService, permissionService );
    }) );

    it( 'Method ngOnInit SHOULD call getPermittedCountries and setTypes method WHEN staff has permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'getPermittedCountries' ).and.stub();
        spyOn( underTest, 'setTypes' ).and.stub();
        spyOn( underTest, 'showErrorMessagePopup' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.setTypes ).toHaveBeenCalled();
        expect( underTest.showErrorMessagePopup ).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD call getPermittedCountries and setTypes method WHEN staff has no permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'getPermittedCountries' ).and.stub();
        spyOn( underTest, 'setTypes' ).and.stub();
        spyOn( underTest, 'showErrorMessagePopup' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getPermittedCountries ).not.toHaveBeenCalled();
        expect( underTest.setTypes ).not.toHaveBeenCalled();
        expect( underTest.showErrorMessagePopup ).toHaveBeenCalled();
    });

    it( 'Method setTypes SHOULD set correct types and lastOnboardingType WHEN called', () => {
        // when
        underTest.setTypes();

        // then
        expect( underTest.types ).toEqual( types );
    });

    it( 'Method selectCountryTab SHOULD set correct countryCode and call setContents WHEN called', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        spyOn( underTest.componentRef, 'setContents' ).and.stub();

        // when
        underTest.selectCountryTab( countryCodeIndonesia );

        // then
        expect( underTest.componentRef.selectedCountryCode ).toEqual( countryCodeIndonesia );
        expect( underTest.componentRef.setContents ).toHaveBeenCalled();
    });

    it( 'Method selectType SHOULD set correct selectedOnboardingType and call setContents WHEN called', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        spyOn( underTest.componentRef, 'setContents' ).and.stub();

        // when
        underTest.selectType( publisherOnboardingWelcome );

        // then
        expect( underTest.selectedOnboardingType ).toEqual( publisherOnboardingWelcome );
        expect( underTest.componentRef.setContents ).toHaveBeenCalled();
    });

    it( 'Method onActivate SHOULD set correct componentRef and set isDetailsPage to true WHEN called', () => {
        // when
        underTest.onActivate( detailsComponentRef );

        // then
        expect( underTest.componentRef ).toBe( detailsComponentRef );
        expect( underTest.isDetailsPage ).toBe( true );
    });

//    it( 'Method setContents SHOULD set correct countryCode and call getEmailTemplateBy WHEN country code is set', () => {
//        // given
//        underTest.componentRef = detailsComponentRef;
//        underTest.types = types;
//        underTest.selectedOnboardingType = publisherOnboardingWelcome;
//
//        underTest.countryCode = countryCodeIndonesia;
//        spyOn( underTest, 'getEmailTemplateBy' ).and.stub();
//
//        // when
//        underTest.setContents();
//
//        // then
//        expect( underTest.getEmailTemplateBy ).toHaveBeenCalled();
//        expect( underTest.isLoading ).toBe( true );
//    });
//
//    it( 'Method setContents SHOULD set correct countryCode and call getEmailTemplateBy WHEN country code is not set', () => {
//        // given
//        underTest.componentRef = detailsComponentRef;
//        underTest.types = types;
//        underTest.selectedOnboardingType = publisherOnboardingWelcome;
//
//        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.of( staffCountryCodeSingapore ) );
//        spyOn( underTest, 'getEmailTemplateBy' ).and.stub();
//
//        // when
//        underTest.setContents();
//
//        // then
//        expect( underTest.countryCode ).toBe( staffCountryCodeSingapore );
//        expect( underTest.componentRef.selectedOnboardingType ).toBe( selectedOnboardingType );
//        expect( underTest.isFailed ).toBe( false );
//        expect( underTest.isLoading ).toBe( true );
//
//        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
//        expect( underTest.getEmailTemplateBy ).toHaveBeenCalled();
//    });
//
//    it( 'Method setContents SHOULD set true on failed WHEN country code is not set and error occured', () => {
//        // given
//        underTest.componentRef = detailsComponentRef;
//        underTest.types = types;
//        underTest.selectedOnboardingType = publisherOnboardingWelcome;
//
//        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
//        spyOn( underTest, 'getEmailTemplateBy' ).and.stub();
//
//        // when
//        underTest.setContents();
//
//        // then
//        expect( underTest.componentRef.selectedOnboardingType ).toBe( selectedOnboardingType );
//        expect( underTest.isFailed ).toBe( true );
//        expect( underTest.isLoading ).toBe( false );
//
//        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
//        expect( underTest.getEmailTemplateBy ).not.toHaveBeenCalled();
//    });
//
//    it( 'Method getEmailTemplateBy SHOULD set correct details WHEN publisher onboarding email was found', () => {
//        // given
//        underTest.componentRef = detailsComponentRef;
//        underTest.countryCode = staffCountryCodeSingapore;
//        underTest.componentRef.selectedOnboardingType = selectedOnboardingType;
//
//        const deliveryEnabled = true;
//        const subject = "subject";
//        const body = "body";
//        const publisherOnboardingEmail: EmailTemplate = new EmailTemplate( deliveryEnabled, subject, body );
//        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.of( publisherOnboardingEmail ) );
//
//        // when
//        underTest.getEmailTemplateBy();
//
//        // then
//        expect( underTest.componentRef.selectedCountryCode ).toBe( staffCountryCodeSingapore );
//        expect( underTest.componentRef.isDeliveryEnabled ).toBe( deliveryEnabled );
//        expect( underTest.componentRef.subject ).toBe( subject );
//        expect( underTest.componentRef.body ).toBe( body );
//        expect( underTest.isLoading ).toBe( false );
//
//        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
//    });
//
//    it( 'Method getEmailTemplateBy SHOULD true on failed WHEN error occured', () => {
//        // given
//        underTest.componentRef = detailsComponentRef;
//        underTest.countryCode = staffCountryCodeSingapore;
//        underTest.componentRef.selectedOnboardingType = selectedOnboardingType;
//
//        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
//
//        // when
//        underTest.getEmailTemplateBy();
//
//        // then
//        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
//        expect( underTest.isFailed ).toBe( true );
//        expect( underTest.isLoading ).toBe( false );
//    });

    it( 'Method getPermittedCountries SHOULD set correct countries WHEN no error occured', () => {
        // given
        spyOn( mockCountryService, 'getPermittedCountries' ).and.returnValue( Observable.of( countries ) );

        // when
        underTest.getPermittedCountries();

        // then
        expect( mockCountryService.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.countries ).toBe( countries );
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method getPermittedCountries SHOULD true on failed WHEN error occured', () => {
        // given
        spyOn( mockCountryService, 'getPermittedCountries' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.getPermittedCountries();

        // then
        expect( mockCountryService.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.countries ).toEqual( [] );

        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
    });
});
