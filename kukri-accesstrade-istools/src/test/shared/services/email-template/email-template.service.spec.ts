import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import { Assert } from '../../../assert';

import {
    ApiService,
    EmailTemplateService,
    EmailTemplateType
} from '../../../../app';

class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of( path );
    }

    putDataAndExtractResult( path: string, data: any ): Observable<boolean> {
        return Observable.of( true );
    }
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
        const expected = '/v1/staff/email-template?countryCode=ID&emailTemplateType=0';

        // when
        let actual = underTest.getEmailTemplateBy( countryCode, publisherOnboardingWelcome );

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });

    it('Method updateEmailTemplateDeliveryBy SHOULD return correct response WHEN called', () => {
        // given
        const isDeliveryEnabled = true;
        const expected = true;

        // when
        let actual = underTest.updateEmailTemplateDeliveryBy( countryCode, publisherOnboardingWelcome, isDeliveryEnabled );

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });
});