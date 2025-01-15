import { BehaviorSubject, Observable, of } from 'rxjs';
import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Params } from '@angular/router';
import { DeviceService, Item, Site, SiteService } from '../../../../../app';
import { PropertyDetailsComponent } from '../../../../../app/dashboard/account-settings/sites/property-details/property-details.component';
import { Store } from '@ngrx/store';
import { PropertiesState } from '../../../../../app/store/states/properties.state';
import { MatDialog } from '@angular/material/dialog';
import { resetUpsertError } from '../../../../../app/store/actions/properties.actions';
import {
    SavePropertyDialogComponent
} from '../../../../../app/dashboard/account-settings/sites/save-property-dialog/save-property-dialog.component';
import { MatDialogRef } from '@angular/material';


class MockSiteService {
    siteDetails = new BehaviorSubject<Site>( null );
    siteDetails$ = this.siteDetails.asObservable();

    getSite(): Observable<any> {
        return Observable.of( null );
    }

}

class MockActivatedRoute {
    params: Observable<Params> = null;
};

class MockStore {
    select() {
        return Observable.of( null );
    }

    dispatch() {
    }
}

class MockMatDialogRef {
    afterClosed() {
        return Observable.of( null );
    }
}

class MockMatDialog {
    open( component: any, config: any ) {
        return new MockMatDialogRef();
    }
}

class MockDeviceService {
    isMobile = new BehaviorSubject<boolean>( false );
    isMobile$ = this.isMobile.asObservable();
}

describe( 'PropertyDetailsComponent Test', () => {
    let underTest: PropertyDetailsComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockStore = new MockStore();
    const mockDialog = new MockMatDialog();
    const mockDialogRef = new MockMatDialogRef();
    const mockDeviceService = new MockDeviceService()
    const siteDetails: Site = {
        name: 'TEST',
        url: 'https://test.com/',
        type: 'CASHBACK',
        status: 'APPROVED',
        categories: [
            new Item( 'test', 'test' ),
            new Item( 'test2', 'test2' )
        ],
        description: ' ',
        traffic: 'OTHER_ORGANIC_TRAFFIC',
        leadGeneration: 'OTHER_DISCOUNT_INFORMATION',
    };
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: Store, useValue: mockStore },
                { provide: MatDialogRef, useValue: mockDialogRef },
                { provide: DeviceService, useValue: mockDeviceService },
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, SiteService, MatDialog, Store, DeviceService, MatDialogRef],
        ( route: ActivatedRoute, siteService: SiteService, dialog: MatDialog, store: Store<PropertiesState>, deviceService: DeviceService, matDialogRef: MatDialogRef<any> ) => {
            underTest = new PropertyDetailsComponent( route, siteService, dialog, store, deviceService );
            matDialogRef.componentInstance = underTest;
        } ) );

    it( 'Method ngOnInit SHOULD set correct values WHEN called', () => {
        // given
        underTest.site = new Site();
        const currentSiteId = 123;
        underTest.isLoading = true;
        underTest.siteCategories = [];
        const urlParameters = { siteId: currentSiteId };
        mockActivatedRoute.params = of( urlParameters );
        spyOn( mockSiteService, 'getSite' ).withArgs( currentSiteId ).and.returnValue( of( siteDetails ) );
        spyOn( mockSiteService.siteDetails, 'next' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getSite ).toHaveBeenCalledWith( currentSiteId );
        expect( mockSiteService.siteDetails.next ).toHaveBeenCalledWith( siteDetails );
        expect( underTest.siteCategories ).toEqual( ['test', 'test2'] );
        expect( underTest.site ).toEqual( siteDetails );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method openUpdatePropertyDialog SHOULD dispatch resetUpsertError WHEN called', () => {
        // given
        mockStore.dispatch = jasmine.createSpy( 'dispatch' ).and.callThrough();

        // when
        underTest.openUpdatePropertyDialog();

        // then
        expect( mockStore.dispatch ).toHaveBeenCalledWith( resetUpsertError() );
    } );

    it( 'Method openUpdatePropertyDialog SHOULD configure dialog correctly WHEN screen width is mobile', () => {
        // given
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 480 );
        spyOn( mockDialog, 'open' ).and.returnValue( {
            afterClosed: () => Observable.of( null )
        } );
        underTest.isMobile = true;

        // when
        underTest.openUpdatePropertyDialog();

        // then
        expect( mockDialog.open ).toHaveBeenCalledWith( SavePropertyDialogComponent, {
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            panelClass: 'mobile-dialog-container',
            data: underTest.site
        } );
    } );

    it( 'Method openUpdatePropertyDialog SHOULD configure dialog correctly WHEN screen width is desktop', () => {
        // given
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 1024 );
        spyOn( mockDialog, 'open' ).and.returnValue( {
            afterClosed: () => Observable.of( null )
        } );

        // when
        underTest.openUpdatePropertyDialog();

        // then
        expect( mockDialog.open ).toHaveBeenCalledWith( SavePropertyDialogComponent, {
            width: '60%',
            height: 'auto',
            maxWidth: '60%',
            maxHeight: 'auto',
            panelClass: 'desktop-dialog-container',
            data: underTest.site
        } );
    } );

    it( 'Method openUpdatePropertyDialog SHOULD update site and siteCategories WHEN dialog is closed with result', () => {
        // given
        const result = {
            categories: [
                new Item( 'Category 1', 'Category 1' ),
                new Item( 'Category 2', 'Category 2' )
            ]
        };
        spyOn( mockDialog, 'open' ).and.returnValue( {
            afterClosed: () => Observable.of( result )
        } );
        mockStore.dispatch = jasmine.createSpy( 'dispatch' ).and.callThrough();

        // when
        underTest.openUpdatePropertyDialog();

        // then
        expect( underTest.site ).toBe( result );
        expect( underTest.siteCategories.length ).toBe( 2 );
        expect( underTest.siteCategories ).toContain( 'Category 1' );
        expect( underTest.siteCategories ).toContain( 'Category 2' );
        expect( mockStore.dispatch ).toHaveBeenCalledWith( resetUpsertError() );
    } );

    it( 'Method openUpdatePropertyDialog SHOULD NOT update site or siteCategories WHEN dialog is closed without result', () => {
        // given
        const initialSite = underTest.site;
        spyOn( mockDialog, 'open' ).and.returnValue( {
            afterClosed: () => Observable.of( null )
        } );

        // when
        underTest.openUpdatePropertyDialog();

        // then
        expect( underTest.site ).toBe( initialSite );
        expect( underTest.siteCategories.length ).toBe( 0 );
    } );

} );
