import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import { Assert } from '../../../assert';

import {
    ApiService,
    PublisherOnboardingEmailService,
    PublisherOnboardingEmailType
} from '../../../../app';

class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of( path );
    }

    putDataAndExtractResult( path: string, data: any ): Observable<boolean> {
        return Observable.of( true );
    }
}

describe('PublisherOnboardingEmailService Test', () => {
    let underTest: PublisherOnboardingEmailService;
    let mockApiService = new MockApiService();
    const countryCode = "ID";
    const onboardingTypeWelcome = PublisherOnboardingEmailType.PUBLISHER_ONBOARDING_WELCOME;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [PublisherOnboardingEmailService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach(inject([PublisherOnboardingEmailService], (
            publisherOnboardingEmailService: PublisherOnboardingEmailService) => {
        underTest = publisherOnboardingEmailService;
    }));

    it('Method getPublisherOnboardingEmailBy SHOULD return correct uri WHEN called', () => {
        // given
        const expected = '/v1/staff/publisher-onboarding-email?countryCode=ID&onboardingType=0';

        // when
        let actual = underTest.getPublisherOnboardingEmailBy(countryCode, onboardingTypeWelcome);

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });

    it('Method updateOnboardingEmailDeliveryBy SHOULD return correct response WHEN called', () => {
        // given
        const isDeliveryEnabled = true;
        const expected = true;

        // when
        let actual = underTest.updateOnboardingEmailDeliveryBy(countryCode, onboardingTypeWelcome, isDeliveryEnabled);

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });
});