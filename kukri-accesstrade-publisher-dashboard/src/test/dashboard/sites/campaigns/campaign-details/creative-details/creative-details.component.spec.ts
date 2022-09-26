import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { CreativeDetailsComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/creative-details/creative-details.component';
import { Banner, BannerGroup, CreativeLinks, TextLink, QuickLink, ShowCreative } from 'src/app/shared/models';
import {FileService} from 'src/app/shared/services';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockFileService {
    save( blob, fileName): void { };
};

describe( 'CreativeDetailsComponent Test', () => {
    let underTest: CreativeDetailsComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const campaignId: number = 111;
    const campaignStatus = 'Affiliated';
    const creativeName = 'name';
    const creativeUrl = 'url';
    const creativeType = 1;
    const mockFileService = new MockFileService();

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [ { provide: ActivatedRoute, useValue: mockActivatedRoute },
                         { provide: FileService, useValue: mockFileService }]
        } );
    } );

    beforeEach( inject( [ ActivatedRoute, FileService ],
        ( activatedRoute: ActivatedRoute,
                fileService: FileService) => {
            underTest = new CreativeDetailsComponent( activatedRoute, fileService );
        } )
    );

    it('Method ngOnInit SHOULD set correct data WHEN showcreative is undefined', () => {
        // given
        mockActivatedRoute.params = Observable.of( { 'campaignStatus': campaignStatus, 'creativeType': creativeType } );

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
        underTest.creativeLinks = new CreativeLinks();
        var creativeGroup: BannerGroup = new BannerGroup();
        creativeGroup.name = creativeName;
        const creative1: Banner = new Banner();
        const creative2: Banner = new Banner();
        creative1.name = creativeName;
        creative1.imageLink = creativeUrl;
        creativeGroup.creatives = [ creative1, creative2 ];
        spyOn( underTest, 'createCreativeLinks' )
        underTest.showCreative = createShowCreative( campaignId, campaignStatus, creativeType, creativeGroup );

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
        expect( underTest.creativeLinks.creativeType ).toEqual( creativeType );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId and campaignStatus are existing and creativeType is quickLink', () => {
        // given
        underTest.creativeLinks = new CreativeLinks();
        var quickLink: QuickLink = new QuickLink();

        spyOn( underTest, 'createCreativeLinks' );
        const quickLinkType = 11;
        underTest.showCreative = createShowCreative( campaignId, campaignStatus, quickLinkType, quickLink );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.createCreativeLinks ).toHaveBeenCalledWith(quickLink);
        expect( underTest.creativeLinks.title ).toEqual( 'Quick Link' );
        expect( underTest.creativeLinks.creativeType ).toEqual( quickLinkType );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN campaignId and campaignStatus are existing and creativeType is text', () => {
        // given
        underTest.creativeLinks = new CreativeLinks();
        var textLink: TextLink = new TextLink();
        textLink.text = creativeName;
        textLink.textLink = creativeUrl;
        spyOn( underTest, 'createCreativeLinks' );
        const textType = 2;
        underTest.showCreative = createShowCreative( campaignId, campaignStatus, textType, textLink );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.createCreativeLinks ).toHaveBeenCalledWith(textLink);
        expect( underTest.creativeLinks.title ).toEqual( creativeName );
        expect( underTest.creativeLinks.textLink ).toEqual( creativeUrl );
        expect( underTest.creativeLinks.creativeType ).toEqual( textType );
    } );

    it( 'Method downloadImage SHOULD call save WHEN image is downloaded', () => {
        // given
        underTest.creative = new Banner();
        underTest.creative.imageUrl = 'https://en.wikipedia.org/wiki/Google#/media/Google_2015_logo.jpg';
        underTest.creative.id = 1;
        spyOn( mockFileService, 'save' ).and.stub();
        const response = new Blob();
        spyOn( underTest, 'fetch' ).and.returnValue( Observable.of( response ) );

        // when
        underTest.downloadImage( );

        // then
        expect( underTest.fetch ).toHaveBeenCalledWith( underTest.creative.imageUrl);
        expect( mockFileService.save ).toHaveBeenCalledWith(response, 'image-1.jpg');
    });

    function createShowCreative( campaignId: number, campaignStatus: string, creativeType: number, creative: any ): ShowCreative {
        return new ShowCreative( campaignId, campaignStatus, creativeType, creative );
    }
} );
