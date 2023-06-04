import { localStorageName, LocalStorageService, QuickLink, } from '../../../../../app';
import { inject, TestBed } from '@angular/core/testing';
import {
    AffiliateLinkComponent
} from '../../../../../app/shared/components/affiliation-link-urls/affiliate-link/affiliate-link.component';

class MockLocalStorageService {
    setItem( key: string, value: string ) {
    }

    getStringItem( key: string ): string {
        return '';
    }
}


describe( 'AffiliateLinkComponent Test', () => {

    let underTest: AffiliateLinkComponent;
    const mockLocalStorageService = new MockLocalStorageService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: LocalStorageService, useValue: mockLocalStorageService },
            ]
        } );
    } );

    beforeEach( inject( [LocalStorageService],
        ( localStorageService: LocalStorageService ) => {
            underTest = new AffiliateLinkComponent( localStorageService );
            underTest.item = new QuickLink();
        }
    ) );

    it('Method ngOnInit SHOULD initialize component properties correctly WHEN called', () => {
        // given
        const affiliateLink = 'https://test.com?subIds=1';
        const urlWithoutSubIds = 'https://test.com';
        underTest.item = new QuickLink(affiliateLink);
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(JSON.stringify([affiliateLink]));

        const expectedSubIds = 'subIds=1';
        const expectedUrlWithoutSubIds = urlWithoutSubIds;
        const expectedUrlsShowing = [affiliateLink];
        const expectedIsShowSubIds = true;
        const expectedToggleSubIdsVisibleText = 'Hide Sub ID';
        const expectedResultUrl = affiliateLink;

        // When
        underTest.ngOnInit();

        // then
        expect(underTest.subIds).toBe(expectedSubIds);
        expect(underTest.urlWithoutSubIds).toBe(expectedUrlWithoutSubIds);
        expect(underTest.urlsShowing).toEqual(expectedUrlsShowing);
        expect(underTest.isShowSubIds).toBe(expectedIsShowSubIds);
        expect(underTest.toggleSubIdsVisibleText).toBe(expectedToggleSubIdsVisibleText);
        expect(underTest.resultUrl).toBe(expectedResultUrl);
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith('urlsShowing');
    });

    it( 'Method onCopy SHOULD emit the correct event WHEN onCopy is called', () => {
        // given
        const isCopied = true;
        const affiliateLink = 'https://test.com?subIds=1';
        const expectedEvent = { isCopied: true, affiliateLink };
        let emittedEvent: any;
        underTest.copyAffiliateLink.subscribe((event: any) => {
            emittedEvent = event;
        });

        // When
        underTest.onCopy(isCopied, affiliateLink);

        // Then
        expect(emittedEvent).toEqual(expectedEvent);
    });


    it( 'Method share SHOULD emit the affiliateLink WHEN share is called', () => {
        // given
        const affiliateLink = 'https://test.com?subIds=1';
        let emittedLink: string;
        underTest.shareAffiliateLink.subscribe((link: string) => {
            emittedLink = link;
        });

        // when
        underTest.share(affiliateLink);

        // then
        expect(emittedLink).toBe(affiliateLink);
    } );

    it('Method toggle SHOULD toggle isShowSubIds and update resultUrl WHEN subIds is not null', () => {
        // given
        const affiliateLink = 'https://test.com?subIds=1';
        underTest.item = new QuickLink(affiliateLink);
        underTest.isShowSubIds = false;
        underTest.subIds = 'subIds=1';
        underTest.item.affiliateLink = affiliateLink;
        underTest.urlWithoutSubIds = 'https://test.com';
        underTest.urlsShowing = [];

        spyOn(mockLocalStorageService, 'setItem');
        const expectedUrlsShowing = [affiliateLink];
        const expectedResultUrl = affiliateLink;
        const expectedToggleSubIdsVisibleText = 'Hide Sub ID';

        // when
        underTest.toggle();

        // then
        expect(underTest.isShowSubIds).toBe(true);
        expect(underTest.urlsShowing).toEqual(expectedUrlsShowing);
        expect(mockLocalStorageService.setItem).toHaveBeenCalledWith(localStorageName.urlsShowing, JSON.stringify(expectedUrlsShowing));
        expect(underTest.resultUrl).toBe(expectedResultUrl);
        expect(underTest.toggleSubIdsVisibleText).toBe(expectedToggleSubIdsVisibleText);
    });

    it('Method toggle SHOULD update resultUrl when subIds is null', () => {
        // given
        underTest.isShowSubIds = false;
        underTest.subIds = null;
        underTest.urlWithoutSubIds = 'https://test.com';
        const expectedToggleSubIdsVisibleText = 'Hide Sub ID';

        // when
        underTest.toggle();

        // then
        expect(underTest.resultUrl).toBe('https://test.com');
        expect(underTest.toggleSubIdsVisibleText).toBe(expectedToggleSubIdsVisibleText);
    });
});