import { inject, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { Assert } from '../../../assert';
import {
    ApiService,
    EmailTemplate,
    EmailTemplateDeliveryUpdate,
    EmailTemplateService,
    EmailType,
    TestingEmailContent,
    TestingEmail
} from '../../../../app';
import { EmailTemplateContent } from "../../../../app/shared/models/email-template/email-template-content.model";
import { EmailTemplateFormat } from "../../../../app/shared/constants/email-template/email-template-format";

class MockApiService {
    getData( path: string ) {
    }
    putDataAndExtractResult( path: string, data: any ) { }
    postDataAndExtractData( path: string, data: any ) { }
}

describe('EmailTemplateService Test', () => {
    let underTest: EmailTemplateService;
    const mockApiService: MockApiService = new MockApiService();
    const countryCode: string = "ID";
    const publisherOnboardingWelcome: number = EmailType.PUBLISHER_ONBOARDING_WELCOME;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [EmailTemplateService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach(inject([EmailTemplateService], (
            publisherOnboardingEmailService: EmailTemplateService) => {
        underTest = publisherOnboardingEmailService;
    }));

    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it('Method getEmailTemplate SHOULD return correct uri WHEN called', () => {
        // given
        const url: string = '/v1/staff/email-template?countryCode=ID&type=0';
        const deliveryEnabled: boolean = true;
        const expectedFormat = EmailTemplateFormat.richText;
        const subject: string = "subject";
        const body: string = "body";
        const expected: EmailTemplate = new EmailTemplate( deliveryEnabled, expectedFormat, subject, body );
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getEmailTemplateBy( countryCode, publisherOnboardingWelcome );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });

    it('Method updateEmailTemplateDeliveryBy SHOULD return correct response WHEN called', () => {
        // given
        const url: string = '/v1/staff/email-template/delivery';
        const isDeliveryEnabled: boolean = true;
        const expected: boolean = true;
        const updateDelivery: EmailTemplateDeliveryUpdate =
            new EmailTemplateDeliveryUpdate( countryCode, publisherOnboardingWelcome, isDeliveryEnabled );
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.updateEmailTemplateDeliveryBy( countryCode, publisherOnboardingWelcome, isDeliveryEnabled );

        // then
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( url, updateDelivery );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });

    it( 'Method submitEmailTemplateBy SHOULD return correct response WHEN called', () => {
        // given
        const url: string = '/v1/staff/email-template/template';
        const expectedFormat = EmailTemplateFormat.richText;
        const subject: string = 'subject';
        const body: string = 'body';
        const selectedCountryCode: string = countryCode;
        const selectedOnboardingType: number = 1;
        const data: EmailTemplateContent = new EmailTemplateContent( subject, body, selectedCountryCode, selectedOnboardingType, expectedFormat );
        const expected: boolean = true;
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.submitEmailTemplateBy( subject, body, selectedCountryCode, selectedOnboardingType, expectedFormat );

        // then
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( url, data );
        actual.subscribe(
            value => {
                Assert.assertSame( expected, value );
            }
        )
    } );
    
    it( 'Method sendTestingEmail SHOULD return correct response WHEN called', () => {
        // given
        const url: string = '/v1/staff/email-test/send';
        const onboardingType: number = 1;
        const testingEmailContent: TestingEmailContent = new TestingEmailContent( countryCode, onboardingType );
        const expected: TestingEmail = new TestingEmail('support-my@accesstrade.global');
        spyOn( mockApiService, 'postDataAndExtractData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.sendTestingEmail( countryCode, onboardingType );

        // then
        expect( mockApiService.postDataAndExtractData ).toHaveBeenCalledWith( url, testingEmailContent );
        actual.subscribe(
            value => {
                Assert.assertSame( expected, value );
            }
        )
    });
});