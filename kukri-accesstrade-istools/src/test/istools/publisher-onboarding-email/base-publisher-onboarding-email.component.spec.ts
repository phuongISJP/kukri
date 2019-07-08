import { inject, TestBed, async } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { CountryService,
    EmailTemplate,
    EmailTemplateService,
    EmailTemplateType,
    BasePublisherOnboardingEmailComponent
} from '../../../app';

class MockCountryService {
    getStaffCountryCode() { }
}

class MockEmailTemplateService {
    getEmailTemplateBy( countryCode: string, onboardingType: EmailTemplateType ) { }
}

describe( 'BasePublisherOnboardingEmailComponent test', () => {
    let underTest: BasePublisherOnboardingEmailComponent;
    const countryCodeIndonesia = "ID";
    const staffCountryCodeSingapore = "SG";
    const publisherOnboardingWelcome = EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME;
    const selectedOnboardingType = EmailTemplateType[EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME.toString()];

    const mockCountryService = new MockCountryService();
    const mockEmailTemplateService = new MockEmailTemplateService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService }
            ]
        });
    });

    beforeEach( inject( [CountryService, EmailTemplateService],
        ( countryService: CountryService,
                emailTemplateService: EmailTemplateService) => {
            underTest = new BasePublisherOnboardingEmailComponent( countryService, emailTemplateService );
    }) );

    it( 'Method setContents SHOULD set correct countryCode and call getEmailTemplateBy WHEN country code is set', () => {
        // given
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        underTest.selectedCountryCode = countryCodeIndonesia;
        spyOn( underTest, 'getEmailTemplateBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.getEmailTemplateBy ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( true );
    });

    it( 'Method setContents SHOULD set correct countryCode and call getEmailTemplateBy WHEN country code is not set', () => {
        // given
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.of( staffCountryCodeSingapore ) );
        spyOn( underTest, 'getEmailTemplateBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.selectedCountryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.selectedOnboardingType ).toBe( publisherOnboardingWelcome );
        expect( underTest.isLoading ).toBe( true );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getEmailTemplateBy ).toHaveBeenCalled();
    });

    it( 'Method setContents SHOULD set true on failed WHEN country code is not set and error occured', () => {
        // given
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'getEmailTemplateBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.selectedOnboardingType ).toBe( publisherOnboardingWelcome );
        expect( underTest.isLoading ).toBe( false );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getEmailTemplateBy ).not.toHaveBeenCalled();
    });

    it( 'Method getEmailTemplateBy SHOULD set correct details WHEN publisher onboarding email was found', () => {
        // given
        underTest.selectedCountryCode = staffCountryCodeSingapore;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        const deliveryEnabled = true;
        const subject = "subject";
        const body = "body";
        const publisherOnboardingEmail: EmailTemplate = new EmailTemplate( deliveryEnabled, subject, body );
        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.of( publisherOnboardingEmail ) );

        // when
        underTest.getEmailTemplateBy();

        // then
        expect( underTest.selectedCountryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.isDeliveryEnabled ).toBe( deliveryEnabled );
        expect( underTest.subject ).toBe( subject );
        expect( underTest.body ).toBe( body );
        expect( underTest.isLoading ).toBe( false );

        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
    });

    it( 'Method getEmailTemplateBy SHOULD true on failed WHEN error occured', () => {
        // given
        underTest.selectedCountryCode = staffCountryCodeSingapore;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.getEmailTemplateBy();

        // then
        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
        expect( underTest.failedMessage ).toBe( 'Failed to show the email.' );
        expect( underTest.isLoading ).toBe( false );
    });
});
