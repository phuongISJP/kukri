import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AffiliateMakertingKnowledgeLevel as AffiliateMarketingKnowledgeLevel, PublisherAccountService } from 'src/app';

import { BankAccountDetailsComponent } from 'src/app/dashboard/bank-account/bank-account-details/bank-account-details.component';
import { SecondQuestionComponent } from 'src/app/dashboard/onboarding-question';
import { SocialNetwork } from 'src/app/shared/models/account-settings/social-network.model';

class MockPublisherAccountService {
    updateSocialNetwork(socialNetwork: SocialNetwork){}
    updateOnboardingQuestionProgress(onboardingQuestionProgress: string){}
};

export class MockRouter {
    navigate(): void { };
};

describe('SecondQuestionComponent', () => {
    let underTest: SecondQuestionComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    let mockRouter = new MockRouter();
    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
        };
        TestBed.configureTestingModule({
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
           ]
         });
    });
 
    beforeEach( inject( [Router, PublisherAccountService],
            (router: Router, publisherAccountService: PublisherAccountService) => {
        underTest = new SecondQuestionComponent(publisherAccountService, router);
    } ) );

    it( 'Method submit SHOULD updateSocialNetwork and updateOnboardingQuestionProgress successfully WHEN called', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateSocialNetwork' ).and.returnValue( Observable.of( true ) );
        spyOn( mockPublisherAccountService, 'updateOnboardingQuestionProgress' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.submit();

        // then
        expect( mockPublisherAccountService.updateSocialNetwork ).toHaveBeenCalled();
        expect( mockPublisherAccountService.updateOnboardingQuestionProgress ).toHaveBeenCalled();
        expect ( underTest.showLoader ).toHaveBeenCalled();
        expect ( underTest.hideLoader ).toHaveBeenCalled();
        expect ( mockRouter.navigate ).toHaveBeenCalledWith(['/dashboard/onboarding-question/third-question']);
    });

    it( 'Method update SHOULD show an error WHEN exception occurred', () => {
        // given
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockPublisherAccountService, 'updateSocialNetwork' ).and.returnValue( Observable.of( true ) );
        spyOn( mockPublisherAccountService, 'updateOnboardingQuestionProgress' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when 
        underTest.submit();

        // then
        expect( mockPublisherAccountService.updateSocialNetwork ).toHaveBeenCalled();
        expect( mockPublisherAccountService.updateOnboardingQuestionProgress ).toHaveBeenCalled();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    });
});
