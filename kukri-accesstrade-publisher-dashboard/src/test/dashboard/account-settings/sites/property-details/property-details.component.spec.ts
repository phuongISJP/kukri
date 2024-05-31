import { BehaviorSubject, Observable, of } from 'rxjs';
import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Params } from '@angular/router';
import { Item, Site, SiteService } from '../../../../../app';
import {
    PropertyDetailsComponent
} from '../../../../../app/dashboard/account-settings/sites/property-details/property-details.component';


class MockSiteService {
    siteDetails = new BehaviorSubject<Site>( null );
    siteDetails$ = this.siteDetails.asObservable();

    getSite(): Observable<any> {
        return Observable.of( null );
    }

}

class MockActivatedRoute {
    params: Observable<Params> = null;
};

describe( 'PropertyDetailsComponent Test', () => {
    let underTest: PropertyDetailsComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const siteDetails: Site = {
        name: 'TEST',
        url: 'https://test.com/',
        type: 'CASHBACK',
        status: 'APPROVED',
        categories: [
            new Item( 'test', 'test' ),
            new Item( 'test2', 'test2' )
        ],
        description: ' ',
        traffic: 'OTHER_ORGANIC_TRAFFIC',
        leadGeneration: 'OTHER_DISCOUNT_INFORMATION',
    };
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, SiteService],
        ( route: ActivatedRoute, siteService: SiteService ) => {
            underTest = new PropertyDetailsComponent( route, siteService );
        } ) );

    it('Method ngOnInit SHOULD set correct values WHEN called', () => {
        // given
        underTest.site = new Site();
        const currentSiteId = 123;
        underTest.isLoading = true;
        underTest.siteCategories = [];
        const urlParameters = { siteId: currentSiteId };
        mockActivatedRoute.params = of( urlParameters );
        spyOn(mockSiteService, 'getSite').withArgs(currentSiteId).and.returnValue(of(siteDetails));
        spyOn(mockSiteService.siteDetails, 'next').and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect(mockSiteService.getSite).toHaveBeenCalledWith(currentSiteId);
        expect(mockSiteService.siteDetails.next).toHaveBeenCalledWith(siteDetails);
        expect(underTest.siteCategories).toEqual(['test', 'test2']);
        expect(underTest.site).toEqual(siteDetails);
        expect(underTest.isLoading).toBeFalsy();
    });
} );
