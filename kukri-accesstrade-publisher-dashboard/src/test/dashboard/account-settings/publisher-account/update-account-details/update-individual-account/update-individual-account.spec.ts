import { inject, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    AlertsService,
    CorporateAccount,
    CountryService,
    DateRangePickerService,
    IndividualAccount,
    ItemGroup,
    LocalizationService,
    MomentService,
    PublisherAccountService
} from '../../../../../../app';
import { Observable, of, throwError } from 'rxjs';
import { Store } from '@ngrx/store';
import { NgForm } from '@angular/forms';
import {
    UpdateIndividualAccountComponent
} from '../../../../../../app/dashboard/account-settings/publisher-account/update-account-details/update-individual-account/update-individual-account.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material';
import { AppState } from '../../../../../../app/store/app.state';
import { loadAccountDetails } from '../../../../../../app/store/actions/account.actions';

class MockRouter {
    navigate() {
    }
}

class MockPublisherAccountService {
    updateIndividual(): Observable<any> {
        return of( null );
    }
}

class MockCountryService {

}

class MockMomentService {

}

class MockDateRangePickerService {
    generateDateSinglePickerOptions() {
    }
}

class MockStore {
    dispatch() {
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

describe( 'UpdateIndividualAccountComponent Test', () => {
    let underTest: UpdateIndividualAccountComponent;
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
                { provide: MAT_DIALOG_DATA, useValue: mockData },
                { provide: MatDialogRef, useValue: mockMatDialogRef }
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
            MatDialogRef],
        (
            router: Router,
            publisherAccountService: PublisherAccountService,
            countryService: CountryService,
            momentService: MomentService,
            dateRangePickerService: DateRangePickerService,
            localizationService: LocalizationService,
            alertsService: AlertsService,
            store: Store<AppState>,
            data: IndividualAccount,
            dialogRef: MatDialogRef<any>
        ) => {
            underTest = new UpdateIndividualAccountComponent(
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

    it( 'Method ngOnInit SHOULD set birthday and selectedGenderType based on data', () => {
        // given
        const mockData = { birthday: '1990-01-01', gender: 'Male' } as IndividualAccount;
        underTest.data = mockData;
        underTest.genderTypes4Selector = [
            { name: 'Unknown', value: 0 } as ItemGroup,
            { name: 'Male', value: 1 } as ItemGroup,
            { name: 'Female', value: 2 } as ItemGroup
        ];

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.birthday ).toBe( mockData.birthday );
        expect( underTest.selectedGenderType ).toEqual( underTest.genderTypes4Selector[1] );
    } );

    it( 'Method ngOnInit SHOULD set selectedGenderType to new ItemGroup WHEN gender is not found in genderTypes4Selector', () => {
        // given
        const mockData = { birthday: '1990-01-01', gender: null } as IndividualAccount;
        underTest.data = mockData;
        underTest.genderTypes4Selector = [
            { name: 'Unknown', value: 0 } as ItemGroup,
            { name: 'Male', value: 1 } as ItemGroup,
            { name: 'Female', value: 2 } as ItemGroup
        ];

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.birthday ).toBe( mockData.birthday );
        expect( underTest.selectedGenderType ).toEqual( new ItemGroup() );
    } );

    it( 'Method individualSubmit SHOULD update individual account and close update dialog WHEN update success', () => {
        // given
        mockData.gender = 'Male';
        mockData.birthday = '1990-01-01';
        underTest.selectedGenderType = { name: 'Male' } as ItemGroup;
        underTest.idCardImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'idCardImage' ), isPdf: false };
        createAccountFormData( mockData );
        spyOn( mockPublisherAccountService, 'updateIndividual' ).and.returnValue( of( {} ) );
        spyOn( underTest, 'showSuccessAlert' ).and.stub();
        spyOn( mockStore, 'dispatch' ).and.stub();
        spyOn( mockMatDialogRef, 'close' ).and.stub();

        // when
        underTest.individualSubmit();

        // then
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isLoading ).toBeTruthy();
        expect( mockPublisherAccountService.updateIndividual ).toHaveBeenCalled();
        expect( underTest.showSuccessAlert ).toHaveBeenCalled();
        expect( underTest.isUploaded ).toBeTruthy();
        expect( mockStore.dispatch ).toHaveBeenCalledWith( loadAccountDetails() );
        expect( mockMatDialogRef.close ).toHaveBeenCalled();
    } );

    it( 'Method individualSubmit SHOULD set isFailed to true and isLoading to false on error', () => {
        // given
        mockData.gender = 'Male';
        mockData.birthday = '1990-01-01';
        underTest.selectedGenderType = { name: 'Male' } as ItemGroup;
        underTest.idCardImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'idCardImage' ), isPdf: false };
        createAccountFormData( mockData );
        spyOn( mockPublisherAccountService, 'updateIndividual' ).and.returnValue( throwError( 'error' ) );

        // when
        underTest.individualSubmit();

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method handleCancelUpdate SHOULD close update dialog WHEN individual form is not dirty', () => {
        // given
        underTest.individualForm = { form: { dirty: false } } as NgForm;
        spyOn( mockMatDialogRef, 'close' ).and.stub();

        // when
        underTest.handleCancelUpdate();

        // then
        expect( mockMatDialogRef.close ).toHaveBeenCalled();
    } );

    it( 'Method handleCancelUpdate SHOULD prepare popup configuration WHEN individual form is dirty', () => {
        // given
        underTest.individualForm = { form: { dirty: true } } as NgForm;
        spyOn( underTest, 'preparePopupConfiguration' ).and.stub();

        // when
        underTest.handleCancelUpdate();

        // then
        expect( underTest.preparePopupConfiguration ).toHaveBeenCalled();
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
