import { inject, TestBed } from '@angular/core/testing';
import {
    AlertService,
    BonusService,
    BonusSettingDetails,
    SharedFunctions,
    SiteIdsComponent
} from '../../../../../app';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';

class MockBonusService {
    getBonusSettingDetails( bonusSettingId: number ): Observable<BonusSettingDetails> {
        return of();
    }
}

class MockRouter {
}

class MockActivatedRoute {
    queryParams = of();
}

class MockAlertService {
    showError() {
    }
}

class MockSharedFunctions {
    splitArrayIntoChunks() {
    }
}

const mockBonusSettingDetails: BonusSettingDetails = {
    bonusSettingId: 123,
    bonusType: 'CONVERSION',
    campaignId: 342,
    campaignName: 'Test Campaign',
    siteIds: [
        31232,
        3123,
        12312,
        312,
        1323,
        12
    ],
    fromDate: '2024-10-16 00:00:00',
    toDate: '2024-10-16 23:59:59',
    paymentBy: 'MERCHANT',
    bonusOn: 'PUBLISHER_REWARD_APPROVED',
    budgetCap: 700000,
    calculationType: 'PERCENTAGE',
    status: true,
    settings: [
        {
            bonusSettingDetailsId: 11,
            greaterThanEqual: 11,
            lessThan: 0,
            publisherBonus: 11,
            atBonus: 11,
            merchantAgentBonus: 11,
            publisherAgentBonus: 11
        }
    ]
};

describe( 'SiteIdsComponent Test', () => {
    let underTest: SiteIdsComponent;
    const mockBonusService = new MockBonusService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockAlertService = new MockAlertService();
    const mockSharedFunctions = new MockSharedFunctions();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: BonusService, useValue: mockBonusService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: AlertService, useValue: mockAlertService },
                { provide: SharedFunctions, useValue: mockSharedFunctions }
            ]
        } );
    } );

    beforeEach( inject( [BonusService, Router, ActivatedRoute, AlertService, SharedFunctions],
        ( bonusService: BonusService,
          router: Router,
          activatedRoute: ActivatedRoute,
          alertService: AlertService,
          fn: SharedFunctions
        ) => {
            underTest = new SiteIdsComponent( bonusService, router, activatedRoute, alertService, fn );
        } ) );

    it( 'Method ngOnInit SHOULD set bonusSettingId and call getBonusSettingDataDetails WHEN bonusSettingId is present in queryParams', () => {
        // given
        const params = { bonusSettingId: 123 };
        spyOn( mockActivatedRoute.queryParams, 'subscribe' ).and.callFake( ( callback ) => callback( params ) );
        spyOn( underTest, 'getBonusSettingDataDetails' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.bonusSettingId ).toBe( 123 );
        expect( underTest.getBonusSettingDataDetails ).toHaveBeenCalledWith( 123 );
    } );

    it( 'Method ngOnInit SHOULD set bonusSettingId to undefined and not call getBonusSettingDataDetails WHEN bonusSettingId is not present in queryParams', () => {
        // given
        const params = {};
        spyOn( mockActivatedRoute.queryParams, 'subscribe' ).and.callFake( ( callback ) => callback( params ) );
        spyOn( underTest, 'getBonusSettingDataDetails' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.bonusSettingId ).toBeUndefined();
        expect( underTest.getBonusSettingDataDetails ).not.toHaveBeenCalled();
    } );

    it( 'Method getBonusSettingDataDetails SHOULD set correct states and group items WHEN data is retrieved successfully', () => {
        // given
        const mockResponse: BonusSettingDetails = {
            ...mockBonusSettingDetails,
            siteIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        };
        spyOn( mockBonusService, 'getBonusSettingDetails' ).and.returnValue( of( mockResponse ) );
        spyOn( mockSharedFunctions, 'splitArrayIntoChunks' ).and.returnValue( [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]] );
        spyOn( underTest, 'groupItems' ).and.stub();

        // when
        underTest.getBonusSettingDataDetails( 123 );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.siteIds ).toEqual( [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] );
        expect( underTest.totalItems ).toBe( 10 );
        expect( underTest.idsData ).toEqual( [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]] );
        expect( underTest.currentPageData ).toEqual( [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] );
        expect( underTest.groupItems ).toHaveBeenCalled();
        expect( underTest.fromItem ).toBe( 1 );
        expect( underTest.toItem ).toBe( 120 );
        expect( underTest.campaignName ).toBe( 'Test Campaign' );
    } );

    it( 'Method getBonusSettingDataDetails SHOULD set isLoading to false and show error WHEN an error occurs', () => {
        // given
        const mockError = { error: { errorMessage: 'Error message' } };
        spyOn( mockBonusService, 'getBonusSettingDetails' ).and.returnValue( throwError( mockError ) );
        spyOn( mockAlertService, 'showError' ).and.stub();

        // when
        underTest.getBonusSettingDataDetails( 123 );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockAlertService.showError ).toHaveBeenCalledWith( 'Error message' );
    } );

    it( 'Method getBonusSettingDataDetails SHOULD handle empty siteIds correctly', () => {
        // given
        const mockResponse: BonusSettingDetails = {
            ...mockBonusSettingDetails,
            siteIds: []
        };
        spyOn( mockBonusService, 'getBonusSettingDetails' ).and.returnValue( of( mockResponse ) );
        spyOn( mockSharedFunctions, 'splitArrayIntoChunks' ).and.returnValue( [] );
        spyOn( underTest, 'groupItems' ).and.stub();

        // when
        underTest.getBonusSettingDataDetails( 123 );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.siteIds ).toEqual( [] );
        expect( underTest.totalItems ).toBe( 0 );
        expect( underTest.idsData ).toEqual( [] );
        expect( underTest.currentPageData ).toEqual( [] );
        expect( underTest.groupItems ).not.toHaveBeenCalled();
        expect( underTest.fromItem ).toBe( 1 );
        expect( underTest.toItem ).toBe( 10 );
    } );

    it( 'Method pageChanged SHOULD update currentPageData and group items correctly', () => {
        // given
        underTest.idsData = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
        spyOn( underTest, 'groupItems' ).and.stub();

        // when
        underTest.pageChanged( { currentPage: 2 } );

        // then
        expect( underTest.currentPageData ).toEqual( [4, 5, 6] );
        expect( underTest.groupItems ).toHaveBeenCalled();
        expect( underTest.fromItem ).toBe( 121 );
        expect( underTest.toItem ).toBe( 0 );
    } );

    it( 'Method pageChanged SHOULD set toItem to totalItems WHEN toItem exceeds totalItems', () => {
        // given
        underTest.idsData = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
        underTest.totalItems = 8;

        // when
        underTest.pageChanged( { currentPage: 3 } );

        // then
        expect( underTest.toItem ).toBe( 8 );
    } );

    it( 'Method groupItems SHOULD group currentPageData correctly', () => {
        // given
        underTest.currentPageData = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        underTest.itemsPerRow = 3;

        // when
        underTest.groupItems();

        // then
        expect( underTest.tableDataGroup ).toEqual( [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10]] );
    } );

    it( 'Method groupItems SHOULD set tableDataGroup to empty array WHEN currentPageData is empty', () => {
        // given
        underTest.currentPageData = [];

        // when
        underTest.groupItems();

        // then
        expect( underTest.tableDataGroup ).toEqual( [] );
    } );

    it( 'Method setKeyword SHOULD push new keyword to keyWordSearch', () => {
        // given
        spyOn( underTest.keyWordSearch, 'next' ).and.stub();

        // when
        underTest.setKeyword( 'test' );

        // then
        expect( underTest.keyWordSearch.next ).toHaveBeenCalledWith( 'test' );
    } );

    it( 'Method clearKeyword SHOULD reset value and push empty string to keyWordSearch', () => {
        // given
        spyOn( underTest.keyWordSearch, 'next' ).and.stub();

        // when
        underTest.clearKeyword();

        // then
        expect( underTest.value ).toBe( '' );
        expect( underTest.keyWordSearch.next ).toHaveBeenCalledWith( '' );
    } );
} );
