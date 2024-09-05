import { inject, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { CategoryService, CountryService, ItemGroup, PropertyStatus, Site, SiteService } from '../../../../../app';
import { Observable, of } from 'rxjs';
import {
    SavePropertyDialogComponent
} from '../../../../../app/dashboard/account-settings/sites/save-property-dialog/save-property-dialog.component';
import { Store } from '@ngrx/store';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material';
import { PropertiesState } from '../../../../../app/store/states/properties.state';
import { resetUpsertPropertyId, upsertProperty } from '../../../../../app/store/actions/properties.actions';
import { FormControl, FormGroup } from '@angular/forms';

class MockRouter {
    navigate(): void {
    }
}

class MockSiteService {
    sitesIsEmpty$ = Observable.of( false );

    isAccessibleUrl() {
    }
}

class MockCategoryService {
    getCategories() {
    }
}

class MockCountryService {
    isUrlAccessibleValidationEnabled() {
    }
}

class MockStore {
    select() {
        return of( null );
    }

    dispatch() {
    }
}

class MockMatDialog {
    open() {
    }
}

describe( 'SavePropertyDialogComponent Test', () => {
    let underTest: SavePropertyDialogComponent;
    let mockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();
    const mockCategoryService = new MockCategoryService();
    const mockCountryService = new MockCountryService();
    const mockStore = new MockStore();
    const mockDialog = new MockMatDialog();

    const id = 123;
    const itemName = 'Beauty&Health';
    const itemValue = 1;
    const leadGeneration = 'leadGeneration';
    const siteURL = 'www.site.test';
    const traffic = 'traffic';
    const type = 'type';
    let mockDialogRef: jasmine.SpyObj<MatDialogRef<SavePropertyDialogComponent>>;
    const mockData = new Site();

    beforeEach( () => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };
        mockDialogRef = jasmine.createSpyObj( 'MatDialogRef', ['close'] );

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: Store, useValue: mockStore },
                { provide: MAT_DIALOG_DATA, useValue: mockData },
                { provide: MatDialog, useValue: mockDialog },
                { provide: MatDialogRef, useValue: mockDialogRef },
            ]
        } );
    } );

    beforeEach( inject( [SiteService, CategoryService, CountryService, Store, MAT_DIALOG_DATA, MatDialog, MatDialogRef],
        ( siteService: SiteService, categoryService: CategoryService, countryService: CountryService,
          store: Store<PropertiesState>, data: any, dialog: MatDialog, dialogRef: MatDialogRef<any> ) => {
            underTest = new SavePropertyDialogComponent( siteService, categoryService, countryService, store, data, dialog, dialogRef );
            underTest.propertyForm = new FormGroup( {
                url: new FormControl( siteURL ),
                name: new FormControl( itemName ),
                description: new FormControl( '' ),
                type: new FormControl( type ),
                traffic: new FormControl( traffic ),
                leadGeneration: new FormControl( leadGeneration ),
                categories: new FormControl( ['Category 1', 'Category 2'] ),
            } );
        } ) );

    it( 'Method ngOnInit SHOULD close dialog and dispatch reset action WHEN upsertPropertyId is selected', () => {
        // given
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );
        spyOn( mockCountryService, 'isUrlAccessibleValidationEnabled' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService.sitesIsEmpty$, 'subscribe' ).and.returnValue( Observable.of( false ) );
        const upsertPropertyId = 123;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( Observable.of( { id: upsertPropertyId } ) );
        mockStore.dispatch = jasmine.createSpy( 'dispatch' ).and.callThrough();
        mockDialogRef.close = jasmine.createSpy( 'close' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.select ).toHaveBeenCalled();
        expect( mockStore.dispatch ).toHaveBeenCalledWith( resetUpsertPropertyId() );
        expect( mockSiteService.sitesIsEmpty$.subscribe ).toHaveBeenCalled();
        expect( underTest.categoryGroups.length ).toBe( 1 );
        expect( underTest.categoryGroups[0].name ).toBe( itemName );
        expect( underTest.categoryGroups[0].value ).toBe( itemValue );
        expect( underTest.isUrlAccessibleValidationEnabled ).toBeTruthy();
    } );


    it( 'Method ngOnInit SHOULD set isFailed correctly WHEN selectUpsertError is called', () => {
        // given
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );
        spyOn( mockCountryService, 'isUrlAccessibleValidationEnabled' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService.sitesIsEmpty$, 'subscribe' ).and.returnValue( Observable.of( false ) );
        const createFailed = false;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( Observable.of( createFailed ) );
        mockDialogRef.close = jasmine.createSpy( 'close' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.select ).toHaveBeenCalled();
        expect( mockSiteService.sitesIsEmpty$.subscribe ).toHaveBeenCalled();
        expect( underTest.categoryGroups.length ).toBe( 1 );
        expect( underTest.categoryGroups[0].name ).toBe( itemName );
        expect( underTest.categoryGroups[0].value ).toBe( itemValue );
        expect( underTest.isUrlAccessibleValidationEnabled ).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD set isLoading correctly WHEN selectPropertiesLoading is called', () => {
        // given
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );
        spyOn( mockCountryService, 'isUrlAccessibleValidationEnabled' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService.sitesIsEmpty$, 'subscribe' ).and.returnValue( Observable.of( false ) );
        const isLoading = true;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( Observable.of( isLoading ) );
        mockDialogRef.close = jasmine.createSpy( 'close' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.select ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( isLoading );
        expect( mockSiteService.sitesIsEmpty$.subscribe ).toHaveBeenCalled();
        expect( underTest.categoryGroups.length ).toBe( 1 );
        expect( underTest.categoryGroups[0].name ).toBe( itemName );
        expect( underTest.categoryGroups[0].value ).toBe( itemValue );
        expect( underTest.isUrlAccessibleValidationEnabled ).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD call getSiteDetails WHEN editMode is true', () => {
        // given
        underTest.editMode = true;
        spyOn( underTest, 'getSiteDetails' ).and.stub();
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );
        spyOn( mockCountryService, 'isUrlAccessibleValidationEnabled' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService.sitesIsEmpty$, 'subscribe' ).and.returnValue( Observable.of( false ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getSiteDetails ).toHaveBeenCalled();
        expect( mockSiteService.sitesIsEmpty$.subscribe ).toHaveBeenCalled();
        expect( underTest.categoryGroups.length ).toBe( 1 );
        expect( underTest.categoryGroups[0].name ).toBe( itemName );
        expect( underTest.categoryGroups[0].value ).toBe( itemValue );
        expect( underTest.isUrlAccessibleValidationEnabled ).toBeTruthy();
    } );

    it( 'Method save SHOULD handle success WHEN URL is accessible', () => {
        // given
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( of( true ) );
        spyOn( underTest, 'sendSiteRequest' );

        // when
        underTest.save();

        // then
        expect( underTest.isCheckingUrl ).toBeFalsy();
        expect( underTest.sendSiteRequest ).toHaveBeenCalled();
    } );

    it( 'Method save SHOULD handle error WHEN URL is not accessible and fetch fails', () => {
        // given
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( of( false ) );
        spyOn( underTest, 'fetch' ).and.returnValue( of( false ) );

        // when
        underTest.save();

        // then
        expect( underTest.isCheckingUrl ).toBeFalsy();
        expect( underTest.isFailedAccessUrl ).toBeTruthy();
    } );

    it( 'Method save SHOULD handle success WHEN URL is not accessible but fetch succeeds', () => {
        // given
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( of( false ) );
        spyOn( underTest, 'fetch' ).and.returnValue( of( true ) );
        spyOn( underTest, 'sendSiteRequest' );

        // when
        underTest.save();

        // then
        expect( underTest.isCheckingUrl ).toBeFalsy();
        expect( underTest.sendSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method save SHOULD handle success WHEN URL validation is disabled', () => {
        // given
        underTest.isUrlAccessibleValidationEnabled = false;
        spyOn( underTest, 'sendSiteRequest' );

        // when
        underTest.save();

        // then
        expect( underTest.sendSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method sendSiteRequest SHOULD set site properties correctly WHEN called', () => {
        // given
        underTest.selectedType = new ItemGroup( type, itemValue );
        underTest.selectedTraffic = new ItemGroup( traffic, itemValue );
        underTest.selectedLeadGeneration = new ItemGroup( leadGeneration, itemValue );
        underTest.selectedCategories = [
            new ItemGroup( 'Category 1', 'Value 1' ),
            new ItemGroup( 'Category 2', 'Value 2' )
        ];

        // when
        underTest.sendSiteRequest();

        // then
        expect( underTest.site.type ).toBe( type );
        expect( underTest.site.traffic ).toBe( traffic );
        expect( underTest.site.leadGeneration ).toBe( leadGeneration );
        expect( underTest.site.categories.length ).toBe( 2 );
        expect( underTest.site.categories[0].name ).toBe( 'Category 1' );
        expect( underTest.site.categories[0].value ).toBe( 'Value 1' );
        expect( underTest.site.categories[1].name ).toBe( 'Category 2' );
        expect( underTest.site.categories[1].value ).toBe( 'Value 2' );
    } );

    it( 'Method sendSiteRequest SHOULD set site id WHEN editMode is true', () => {
        // given
        underTest.editMode = true;
        underTest.data = { id: 123 };
        mockStore.dispatch = jasmine.createSpy( 'dispatch' ).and.callThrough();

        // when
        underTest.sendSiteRequest();

        // then
        expect( underTest.site.id ).toBe( 123 );
        expect( mockStore.dispatch ).toHaveBeenCalledWith( upsertProperty( { property: underTest.site } ) );
    } );

    it( 'Method sendSiteRequest SHOULD set site status to approved WHEN editMode is false', () => {
        // given
        underTest.editMode = false;

        // when
        underTest.sendSiteRequest();

        // then
        expect( underTest.site.status ).toBe( PropertyStatus.approved );
    } );

    it( 'Method sendSiteRequest SHOULD set correct site WHEN editMode is true', () => {
        // given
        underTest.editMode = true;
        underTest.data = { id: 123 };
        mockStore.dispatch = jasmine.createSpy( 'dispatch' ).and.callThrough();

        // when
        underTest.sendSiteRequest();

        // then
        expect( underTest.site.id ).toBe( 123 );
        expect( mockStore.dispatch ).toHaveBeenCalledWith( upsertProperty( { property: underTest.site } ) );
    } );

} );
