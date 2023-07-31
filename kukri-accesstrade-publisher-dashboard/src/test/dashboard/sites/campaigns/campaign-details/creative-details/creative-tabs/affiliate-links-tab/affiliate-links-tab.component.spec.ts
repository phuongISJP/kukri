import { TestBed, inject } from '@angular/core/testing';
import { CreativeLinks, SubId } from 'src/app/shared/models';
import { AffiliateLinksTabComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/creative-details/creative-tabs/affiliate-links-tab/affiliate-links-tab.component';
import { LocalStorageService } from "../../../../../../../../app";

class MockLocalStorageService {
    setItem( key: string, value: string ) {
    }

    getStringItem( key: string ): string {
        return '';
    }
}
describe( 'AffiliateLinksTabComponent Test', () => {
    let underTest: AffiliateLinksTabComponent;
    const mockLocalStorageService = new MockLocalStorageService();

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [
                { provide: LocalStorageService, useValue: mockLocalStorageService },
            ]
        });
    } );

    beforeEach(
        inject( [LocalStorageService], ( localStorageService ) => {
            underTest = new AffiliateLinksTabComponent(
                localStorageService
            );
        } )
    );

    it('Method ngOnInit SHOULD call method WHEN called', () => {
        // given
        const creative: CreativeLinks = new CreativeLinks();
        underTest.creative = creative;
        const subIdsString = '[{"name":"subId1","value":"subId1"}]';
        spyOn( mockLocalStorageService, 'getStringItem' ).withArgs('subIds').and.returnValue( subIdsString );
        spyOn( underTest, 'createCustomCreative' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( 'subIds' );
        expect( underTest.subIds).toEqual( JSON.parse( subIdsString ) );
        expect( underTest.createCustomCreative ).toHaveBeenCalledWith( creative );
    } );

    it('Method createCustomCreative SHOULD set correct data WHEN called', () => {
        // given
        const affiliateLink: string = 'affiliateLink';
        const imageLink: string = 'imageLink';
        const trackingTemplate: string = 'trackingTemplate';
        const finalUrl: string = 'finalUrl';
        const creative: CreativeLinks = new CreativeLinks();
        creative.affiliateLink = affiliateLink;
        creative.imageLink = imageLink;
        creative.isGoogleAdsUrlsVisible = true;
        creative.trackingTemplate = trackingTemplate;
        creative.finalUrl = finalUrl;

        // when
        underTest.createCustomCreative( creative );

        // then
        expect( underTest.creativeLinks ).not.toBeNull();
        expect( underTest.creativeLinks.affiliateLink ).toBe( affiliateLink );
        expect( underTest.creativeLinks.imageLink ).toBe( imageLink );
        expect( underTest.creativeLinks.isGoogleAdsUrlsVisible ).toBeTruthy();
        expect( underTest.creativeLinks.trackingTemplate ).toBe( trackingTemplate );
        expect( underTest.creativeLinks.finalUrl ).toBe( finalUrl );
    } );
} );
