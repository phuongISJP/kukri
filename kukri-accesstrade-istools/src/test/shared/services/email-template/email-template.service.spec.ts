import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import { Assert } from '../../../assert';
import {
    EmailTemplate,
    EmailTemplateDeliveryUpdate
} from '../../../../app';

import {
    ApiService,
    EmailTemplateService,
    EmailTemplateType
} from '../../../../app';

class MockApiService {
    getData( path: string ) {
    }

    putDataAndExtractResult( path: string, data: any ) { }
}

describe('EmailTemplateService Test', () => {
    let underTest: EmailTemplateService;
    let mockApiService = new MockApiService();
    const countryCode = "ID";
    const publisherOnboardingWelcome = EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME;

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

    it('Method getEmailTemplateBy SHOULD return correct uri WHEN called', () => {
        // given
        const url = '/v1/staff/email-template?countryCode=ID&emailTemplateType=0';
        const deliveryEnabled = true;
        const subject = "subject";
        const body = "body";
        const expected: EmailTemplate = new EmailTemplate( deliveryEnabled, subject, body );
        spyOn( mockApiService, 'getData' ).and.returnValue( Observable.of( expected ) );

        // when
        let actual = underTest.getEmailTemplateBy( countryCode, publisherOnboardingWelcome );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });

    it('Method updateEmailTemplateDeliveryBy SHOULD return correct response WHEN called', () => {
        // given
        const url = '/v1/staff/email-template/delivery';
        const isDeliveryEnabled = true;
        const expected = true;
        const updateDelivery: EmailTemplateDeliveryUpdate =
            new EmailTemplateDeliveryUpdate( countryCode, publisherOnboardingWelcome, isDeliveryEnabled );
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( Observable.of( expected ) );

        // when
        let actual = underTest.updateEmailTemplateDeliveryBy( countryCode, publisherOnboardingWelcome, isDeliveryEnabled );

        // then
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( url, updateDelivery );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });
});