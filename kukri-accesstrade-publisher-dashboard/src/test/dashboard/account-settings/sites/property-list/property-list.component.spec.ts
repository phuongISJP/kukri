import { BehaviorSubject, Observable } from 'rxjs';
import { inject, TestBed } from '@angular/core/testing';
import { defaultPopupActionsButtonName, DeviceService, LocalizationService, Site, SiteService } from '../../../../../app';
import { Store } from '@ngrx/store';
import { PropertiesState } from '../../../../../app/store/states/properties.state';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material';
import { PropertyListComponent } from '../../../../../app/dashboard/account-settings/sites/property-list/property-list.component';
import { deleteProperty, loadProperties, resetUpsertError } from '../../../../../app/store/actions/properties.actions';
import {
    SavePropertyDialogComponent
} from '../../../../../app/dashboard/account-settings/sites/save-property-dialog/save-property-dialog.component';


class MockSiteService {
    siteDetails = new BehaviorSubject<Site>( null );
    siteDetails$ = this.siteDetails.asObservable();

    getSite(): Observable<any> {
        return Observable.of( null );
    }

}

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

class MockLocalizationService {
    localizeWithParameters( key: string, params: any ): Observable<string> {
        return Observable.of( key );
    }
}

class MockDeviceService {
    isMobile = new BehaviorSubject<boolean>( false );
    isMobile$ = this.isMobile.asObservable();
}

describe( 'PropertyListComponent Test', () => {
    let underTest: PropertyListComponent;
    const mockSiteService = new MockSiteService();
    const mockStore = new MockStore();
    const mockDialog = new MockMatDialog();
    const mockDialogRef = new MockMatDialogRef();
    const mockLocalizationService = new MockLocalizationService();
    const localizationStringDeleteSite = 'Delete site {}';
    const localizationDeleteSiteParameterName = 'siteToDelete';
    const mockDeviceService = new MockDeviceService();
    const sites = [
        new Site(), new Site()
    ];
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: Store, useValue: mockStore },
                { provide: MatDialogRef, useValue: mockDialogRef },
                { provide: DeviceService, useValue: mockDeviceService }
            ]
        } );
    } );

    beforeEach( inject( [SiteService, LocalizationService, MatDialog, Store, DeviceService, MatDialogRef],
        (
            siteService: SiteService,
            localizationService: LocalizationService,
            dialog: MatDialog,
            store: Store<PropertiesState>,
            deviceService: DeviceService,
            matDialogRef: MatDialogRef<any>) => {
            underTest = new PropertyListComponent( siteService, localizationService, dialog, store, deviceService );
            matDialogRef.componentInstance = underTest;
            underTest.sites = sites;
        } ) );

    it( 'Method ngOnInit SHOULD update sites and call splitArrayIntoPages WHEN selectProperties emits', () => {
        // given
        const properties = [
            new Site(), new Site()
        ];
        properties[0].id = 1;
        properties[1].id = 2;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( Observable.of( properties ) );
        mockStore.dispatch = jasmine.createSpy( 'dispatch' ).and.callThrough();
        spyOn( underTest, 'splitArrayIntoPages' ).and.stub();
        spyOn( underTest, 'pageChanged' ).and.stub();
        spyOn( underTest, 'initSiteToDelete' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initSiteToDelete ).toHaveBeenCalled();
        expect( underTest.pageChanged ).toHaveBeenCalledWith( 1 );
        expect( mockStore.dispatch ).toHaveBeenCalledWith( loadProperties() );
        expect( underTest.sites ).toBe( properties );
        expect( underTest.splitArrayIntoPages ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD update isLoading WHEN selectPropertiesLoading emits', () => {
        // given
        const isLoading = true;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( Observable.of( isLoading ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( isLoading );
    } );

    it( 'Method ngOnInit SHOULD call correct methods WHEN selectDeletedProperty emits', () => {
        // given
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'splitArrayIntoPages' ).and.stub();
        spyOn( underTest, 'pageChanged' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.splitArrayIntoPages ).toHaveBeenCalled();
        expect( underTest.pageChanged ).toHaveBeenCalledWith( 1 );
    } );

    it( 'Method ngOnInit SHOULD update isFailed WHEN selectLoadError emits', () => {
        // given
        const loadError = true;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( Observable.of( loadError ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isFailed ).toBe( loadError );
    } );

    it( 'Method ngOnInit SHOULD update isDeletionFailed WHEN selectDeleteError emits', () => {
        // given
        const deleteError = true;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( Observable.of( deleteError ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isDeletionFailed ).toBe( deleteError );
    } );

    it( 'Method setPopupConfiguration SHOULD set popupConfiguration properties correctly WHEN called', () => {
        // when
        underTest.setPopupConfiguration();

        // then
        expect( underTest.popupConfiguration.title ).toBe( 'Confirmation' );
        expect( underTest.popupConfiguration.actionCancellationButtonName ).toBe( defaultPopupActionsButtonName.cancellation );
        expect( underTest.popupConfiguration.actionConfirmationButtonName ).toBe( defaultPopupActionsButtonName.deletion );
        expect( underTest.popupConfiguration.isActionConfirmationButtonLeft ).toBe( false );
    } );

    it( 'Method setPopupConfiguration SHOULD set message and make popup visible WHEN localizeWithParameters returns localized string', () => {
        // given
        const localizedString = 'Are you sure you want to delete site Test Site?';
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( Observable.of( localizedString ) );
        underTest.siteToDelete = { name: 'Test Site' };

        // when
        underTest.setPopupConfiguration();

        // then
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalledWith(
            localizationStringDeleteSite,
            { [localizationDeleteSiteParameterName]: 'Test Site' }
        );
        expect( underTest.popupConfiguration.message ).toBe( localizedString );
        expect( underTest.isVisible ).toBe( true );
    } );

    it( 'Method confirmDeletion SHOULD find the correct site by id and set it as siteToDelete WHEN called', () => {
        // given
        const site1 = new Site();
        const site2 = new Site();
        const site3 = new Site();
        site1.id = 1;
        site2.id = 2;
        site3.id = 3;
        site1.name = 'Site 1';
        site2.name = 'Site 2';
        site3.name = 'Site 3';
        underTest.sites = [site1, site2, site3];

        // when
        underTest.confirmDeletion( 2 );

        // then
        expect( underTest.siteToDelete ).toBe( site2 );
    } );

    it( 'Method confirmDeletion SHOULD call setPopupConfiguration AFTER finding the correct site', () => {
        // given
        const site1 = new Site();
        const site2 = new Site();
        site1.id = 1;
        site2.id = 2;
        site1.name = 'Site 1';
        site2.name = 'Site 2';
        underTest.sites = [site1, site2];
        spyOn( underTest, 'setPopupConfiguration' );

        // when
        underTest.confirmDeletion( 2 );

        // then
        expect( underTest.siteToDelete ).toBe( site2 );
        expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'Method confirmPopup SHOULD dispatch deleteProperty action WHEN isDeletionConfirmed is true', () => {
        // given
        underTest.siteToDelete = { id: 1, name: 'Site 1' };
        underTest.isVisible = true;
        mockStore.dispatch = jasmine.createSpy( 'dispatch' ).and.callThrough();

        // when
        underTest.confirmPopup( true );

        // then
        expect( mockStore.dispatch ).toHaveBeenCalledWith( deleteProperty( { propertyId: 1 } ) );
    } );

    it( 'Method confirmPopup SHOULD call cancelDeletion WHEN isDeletionConfirmed is false', () => {
        // given
        spyOn( underTest, 'cancelDeletion' );
        underTest.siteToDelete = { id: 1, name: 'Site 1' };

        // when
        underTest.confirmPopup( false );

        // then
        expect( underTest.cancelDeletion ).toHaveBeenCalled();
    } );

    it( 'Method splitArrayIntoPages SHOULD split sites into pages based on pageSize WHEN called', () => {
        // given
        const site1 = { id: 1, name: 'Site 1' };
        const site2 = { id: 2, name: 'Site 2' };
        const site3 = { id: 3, name: 'Site 3' };
        const site4 = { id: 4, name: 'Site 4' };
        underTest.sites = [site1, site2, site3, site4];
        underTest.pageSize = 2;

        // when
        underTest.splitArrayIntoPages();

        // then
        expect( underTest.itemGroups.length ).toBe( 2 );
        expect( underTest.itemGroups[0] ).toEqual( [site1, site2] );
        expect( underTest.itemGroups[1] ).toEqual( [site3, site4] );
        expect( underTest.currentPageItems ).toEqual( [site1, site2] );
        expect( underTest.totalPages ).toBe( 2 );
    } );

    it( 'Method splitArrayIntoPages SHOULD set currentPageItems to the first page items WHEN called', () => {
        // given
        const site1 = { id: 1, name: 'Site 1' };
        const site2 = { id: 2, name: 'Site 2' };
        underTest.sites = [site1, site2];
        underTest.pageSize = 2;

        // when
        underTest.splitArrayIntoPages();

        // then
        expect( underTest.currentPageItems ).toEqual( [site1, site2] );
    } );

    it( 'Method splitArrayIntoPages SHOULD set totalPages to the correct number based on pageSize WHEN called', () => {
        // given
        const site1 = { id: 1, name: 'Site 1' };
        const site2 = { id: 2, name: 'Site 2' };
        const site3 = { id: 3, name: 'Site 3' };
        underTest.sites = [site1, site2, site3];
        underTest.pageSize = 2;

        // when
        underTest.splitArrayIntoPages();

        // then
        expect( underTest.totalPages ).toBe( 2 );
    } );

    it( 'Method openCreateNewDialog SHOULD dispatch resetUpsertError WHEN called', () => {
        // given
        mockStore.dispatch = jasmine.createSpy( 'dispatch' ).and.callThrough();

        // when
        underTest.openCreateNewDialog()

        // then
        expect( mockStore.dispatch ).toHaveBeenCalledWith( resetUpsertError() );
    } );

    it( 'Method openCreateNewDialog SHOULD configure dialog correctly WHEN screen width is mobile', () => {
        // given
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 480 );
        spyOn( mockDialog, 'open' ).and.returnValue( {
            afterClosed: () => Observable.of( null )
        } );
        underTest.isMobile = true;

        // when
        underTest.openCreateNewDialog();

        // then
        expect( mockDialog.open ).toHaveBeenCalledWith( SavePropertyDialogComponent, {
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            panelClass: 'mobile-dialog-container',
        } );
    } );

    it('Method openCreateNewDialog SHOULD configure dialog correctly WHEN screen width is desktop', () => {
        // given
        spyOnProperty(window, 'innerWidth').and.returnValue(1024);
        spyOn(mockDialog, 'open').and.returnValue({
            afterClosed: () => Observable.of(null)
        });

        // when
        underTest.openCreateNewDialog();

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(SavePropertyDialogComponent, {
            width: '60%',
            height: 'auto',
            maxWidth: '60%',
            maxHeight: 'auto',
            disableClose: true,
            panelClass: 'desktop-dialog-container',
        });
    });

    it( 'Method pageSizeChange SHOULD update pageSize and split sites into pages correctly', () => {
        // given
        underTest.sites = [new Site(), new Site(), new Site(), new Site()];

        // when
        underTest.pageSizeChange( 2 );

        // then
        expect( underTest.pageSize ).toBe( 2 );
        expect( underTest.itemGroups.length ).toBe( 2 );
        expect( underTest.currentPageItems.length ).toBe( 2 );
    } );

    it( 'Method pageChanged SHOULD update currentPageItems to the correct page items WHEN called', () => {
        // given
        const site1 = { id: 1, name: 'Site 1' };
        const site2 = { id: 2, name: 'Site 2' };
        const site3 = { id: 3, name: 'Site 3' };
        underTest.sites = [site1, site2, site3];
        underTest.pageSize = 1;
        underTest.splitArrayIntoPages();

        // when
        underTest.pageChanged( 2 );

        // then
        expect( underTest.currentPageItems ).toEqual( [site2] );
    } );

    it( 'Method pageChanged SHOULD handle out-of-range page numbers by not updating currentPageItems WHEN called', () => {
        // given
        const site1 = { id: 1, name: 'Site 1' };
        const site2 = { id: 2, name: 'Site 2' };
        underTest.sites = [site1, site2];
        underTest.pageSize = 1;
        underTest.splitArrayIntoPages();

        // when
        underTest.pageChanged( 5 );

        // then
        expect( underTest.currentPageItems ).toBeUndefined();
    } );
} );
