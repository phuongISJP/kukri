import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Observable, of } from 'rxjs';
import { CreativeDetailsComponent } from 'src/app/dashboard/sites/campaigns/creative-details/creative-details.component';
import { Banner, BannerGroup } from 'src/app/shared/models';
import { Assert } from 'src/test/assert';

class MockActivatedRoute {
    params: Observable<any> = null;
}

describe( 'CreativeDetailsComponent Test', () => {
    let underTest: CreativeDetailsComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const campaignId: number = 111;
    const campaignStatus = 'Affiliated';

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [ { provide: ActivatedRoute, useValue: mockActivatedRoute } ]
        } );
    } );

    beforeEach( inject( [ ActivatedRoute ],
        ( activatedRoute: ActivatedRoute ) => {
            underTest = new CreativeDetailsComponent( activatedRoute );
        } )
    );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId is none in parameters', () => {
        // given
        mockActivatedRoute.params = Observable.of( { 'campaignStatus': campaignStatus } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.creativeGroup ).toBe( undefined );
        expect( underTest.creative ).toBe( undefined );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId is existing and campaignStatus is none', () => {
        // given
        mockActivatedRoute.params = Observable.of( { 'campaignId': campaignId } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.creativeGroup ).toBe( undefined );
        expect( underTest.creative ).toBe( undefined );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId and campaignStatus are existing', () => {
        // given
        var creativeGroup: BannerGroup = new BannerGroup();
        const creative1: Banner = new Banner();
        const creative2: Banner = new Banner();
        creativeGroup.creatives = [ creative1, creative2 ];
        spyOnProperty( window.history, 'state', 'get' ).and.returnValue( creativeGroup );

        mockActivatedRoute.params = Observable.of( { 'campaignId': campaignId, 'campaignStatus': campaignStatus } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.creativeGroup ).toEqual( creativeGroup );
        expect( underTest.creative ).toEqual( creative1 );
    } );
} );
