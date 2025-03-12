import {
    Campaign,
    LatestCampaignsComponent,
} from '../../../../app';
import { TestBed } from "@angular/core/testing";
import { Observable } from "rxjs";
import { Store } from "@ngrx/store";

class MockStore {
    select(): Observable<any> {
        return null
    }
}

describe( 'LatestCampaignsComponent Test: ', () => {
    let underTest: LatestCampaignsComponent;
    const mockStore = new MockStore()
    const mockCampaigns: Campaign[] = [
        new Campaign( 1, 'name1' ),
        new Campaign( 2, 'name2' ),
        new Campaign( 3, 'name3' ),
        new Campaign( 4, 'name4' ),
        new Campaign( 5, 'name5' ),
        new Campaign( 6, 'name6' ),
        new Campaign( 7, 'name7' ),
        new Campaign( 8, 'name8' ),
        new Campaign( 9, 'name9' ),
        new Campaign( 10, 'name10' ),
        new Campaign( 11, 'name11' ),
        new Campaign( 12, 'name12' ),
        new Campaign( 13, 'name13' ),
        new Campaign( 14, 'name14' ),
        new Campaign( 15, 'name15' )
    ];

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: Store, useValue: mockStore },
            ]
        });

        const store = TestBed.inject(Store);
        underTest = new LatestCampaignsComponent(store);
    });

    it( 'Method splitArrayIntoColumns SHOULD split campaigns into columns WHEN called', () => {
        // given
        underTest.campaigns = mockCampaigns;
        underTest.columns = 2;
        underTest.maxItemsPerColumn = 3;

        // when
        underTest.splitArrayIntoColumns();

        // then
        expect( underTest.campaignsPages.length ).toBe( 3 );
        expect( underTest.campaignsPages[0].length ).toBe( 2 );
        expect( underTest.campaignsPages[1].length ).toBe( 2 );
        expect( underTest.campaignsPages[2].length ).toBe( 2 );
    } );

    it( 'Method splitArrayIntoColumns SHOULD set totalPages value WHEN called', () => {
        // given
        underTest.campaigns = mockCampaigns;
        underTest.columns = 2;
        underTest.maxItemsPerColumn = 3;

        // when
        underTest.splitArrayIntoColumns();

        // then
        expect( underTest.totalPages ).toBe( 3 );
    } );

    it( 'Method splitArrayIntoColumns SHOULD set currentPageItems value WHEN called', () => {
        // given
        underTest.campaigns = mockCampaigns;
        underTest.columns = 2;
        underTest.maxItemsPerColumn = 3;

        // when
        underTest.splitArrayIntoColumns();

        // then
        expect( underTest.currentPageItems ).toEqual( underTest.campaignsPages[0] );
    } );

    it( 'Method ngOnChanges SHOULD call splitArrayIntoColumns WHEN campaigns changed', () => {
        // given
        spyOn( underTest, 'splitArrayIntoColumns' ).and.stub();
        const changes: any = { campaigns: { currentValue: mockCampaigns } };

        // when
        underTest.ngOnChanges( changes );

        // then
        expect( underTest.splitArrayIntoColumns ).toHaveBeenCalled();
    } );

    it( 'Method ngOnChanges SHOULD call splitArrayIntoColumns WHEN columns changed', () => {
        // given
        spyOn( underTest, 'splitArrayIntoColumns' ).and.stub();
        const changes: any = { columns: { currentValue: 3 } };

        // when
        underTest.ngOnChanges( changes );

        // then
        expect( underTest.splitArrayIntoColumns ).toHaveBeenCalled();
    } );

    it( 'Method onPageChange SHOULD set currentPageItems value WHEN called', () => {
        // given
        underTest.campaignsPages = [
            [
                [new Campaign( 1, 'name1' ), new Campaign( 2, 'name2' )],
                [new Campaign( 3, 'name3' ), new Campaign( 4, 'name4' )]
            ],
            [
                [new Campaign( 5, 'name5' ), new Campaign( 6, 'name6' )],
                [new Campaign( 7, 'name7' ), new Campaign( 8, 'name8' )]
            ],
            [
                [new Campaign( 9, 'name9' ), new Campaign( 10, 'name10' )],
                [new Campaign( 11, 'name11' ), new Campaign( 12, 'name12' )]
            ]
        ];
        const pageIndex = 1;

        // when
        underTest.onPageChange( pageIndex );

        // then
        expect( underTest.currentPageItems ).toEqual( underTest.campaignsPages[pageIndex] );
    } );
} );
