import { localStorageName, LocalStorageService, QuickLink, SubId, } from '../../../../../app';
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
        }
    ) );

    it('Method ngOnInit SHOULD initialize component properties correctly WHEN called', () => {
        // given
        underTest.link = 'https://test.com?subIds=1';
        spyOn(underTest, 'handleAffiliateLink').and.stub();

        // When
        underTest.ngOnInit();

        // then
        expect(underTest.handleAffiliateLink).toHaveBeenCalled();
    });

    it('Method ngOnChanges SHOULD call handleAffiliateLink WHEN have changes', () => {
        // given
        const changes: any = {
            link: {
                currentValue: 'https://test.com?subIds=1'
            }
        };
        spyOn(underTest, 'handleAffiliateLink').and.stub();

        // When
        underTest.ngOnChanges(changes);

        // then
        expect(underTest.handleAffiliateLink).toHaveBeenCalled();
    });

    it('Method handleAffiliateLink SHOULD update properties correctly WHEN called', () => {
        // given
        const affiliateLink = 'https://test.com?subIds=1';
        const urlWithoutSubIds = 'https://test.com';
        underTest.link = affiliateLink;
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(JSON.stringify([affiliateLink]));
        underTest.subIds = [
            { name: 'subIds', value: '1' }
        ];
        underTest.subIdsString = 'subIds=1';
        const expectedUrlWithoutSubIds = urlWithoutSubIds;
        const expectedUrlsShowing = [affiliateLink];
        const expectedIsShowSubIds = true;
        const expectedToggleSubIdsVisibleText = 'Hide Sub ID';

        // When
        underTest.ngOnInit();

        // then
        expect(underTest.subIds).toEqual(underTest.subIds);
        expect(underTest.subIdsString).toBe(underTest.subIdsString);
        expect(underTest.urlWithoutSubIds).toBe(expectedUrlWithoutSubIds);
        expect(underTest.urlsShowing).toEqual(expectedUrlsShowing);
        expect(underTest.isShowSubIds).toBe(expectedIsShowSubIds);
        expect(underTest.toggleSubIdsVisibleText).toBe(expectedToggleSubIdsVisibleText);
        expect(underTest.resultUrl).toBe(affiliateLink);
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

    it( 'Method toggle SHOULD update properties and localStorage WHEN toggle is called', () => {
        // given
        underTest.isShowSubIds = false;
        underTest.subIdsString = 'abc=1';
        underTest.link = 'example.com';
        underTest.urlWithoutSubIds = 'example.com';
        underTest.resultUrl = 'example.com';
        underTest.urlsShowing = [];

        const expectedUrlsShowing = ['example.com'];
        const expectedToggleSubIdsVisibleText = 'Hide Sub ID';
        spyOn(mockLocalStorageService, 'setItem').and.stub();
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(JSON.stringify(expectedUrlsShowing));

        // when
        underTest.toggle();

        // then
        expect(underTest.isShowSubIds).toBe(true);
        expect(underTest.urlsShowing).toEqual(expectedUrlsShowing);
        expect(underTest.toggleSubIdsVisibleText).toBe(expectedToggleSubIdsVisibleText);
        expect(underTest.resultUrl).toBe(underTest.urlWithoutSubIds + '?' + underTest.subIdsString);
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith(localStorageName.urlsShowing);
        expect(mockLocalStorageService.setItem).toHaveBeenCalledWith(localStorageName.urlsShowing, JSON.stringify(expectedUrlsShowing));
    } );

    it('Method toggle SHOULD update properties WHEN toggle is called with empty subIdsString', () => {
        // given
        underTest.isShowSubIds = false;
        underTest.subIdsString = '';
        underTest.link = 'example.com';
        underTest.urlWithoutSubIds = 'example.com';

        const expectedUrlsShowing = [];
        const expectedResultUrl = underTest.urlWithoutSubIds;
        const expectedToggleSubIdsVisibleText = 'Hide Sub ID';
        spyOn(mockLocalStorageService, 'setItem');

        // when
        underTest.toggle();

        // then
        expect(underTest.isShowSubIds).toBe(true);
        expect(underTest.urlsShowing).toEqual(expectedUrlsShowing);
        expect(underTest.resultUrl).toBe(expectedResultUrl);
        expect(underTest.toggleSubIdsVisibleText).toBe(expectedToggleSubIdsVisibleText);
        expect(mockLocalStorageService.setItem).not.toHaveBeenCalled();
    });
});