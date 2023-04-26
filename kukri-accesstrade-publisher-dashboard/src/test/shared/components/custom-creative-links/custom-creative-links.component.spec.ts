import { inject, TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import {
    CustomCreativeLinksComponent,
    CreativeService,
    CustomCreative,
    GoogleChartsService,
    SiteService,
    SubId,
    SubIdGroup,
    LocalizationService
} from "../../../../app";
import { Assert } from '../../../assert';

class MockCreativeService {
    listCustomCreatives( siteId: number, campaignId: number ): Observable<any> {
        return null;
    }

    generateCustomCreative( siteId: number, campaignId: number , newCustomCreative: CustomCreative ): Observable<any> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }

    listSubIds( siteId: number ): Observable<SubIdGroup> {
        return null;
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth() : boolean {
        return false;
    }
}

class MockLocalizationService {
    localizeWithParameters( localizationString: string, parameters = {}): Observable<string> {
        return null;
    }
}

class MockTranslateService {
}

describe( "CustomCreativeLinksComponent Test", () => {
    let underTest: CustomCreativeLinksComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockLocalizationService = new MockLocalizationService();
    const mockTranslateService = new MockTranslateService();
    
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: TranslateService, useValue: mockTranslateService }
            ]
        } );
    } );
    
    beforeEach(
        inject( [CreativeService, GoogleChartsService, LocalizationService, SiteService, TranslateService],
        ( creativeService: CreativeService,
            googleChartsService: GoogleChartsService,
            localizationService: LocalizationService,
            siteService: SiteService,
            translateService: TranslateService ) => {
            underTest = new CustomCreativeLinksComponent(
                creativeService,
                googleChartsService,
                localizationService,
                siteService,
                translateService );
            }
        ) 
    );
    
    it('Method ngOnInit SHOULD work correctly WHEN not occurred error', () => {
        // given
        const customCreatives: CustomCreative[] = [];
        const siteId: number = 100;
        underTest.campaignTabAvailable = true;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue(siteId);
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue(Observable.of(customCreatives));
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( false );
        const htmlElement: HTMLElement = document.createElement( 'new-creative' );
        spyOn( document, 'getElementById' ).and.returnValue( htmlElement );
        spyOn( underTest, 'updateOnLanguageChange' ).and.stub();
    
        // when
        underTest.ngOnInit();
    
        // then
        Assert.assertSame( underTest.siteId, siteId );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.customCreatives ).not.toBeNull();
        expect( underTest.subIds ).not.toBeNull();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.listCustomCreatives ).toHaveBeenCalledWith(siteId, underTest.campaignId );
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( siteId );
        expect( underTest.isMobileView ).toBeFalsy();
        expect( underTest.updateOnLanguageChange ).toHaveBeenCalled();
    });
    
    it( 'Method ngOnInit SHOULD set no list custom creative link and set isLoading false WHEN occurred error', () => {
        // given
        const siteId = 101;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        const error = new Error();
        underTest.campaignTabAvailable = false;
        const htmlElement: HTMLElement = document.createElement( 'new-creative' );
        spyOn( document, 'getElementById' ).and.returnValue( htmlElement );
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue( Observable.throw( error ) );
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue(false);
    
        // when
        underTest.ngOnInit();
    
        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.listCustomCreatives ).toHaveBeenCalledWith( siteId, underTest.campaignId );
        expect( underTest.isLoading ).toBe( false );
    } );
    
    it( 'Method setGroupedCustomCreatives SHOULD call method with correct count WHEN isMobileView is true', () => {
        // given
        underTest.isMobileView = true;
        spyOn( underTest, 'createGroup').and.stub();
        spyOn( underTest, 'updatePaginationDetails').and.stub();
    
        // when
        underTest.setGroupedCustomCreatives();
    
        // then
        expect( underTest.createGroup ).toHaveBeenCalledWith(2);
        expect( underTest.updatePaginationDetails ).toHaveBeenCalledWith(2);
    } );
    
    it( 'Method setGroupedCustomCreatives SHOULD call method with correct count WHEN isMobileView is true', () => {
        // given
        underTest.isMobileView = false;
        spyOn( underTest, 'createGroup').and.stub();
        spyOn( underTest, 'updatePaginationDetails').and.stub();
    
        // when
        underTest.setGroupedCustomCreatives();
    
        // then
        expect( underTest.createGroup ).toHaveBeenCalledWith(3);
        expect( underTest.updatePaginationDetails ).toHaveBeenCalledWith(3);
    } );
    
    it('Method generate SHOULD generate custom creative WHEN have any input parameter is valid', () => {
        // given
        const customCreative:CustomCreative = new CustomCreative();
        const customCreatives: CustomCreative[] = [];
        spyOn( mockCreativeService, 'generateCustomCreative' ).and.returnValue( Observable.of({ 'isStatusOk': true, 'data': [customCreative]}));
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue(Observable.of(customCreatives));
        spyOn( underTest, 'setGroupedCustomCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();
    
        // when
        underTest.generate(customCreative);
    
        // then
        expect( underTest.customCreatives ).not.toBeNull();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setGroupedCustomCreatives ).toHaveBeenCalled( );
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled( );
    } );
    
    it( 'Method goToPreviousPage SHOULD set correct values WHEN previous page is available and called', () => {
        // given
        underTest.pageIndex = 2;
        underTest.creativeStartIndex = 15;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();
    
        // when
        underTest.goToPreviousPage();
    
        // then
        Assert.assertSame( underTest.pageIndex, 1 );
        Assert.assertSame( underTest.creativeEndIndex, 14 );
        Assert.assertSame( underTest.creativeStartIndex, 0 );
        expect( underTest.closeAllCreatives ).toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled();
    });
    
    it( 'Method goToPreviousPage SHOULD notupdate any values WHEN previous page is not available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.creativeStartIndex = 0;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();
    
        // when
        underTest.goToPreviousPage();
    
        // then
        Assert.assertSame( underTest.pageIndex, 1 );
        Assert.assertSame( underTest.creativeStartIndex, 0 );
        expect( underTest.closeAllCreatives ).not.toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).not.toHaveBeenCalled();
    });
    
    it( 'Method goToNextPage SHOULD set correct values WHEN next page is available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.totalCreativeCount = 30;
        underTest.creativeEndIndex = 14;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();
    
        // when
        underTest.goToNextPage();
    
        // then
        Assert.assertSame( underTest.pageIndex, 2 );
        Assert.assertSame( underTest.creativeEndIndex, 29 );
        Assert.assertSame( underTest.creativeStartIndex, 15 );
        expect( underTest.closeAllCreatives ).toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled();
    });
    
    it( 'Method goToNextPage SHOULD set correct values WHEN next page is not available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.totalCreativeCount = 15;
        underTest.creativeEndIndex = 15;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();
    
        // when
        underTest.goToNextPage();
    
        // then
        Assert.assertSame( underTest.pageIndex, 1 );
        Assert.assertSame( underTest.creativeEndIndex, 15 );
        Assert.assertSame( underTest.creativeStartIndex, 1 );
        expect( underTest.closeAllCreatives ).not.toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).not.toHaveBeenCalled();
    });
    
    it('Method isCustomCreativeVisibleForPaging SHOULD return true WHEN the index is in between display creatives ', () => {
        // given
        underTest.pageIndex = 1;
    
        // when
        let actual = underTest.isCustomCreativeVisibleForPaging(1);
    
        // then
        expect(actual).toBeTruthy();
    } );
    
    it('Method isCustomCreativeVisibleForPaging SHOULD return true WHEN the index is not in between display creatives ', () => {
        // given
        underTest.pageIndex = 1;
    
        // when
        let actual = underTest.isCustomCreativeVisibleForPaging(15);
    
        // then
        expect(actual).toBeFalsy();
    } );
    
    it( 'Method localizePaginationMessage SHOULD return correct message WHEN called ', () => {
        // given
        underTest.pageIndex = 1;
        underTest.localizedPaginationMessage = "";
        underTest.creativeStartIndex = 1;
        underTest.creativeEndIndex = 15
        underTest.totalCreativeCount = 30;
        const expected: String = "message";
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of(expected) );
    
        // when
        underTest.localizePaginationMessage();
    
        // then
        expect( underTest.localizedPaginationMessage ).toEqual( expected );
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalled();
    });
    
    function initSubIds(): Array<SubId> {
        return Array(
            { "label": "", "name": "name1", "value": "value1" },
            { "label": "", "name": "name2", "value": "value2" },
            { "label": "", "name": "name3", "value": "value3" },
            { "label": "", "name": "name1", "value": "value1" }
        );
}
} );