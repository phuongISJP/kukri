import { inject, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    AlertsService,
    CorporateAccount,
    CountryService,
    DateRangePickerService,
    IndividualAccount,
    LocalizationService,
    MomentService,
    PublisherAccountService
} from '../../../../../../app';
import { Observable, of, throwError } from 'rxjs';
import { Store } from '@ngrx/store';
import { NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material';
import { AppState } from '../../../../../../app/store/app.state';
import {
    UpdateCorporateAccountComponent
} from '../../../../../../app/dashboard/account-settings/publisher-account/update-account-details/update-corporate-account/update-corporate-account.component';
import { loadAccountDetails } from '../../../../../../app/store/actions/account.actions';

class MockRouter {
    navigate() {
    }
}

class MockPublisherAccountService {
    updateCorporate(): Observable<any> {
        return of( null );
    }
}

class MockCountryService {
    isLegacyPublisherIdentificationDataEnabled(): Observable<boolean> {
        return of( null );
    }
}

class MockMomentService {

}

class MockDateRangePickerService {

}

class MockStore {
    dispatch() {
    }

    select() {
        return Observable.of( null );
    }
}

class MockLocalizationService {
    localize( key: string ): string {
        return key + ' localized';
    }
}

class MockAlertsService {
    showSuccess() {
    }
}

class MockMatDialogRef {
    close() {
    }
}

describe( 'UpdateCorporateAccountComponent Test', () => {
    let underTest: UpdateCorporateAccountComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockRouter = new MockRouter();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockLocalizationService = new MockLocalizationService();
    const mockAlertsService = new MockAlertsService();
    const mockStore = new MockStore();
    const mockMatDialogRef = new MockMatDialogRef();
    const mockData = new IndividualAccount();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: AlertsService, useValue: mockAlertsService },
                { provide: Store, useValue: mockStore },
                { provide: MatDialogRef, useValue: mockMatDialogRef },
                { provide: MAT_DIALOG_DATA, useValue: mockData }
            ]
        } );
    } );

    beforeEach( inject( [Router,
            PublisherAccountService,
            CountryService,
            MomentService,
            DateRangePickerService,
            LocalizationService,
            AlertsService,
            Store,
            MAT_DIALOG_DATA,
            MatDialogRef,
        ],
        (
            router: Router,
            publisherAccountService: PublisherAccountService,
            countryService: CountryService,
            momentService: MomentService,
            dateRangePickerService: DateRangePickerService,
            localizationService: LocalizationService,
            alertsService: AlertsService,
            store: Store<AppState>,
            data: CorporateAccount,
            dialogRef: MatDialogRef<any>
        ) => {
            underTest = new UpdateCorporateAccountComponent(
                router,
                publisherAccountService,
                countryService,
                momentService,
                dateRangePickerService,
                localizationService,
                alertsService,
                store,
                data,
                dialogRef );
            dialogRef = TestBed.get( MatDialogRef );
            dialogRef.componentInstance = underTest;
        } ) );

    it( 'Method corporateSubmit SHOULD update corporate account and close dialog WHEN updated success', () => {
        // given
        createAccountFormData( mockData );
        spyOn( mockPublisherAccountService, 'updateCorporate' ).and.returnValue( of( {} ) );
        spyOn( underTest, 'showSuccessAlert' ).and.stub();
        spyOn( mockStore, 'dispatch' ).and.stub();

        // when
        underTest.corporateSubmit();

        // then
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isLoading ).toBeTruthy();
        expect( mockPublisherAccountService.updateCorporate ).toHaveBeenCalled();
        expect( underTest.showSuccessAlert ).toHaveBeenCalled();
        expect( mockStore.dispatch ).toHaveBeenCalledWith( loadAccountDetails() );
    } );

    it( 'Method corporateSubmit SHOULD set isFailed to true and isLoading to false on error', () => {
        // given
        createAccountFormData( mockData );
        spyOn( mockPublisherAccountService, 'updateCorporate' ).and.returnValue( throwError( 'error' ) );

        // when
        underTest.corporateSubmit();

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method handleCancelUpdate SHOULD close update dialog WHEN individual form is not dirty', () => {
        // given
        underTest.corporateForm = { form: { dirty: false } } as NgForm;
        spyOn(mockMatDialogRef, 'close').and.callThrough();

        // when
        underTest.handleCancelUpdate();

        // then
        expect( mockMatDialogRef.close ).toHaveBeenCalled();
    } );

    it( 'Method handleCancelUpdate SHOULD prepare popup configuration WHEN individual form is dirty', () => {
        // given
        underTest.corporateForm = { form: { dirty: true } } as NgForm;
        spyOn( underTest, 'preparePopupConfiguration' ).and.stub();

        // when
        underTest.handleCancelUpdate();

        // then
        expect( underTest.preparePopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'METHOD showSuccessAlert SHOULD call showSuccessSimple with localized message', () => {
        // given
        const localizedMessage = 'Profile is updated successfully localized';
        spyOn( mockLocalizationService, 'localize' ).and.returnValue( localizedMessage );
        spyOn( mockAlertsService, 'showSuccess' ).and.stub();

        // when
        underTest.showSuccessAlert();

        // then
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( 'Profile is updated successfully' );
        expect( mockAlertsService.showSuccess ).toHaveBeenCalledWith( localizedMessage );
    } );

    function createAccountFormData( account: (CorporateAccount | IndividualAccount) ): FormData {
        const formData: FormData = new FormData();
        formData.append( '_content', JSON.stringify( account ) );
        formData.append( '_content_type', 'application/json' );
        if ( underTest.pkpImage.imageEncodedData ) {
            formData.append( 'pkpImage', underTest.pkpImage.fileDetail, underTest.pkpImage.fileDetail.name );
        }
        if ( underTest.npwpImage.imageEncodedData ) {
            formData.append( 'npwpImage', underTest.npwpImage.fileDetail, underTest.npwpImage.fileDetail.name );
        }
        if ( underTest.idCardImage.fileDetail ) {
            formData.append( 'idCardImage', underTest.idCardImage.fileDetail, underTest.idCardImage.fileDetail.name );
        }
        return formData;
    }

} );
