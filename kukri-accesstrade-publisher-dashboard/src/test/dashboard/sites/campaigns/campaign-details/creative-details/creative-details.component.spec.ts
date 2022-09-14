import { inject, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { CreativeDetailsComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/creative-details/creative-details.component';
import { Banner, BannerGroup, CreativeLinks, TextLink, QuickLink, ShowCreative } from 'src/app/shared/models';
import {FileService} from 'src/app/shared/services';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockFileService {
    downloadImageFileFromBase64Data( base64EncodedImage, fileName, fileExtension ): void { };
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

    it( 'Method downloadImage SHOULD not call downloadImageFileFromBase64Data WHEN base64EncodedImage is null', () => {
        // given
        underTest.creative = new Banner();
        underTest.creative.imageUrl = 'https://en.wikipedia.org/wiki/Google#/media/File:Google_2015_logo.svg';
        underTest.creative.id = 1;
        spyOn( mockFileService, 'downloadImageFileFromBase64Data' ).and.stub();

        // when
        underTest.downloadImage( );

        // then
        expect( mockFileService.downloadImageFileFromBase64Data ).not.toHaveBeenCalled();
    });

    it( 'Method downloadImage SHOULD call downloadImageFileFromBase64Data WHEN base64EncodedImage is not null', fakeAsync(() => {
        // given
        underTest.creative = new Banner();
        underTest.creative.imageUrl = 'https://en.wikipedia.org/wiki/Google#/media/File:Google_2015_logo.svg';
        underTest.creative.id = 1;
        underTest.creative.base64EncodedImage = 'base64EncodedImage';
        let expectedFileName = "image-1";
        let expectedFileExtension = "svg";
        spyOn( mockFileService, 'downloadImageFileFromBase64Data' ).and.stub();

        // when
        underTest.downloadImage( );
        tick(50);

        // then
        expect( mockFileService.downloadImageFileFromBase64Data ).toHaveBeenCalledWith( 'base64EncodedImage', expectedFileName, expectedFileExtension );
    }));

    it( 'Method downloadImage SHOULD call downloadImageFileFromBase64Data with correct extension WHEN base64EncodedImage is not null and the file extension get from file name is not available', () => {
        // given
        underTest.creative = new Banner();
        underTest.creative.imageUrl = 'https://google.com/123123123';
        underTest.creative.id = 1;
        underTest.creative.base64EncodedImage = 'base64EncodedImage';
        let expectedFileName = "image-1";
        let expectedFileExtension = "jpg";
        spyOn( mockFileService, 'downloadImageFileFromBase64Data' ).and.stub();

        // when
        underTest.downloadImage( );

        // then
        expect( mockFileService.downloadImageFileFromBase64Data ).toHaveBeenCalledWith( 'base64EncodedImage', expectedFileName, expectedFileExtension );
    });

    function createShowCreative( campaignId: number, campaignStatus: string, creativeType: number, creative: any ): ShowCreative {
        return new ShowCreative( campaignId, campaignStatus, creativeType, creative );
    }
} );
