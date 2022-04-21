import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Observable, of } from 'rxjs';
import { CreativeDetailsComponent } from 'src/app/dashboard/sites/campaigns/creative-details/creative-details.component';
import { Banner, BannerGroup, CreativeLinks, TextLink, QuickLink } from 'src/app/shared/models';
import { Assert } from 'src/test/assert';

class MockActivatedRoute {
    params: Observable<any> = null;
}

describe( 'CreativeDetailsComponent Test', () => {
    let underTest: CreativeDetailsComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const campaignId: number = 111;
    const campaignStatus = 'Affiliated';
    const creativeName = 'name';
    const creativeUrl = 'url';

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

    it('Method ngOnInit SHOULD set correct data WHEN campaignId and creativeType is none in parameters', () => {
        // given
        const creativeType = 1;
        mockActivatedRoute.params = Observable.of( { 'campaignStatus': campaignStatus, 'creativeType': creativeType } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.creativeGroup ).toBe( undefined );
        expect( underTest.creative ).toBe( undefined );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId and creativeType existing and campaignStatus is none', () => {
        // given
        const creativeType = 1;
        mockActivatedRoute.params = Observable.of( { 'campaignId': campaignId, 'creativeType': creativeType } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.creativeGroup ).toBe( undefined );
        expect( underTest.creative ).toBe( undefined );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN creativeType is none', () => {
        // given
        const creativeType = 1;
        mockActivatedRoute.params = Observable.of( { 'campaignId': campaignId, 'campaignStatus': campaignStatus } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.creativeGroup ).toBe( undefined );
        expect( underTest.creative ).toBe( undefined );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId and campaignStatus are existing and creativeType is image', () => {
        // given
        var creativeGroup: BannerGroup = new BannerGroup();
        const creative1: Banner = new Banner();
        const creative2: Banner = new Banner();
        creativeGroup.creatives = [ creative1, creative2 ];
        spyOnProperty( window.history, 'state', 'get' ).and.returnValue( creativeGroup );

        const creativeType = 1;
        mockActivatedRoute.params = Observable.of( { 'campaignId': campaignId, 'campaignStatus': campaignStatus, 'creativeType': creativeType } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.creativeGroup ).toEqual( creativeGroup );
        expect( underTest.creative ).toEqual( creative1 );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId and campaignStatus are existing and creativeType is image', () => {
        // given
        underTest.creativeLinks = new CreativeLinks();
        var creativeGroup: BannerGroup = new BannerGroup();
        const creative1: Banner = new Banner();
        const creative2: Banner = new Banner();
        creative1.name = creativeName;
        creative1.imageLink = creativeUrl;
        creativeGroup.creatives = [ creative1, creative2 ];
        spyOnProperty( window.history, 'state', 'get' ).and.returnValue( creativeGroup );
        spyOn( underTest, 'createCreativeLinks' )

        const creativeType = 1;
        mockActivatedRoute.params = Observable.of( { 'campaignId': campaignId, 'campaignStatus': campaignStatus, 'creativeType': creativeType } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.creativeGroup ).toEqual( creativeGroup );
        expect( underTest.creative ).toEqual( creative1 );
        expect( underTest.createCreativeLinks ).toHaveBeenCalledWith(creative1);
        expect( underTest.isImageCreative ).toBeTruthy();
        expect( underTest.creativeLinks.title ).toEqual( creativeName );
        expect( underTest.creativeLinks.imageLink ).toEqual( creativeUrl );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId and campaignStatus are existing and creativeType is quickLink', () => {
        // given
        underTest.creativeLinks = new CreativeLinks();
        var quickLink: QuickLink = new QuickLink();
       
        spyOnProperty( window.history, 'state', 'get' ).and.returnValue( quickLink );
        spyOn( underTest, 'createCreativeLinks' )

        const creativeType = 11;
        mockActivatedRoute.params = Observable.of( { 'campaignId': campaignId, 'campaignStatus': campaignStatus, 'creativeType': creativeType } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.createCreativeLinks ).toHaveBeenCalledWith(quickLink);
        expect( underTest.creativeLinks.title ).toEqual( 'Quick Link' );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId and campaignStatus are existing and creativeType is text', () => {
        // given
        underTest.creativeLinks = new CreativeLinks();
        var textLink: TextLink = new TextLink();
        textLink.text = creativeName;
        textLink.textLink = creativeUrl;

        spyOnProperty( window.history, 'state', 'get' ).and.returnValue( textLink );
        spyOn( underTest, 'createCreativeLinks' )

        const creativeType = 2;
        mockActivatedRoute.params = Observable.of( { 'campaignId': campaignId, 'campaignStatus': campaignStatus, 'creativeType': creativeType } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.createCreativeLinks ).toHaveBeenCalledWith(textLink);
        expect( underTest.creativeLinks.title ).toEqual( creativeName );
        expect( underTest.creativeLinks.textLink ).toEqual( creativeUrl );
    } );
} );
