import { inject, TestBed } from '@angular/core/testing';
import {
    ApiService,
    LocalizationService,
    SiteService,
    SmartLinkTagKeyDetailsModel,
    Site,
    siteStatus,
    localStorageName
} from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getDataAndExtractDataWithoutJwt(): Observable<any> {
        return of( null );
    }

    getData(): Observable<any> {
        return of( null );
    }
}

export class MockLocalizationService {
}

describe( 'SiteService Test', () => {
    let underTest: SiteService;
    const mockApiService = new MockApiService();
    const mockLocalizationService = new MockLocalizationService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [SiteService,
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalizationService, useValue: mockLocalizationService }],
            } );
        } );

    beforeEach( inject( [SiteService], (
        siteService: SiteService ) => {
        underTest = siteService;
    } ) );

    it( 'Method getSmartLinkTagKey SHOULD return correct value WHEN called', () => {
        // given
        const siteId: number = 123;
        const url: string = `/v1/publishers/me/sites/${siteId}/smart-link-tag-key`;
        const expected = new SmartLinkTagKeyDetailsModel();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getSmartLinkTagKey( siteId );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url);
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );

    it( 'Method generateSmartLinkTagKey SHOULD return correct value WHEN called', () => {
        // given
        const siteId: number = 123;
        const url: string = `/v1/publishers/me/sites/${siteId}/generate-smart-link-tag-key`;
        const expected = new SmartLinkTagKeyDetailsModel();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.generateSmartLinkTagKey( siteId );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url);
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );

    it( 'Method isAccessibleUrl SHOULD return correct value WHEN called', () => {
        // given
        const url: string = '/accessible/site/url?siteUrl=';
        const siteUrl = "www.test.com";
        const expected = true;
        spyOn( mockApiService, 'getDataAndExtractDataWithoutJwt' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.isAccessibleUrl( siteUrl );

        // then
        expect( mockApiService.getDataAndExtractDataWithoutJwt ).toHaveBeenCalledWith( url + siteUrl );
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );

    it('Method getCurrentSiteId SHOULD return stored site ID WHEN localStorage has currentSiteId', () => {
        // given
        localStorage.clear();
        underTest.setSites([]);
        const expectedSiteId = 123;
        localStorage.setItem(localStorageName.currentSiteId, expectedSiteId.toString());

        // when
        const actual = underTest.getCurrentSiteId();

        // then
        expect(actual).toBe(expectedSiteId);
    });

    it('Method getCurrentSiteId SHOULD return 0 WHEN localStorage is empty and no sites available', () => {
        // given
        localStorage.clear();
        const emptySites: Site[] = [];
        underTest.setSites(emptySites);

        // when
        const actual = underTest.getCurrentSiteId();

        // then
        expect(actual).toBe(0);
    });

    it('Method getCurrentSiteId SHOULD return first approved site ID and set localStorage WHEN localStorage is empty but approved sites exist', () => {
        // given
        localStorage.clear();
        const site1 = new Site();
        site1.id = 1;
        site1.status = siteStatus.reviewing;

        const site2 = new Site();
        site2.id = 2;
        site2.status = siteStatus.approved;

        const site3 = new Site();
        site3.id = 3;
        site3.status = siteStatus.approved;

        const sites: Site[] = [site1, site2, site3];
        underTest.setSites(sites);

        // when
        const actual = underTest.getCurrentSiteId();

        // then
        expect(actual).toBe(2);
        expect(localStorage.getItem(localStorageName.currentSiteId)).toBe('2');
    });

    it('Method getCurrentSiteId SHOULD return 0 WHEN localStorage is empty and no approved sites exist', () => {
        // given
        localStorage.clear();
        const site1 = new Site();
        site1.id = 1;
        site1.status = siteStatus.reviewing;

        const site2 = new Site();
        site2.id = 2;
        site2.status = siteStatus.rejected;

        const sites: Site[] = [site1, site2];
        underTest.setSites(sites);

        // when
        const actual = underTest.getCurrentSiteId();

        // then
        expect(actual).toBe(0);
        expect(localStorage.getItem(localStorageName.currentSiteId)).toBeNull();
    });

    it('Method getCurrentSiteId SHOULD handle null sites gracefully WHEN called', () => {
        // given
        localStorage.clear();
        underTest.setSites(null as any);

        // when
        const actual = underTest.getCurrentSiteId();

        // then
        expect(actual).toBe(0);
    });

    it('Method setSites SHOULD update sites BehaviorSubject and sitesIsEmpty WHEN called with non-empty array', () => {
        // given
        const site1 = new Site();
        site1.id = 1;
        const sites: Site[] = [site1];

        // when
        underTest.setSites(sites);

        // then
        underTest.currentSites.subscribe(currentSites => {
            expect(currentSites).toEqual(sites);
        });
        underTest.sitesIsEmpty$.subscribe(isEmpty => {
            expect(isEmpty).toBe(false);
        });
    });

    it('Method setSites SHOULD update sites BehaviorSubject and sitesIsEmpty WHEN called with empty array', () => {
        // given
        const sites: Site[] = [];

        // when
        underTest.setSites(sites);

        // then
        underTest.currentSites.subscribe(currentSites => {
            expect(currentSites).toEqual(sites);
        });
        underTest.sitesIsEmpty$.subscribe(isEmpty => {
            expect(isEmpty).toBe(true);
        });
    });
} );
