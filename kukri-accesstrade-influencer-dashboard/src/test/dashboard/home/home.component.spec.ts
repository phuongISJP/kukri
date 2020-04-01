import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    PublisherAccountService,
} from '../../../app';
import { HomeComponent } from '../../../app/dashboard/home/home.component';
import {
    AcademyPost
} from '../../../app/shared/models';
import { Router } from '@angular/router';

export class MockRouter {
    navigate(): void { }
};

class MockPublisherAccountService {
    generateSingleSignOnKey(): Observable<string> { return null };
};


describe( 'BankAccountInfoComponent', () => {
    let underTest: HomeComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockRouter = new MockRouter();
    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },

            ]
        });
    });

    beforeEach( inject( [Router, PublisherAccountService],
        ( router: Router, publisherAccountService: PublisherAccountService ) => {
            underTest = new HomeComponent( router, publisherAccountService );
        }) );

    it( 'Method ngOnInit SHOULD set correct data WHEN API call is successful', () => {
        // given
        const expectedAes256Secret = 'elaPvlF8F5UGvsg+xeJXX3WTrOmJ+IZYwwg0rg8fePN8KgkyBSUnG90/dRHat7IckJnD1Uk+uYppgIW/3ZmrTflUT/+W3OpkiMJ5EorK418=';
        const expectedAcademyData = initAcademyData( expectedAes256Secret );
        const expectedAcademmySeeMoreUrl = `https://academy.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&redirect=influencer-marketing-19`;
        spyOn( mockPublisherAccountService, 'generateSingleSignOnKey' ).and.returnValue( Observable.of( expectedAes256Secret ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.academyData ).toEqual( expectedAcademyData );
        expect( underTest.academySeeMoreUrl ).toEqual( expectedAcademmySeeMoreUrl );
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    });

    it( 'Method openSearch SHOULD navigate to search page WHEN called', () => {
        // given
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.openSearch();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/product-search'] );
    });

    function initAcademyData( aes256Secret: string ): any {
        const shareSponsoredAdLinkPost = new AcademyPost( 
                'assets/images/accesstrade-academy.png',
                `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=how-to-share-sponsored-ad-link-in-facebook-2519`,
                'How to share sponsored ad link in Facebook?' );
        return [shareSponsoredAdLinkPost];
    }

});
