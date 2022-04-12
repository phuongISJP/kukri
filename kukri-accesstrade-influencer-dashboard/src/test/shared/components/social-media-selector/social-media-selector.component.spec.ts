import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Observable } from 'rxjs';
import {
    Site,
    SiteService,
    SocialMediaSelectorComponent,
    socialMediaType,
} from '../../../../app';

class MockSiteService {
    getCurrentSiteId(): string { return null };
    listSites(): Site[] { return null };
};

describe( 'SocialMediaSelectorComponent', () => {
    let underTest: SocialMediaSelectorComponent;
    const mockSiteService = new MockSiteService();
    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
            ]
        });
    });

    beforeEach( inject( [SiteService],
        ( siteService: SiteService ) => {
            underTest = new SocialMediaSelectorComponent( siteService );
        }) );

    it( 'Method ngOnInit SHOULD call set site method and site id WHEN defualt site id is undefined', fakeAsync(() => {
        // given
        const expectedSites = [ new Site() ];
        spyOn( underTest, 'setSite' ).and.stub();
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( expectedSites ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( '10' );

        // when
        underTest.ngOnInit();
        tick(50);

        // then
        expect( underTest.setSite ).toHaveBeenCalledWith( expectedSites );
        expect( underTest.siteId ).toEqual( '10' );
    }));

    it( 'Method ngOnInit SHOULD call set site method and site id WHEN give default site id', fakeAsync(() => {
        // given
        const expectedSites = [ new Site() ];
        spyOn( underTest, 'setSite' ).and.stub();
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( expectedSites ) );
        underTest.defaultSiteId = '15';

        // when
        underTest.ngOnInit();
        tick(50);

        // then
        expect( underTest.setSite ).toHaveBeenCalledWith( expectedSites );
        expect( underTest.siteId ).toEqual( '15' );
        expect( underTest.selectedSite ).toEqual( new Site( 0, 'All' ) );
    }));

    it( 'Method setSite SHOULD correct site data WHEN called', () => {
        // given
        underTest.siteId = "12";
        let site1: Site = createSite(68390, "test2", "url2", socialMediaType.facebook);
        let site2: Site = createSite(68391, "test1", "url1", socialMediaType.facebook);
        let site3: Site = createSite(12, "test3", "url3", socialMediaType.other);
        let site4: Site = createSite(68392, "test4", "url4", socialMediaType.youtube);
        const sites = [ site1, site2, site3, site4 ];
        let expectedSites: Map<string, Site[]> = new Map();
        expectedSites.set( socialMediaType.facebook, [ site2, site1 ] );
        expectedSites.set( socialMediaType.youtube, [ site4 ] );
        expectedSites.set( socialMediaType.other, [ site3 ] );

        // when
        underTest.setSite( sites );

        // then
        expect( underTest.selectedSite ).toBe( site3 );
        expect( underTest.sites ).toEqual( expectedSites );
    });

    it( 'Method getOtherName SHOULD return correct shorten name WHEN given selected site', () => {
        // given
        let site: Site = new Site();
        site.name = 'Test   Interspace accesstrade';
        underTest.selectedSite = site;

        // when
        const actual = underTest.getOtherName();

        // then
        expect( actual ).toBe( 'TIA' );
    });

    it( 'Method getOtherName SHOULD return correct shorten name WHEN given no selected site', () => {
        // when
        const actual = underTest.getOtherName();

        // then
        expect( actual ).toBe( '' );
    });

    function createSite(id: number, name: string, url: string, socialMediaType: string): Site {
        let site: Site = new Site();
        site.id = id;
        site.name = name;
        site.url = url;
        site.socialMediaType = socialMediaType;
        return site;
    }
});
