import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { PublisherAccountService } from 'src/app';

import { SecondQuestionComponent } from 'src/app/dashboard/onboarding-question';
import { SocialNetwork } from 'src/app/shared/models/account-settings/social-network.model';

class MockPublisherAccountService {
    updateAccountInformation(socialNetwork: SocialNetwork) : any {}
    updateQuestionProcess(onboardingQuestionProgress: string) : any {}
};

export class MockRouter {
    navigate(...params : any): void { };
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

    it( 'Method submit SHOULD updateAccountInformation and updateQuestionProcess successfully WHEN called', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateAccountInformation' ).and.returnValue( Observable.of( true ) );
        spyOn( mockPublisherAccountService, 'updateQuestionProcess' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.submit();

        // then
        expect( mockPublisherAccountService.updateAccountInformation ).toHaveBeenCalled();
        expect( mockPublisherAccountService.updateQuestionProcess ).toHaveBeenCalled();
        expect ( underTest.showLoader ).toHaveBeenCalled();
        expect ( underTest.hideLoader ).toHaveBeenCalled();
        expect ( mockRouter.navigate ).toHaveBeenCalledWith(['/dashboard/onboarding-question/third-question']);
    });

    it( 'Method update SHOULD show an error WHEN exception occurred', () => {
        // given
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockPublisherAccountService, 'updateAccountInformation' ).and.returnValue( Observable.of( true ) );
        spyOn( mockPublisherAccountService, 'updateQuestionProcess' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when 
        underTest.submit();

        // then
        expect( mockPublisherAccountService.updateAccountInformation ).toHaveBeenCalled();
        expect( mockPublisherAccountService.updateQuestionProcess ).toHaveBeenCalled();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    });
});
