import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { CreativeDetailsComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/creative-details/creative-details.component';
import { Banner, BannerGroup, CreativeLinks, TextLink, QuickLink, ShowCreative } from 'src/app/shared/models';
import {FileService, CreativeService} from 'src/app/shared/services';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockFileService {
    downloadImageFileFromBase64Data( base64EncodedImage, fileName, fileExtension ) { };
};

class MockCreativeService {
    selectedProductFeed$: Observable<any> = null;
    getImageOfCreative( creativeId: number): Observable<any> {
        return null;
    }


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
    const mockCreativeService = new MockCreativeService();

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [ { provide: ActivatedRoute, useValue: mockActivatedRoute },
                         { provide: CreativeService, useValue: mockCreativeService },
                         { provide: FileService, useValue: mockFileService }]
        } );
    } );

    beforeEach( inject( [ ActivatedRoute, CreativeService, FileService ],
        ( activatedRoute: ActivatedRoute,
                creativeService: CreativeService,
                fileService: FileService) => {
            underTest = new CreativeDetailsComponent( activatedRoute, creativeService, fileService );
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

    it( 'Method downloadImage SHOULD download image WHEN called', () => {
        // given
        underTest.creative = new Banner();
        underTest.creative.imageUrl = 'https://en.wikipedia.org/wiki/Google#/media/Google_2015_logo.jpg';
        underTest.creative.id = 1;
        const base64EncodedImage: string = "base64EncodedImage";
        spyOn( mockCreativeService, 'getImageOfCreative' ).and.returnValue( Observable.of( base64EncodedImage ) );
        spyOn( mockFileService, 'downloadImageFileFromBase64Data' ).and.stub();

        // when
        underTest.downloadImage();

        // then
        expect( underTest.isCreativeDownloading ).toBeFalsy();
        expect( mockCreativeService.getImageOfCreative ).toHaveBeenCalledWith( 1 );
        expect( mockFileService.downloadImageFileFromBase64Data ).toHaveBeenCalledWith( base64EncodedImage, 'image-1', 'jpg' );
    });

    it( 'Method downloadImage SHOULD not download image WHEN error occured', () => {
        // given
        underTest.creative = new Banner();
        underTest.creative.imageUrl = 'https://en.wikipedia.org/wiki/Google#/media/Google_2015_logo.jpg';
        underTest.creative.id = 1;
        const error: Error = new Error();
        spyOn( mockCreativeService, 'getImageOfCreative' ).and.returnValue( Observable.of( error ) );

        // when
        underTest.downloadImage();

        // then
        expect( underTest.isCreativeDownloading ).toBeFalsy();
        expect( mockCreativeService.getImageOfCreative ).toHaveBeenCalledWith( 1 );
    });
    function createShowCreative( campaignId: number, campaignStatus: string, creativeType: number, creative: any ): ShowCreative {
        return new ShowCreative( campaignId, campaignStatus, creativeType, creative );
    }
} );
