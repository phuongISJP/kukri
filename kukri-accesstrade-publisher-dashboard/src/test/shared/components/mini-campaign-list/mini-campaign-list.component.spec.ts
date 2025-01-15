import { Campaign, MiniCampaignListComponent } from '../../../../app';

describe( 'MiniCampaignListComponent Test: ', () => {
    let underTest: MiniCampaignListComponent;

    beforeEach(() => {
        underTest = new MiniCampaignListComponent();
    } );

    it( 'Method ngOnChanges SHOULD set isShowSeeAll value true WHEN campaigns length greater than maxItems', () => {
        // given
        underTest.campaigns = [
            new Campaign( 1, 'name1' ),
            new Campaign( 2, 'name2' ),
            new Campaign( 3, 'name3' )
        ];
        underTest.maxItems = 2;

        // when
        underTest.ngOnChanges( { campaigns: { currentValue: underTest.campaigns } } as any );

        // then
        expect( underTest.isShowSeeAll ).toBeTruthy();
    } );

    it( 'Method ngOnChanges SHOULD set isShowSeeAll value false WHEN campaigns length less than maxItems', () => {
        // given
        underTest.campaigns = [
            new Campaign( 1, 'name1' ),
            new Campaign( 2, 'name2' )
        ];
        underTest.maxItems = 3;

        // when
        underTest.ngOnChanges( { campaigns: { currentValue: underTest.campaigns } } as any );

        // then
        expect( underTest.isShowSeeAll ).toBeFalsy();
    } );
} );
