import { inject, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    AccountTabPath,
    AlertsService,
    CorporateAccount,
    CountryService,
    DateRangePickerService,
    IndividualAccount,
    ItemGroup,
    LocalizationService,
    MomentService,
    PublisherAccountService
} from '../../../../../app';
import { Observable, of, throwError } from 'rxjs';
import {
    UpdateAccountDetailsComponent
} from '../../../../../app/dashboard/account-settings/publisher-account/update-account-details/update-account-details.component';
import { AppState } from '../../../../../app/store/app.state';
import { Store } from '@ngrx/store';
import { loadAccountDetails } from '../../../../../app/store/actions/account.actions';
import { NgForm } from '@angular/forms';
import { ElementRef } from '@angular/core';

class MockRouter {
    navigate() {
    }
}

class MockPublisherAccountService {
    updateIndividual(): Observable<any> {
        return of( null );
    }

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
    getDateToday() {
        return '2023-10-01';
    }

    formatDate( date: string ) {
        return date;
    }
}

class MockDateRangePickerService {
    generateDateSinglePickerOptions() {
    }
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

describe( 'UpdateAccountDetailsComponent Test', () => {
    let underTest: UpdateAccountDetailsComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockRouter = new MockRouter();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockLocalizationService = new MockLocalizationService();
    const mockAlertsService = new MockAlertsService();
    const mockStore = new MockStore();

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
            ]
        } );
    } );

    beforeEach( inject( [Router, PublisherAccountService, CountryService, MomentService, DateRangePickerService, LocalizationService, AlertsService, Store],
        ( router: Router, publisherAccountService: PublisherAccountService, countryService: CountryService,
          momentService: MomentService, dateRangePickerService: DateRangePickerService, localizationService: LocalizationService, alertsService: AlertsService, store: Store<AppState> ) => {
            underTest = new UpdateAccountDetailsComponent( router, publisherAccountService, countryService,
                momentService, dateRangePickerService, localizationService, alertsService, store );
        } ) );

    it( 'Method ngOnInit SHOULD set individual account data WHEN publisher account type is Individual', () => {
        // given
        const individual: IndividualAccount = new IndividualAccount();
        individual.accountType = 'INFLUENCER';
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( individual ) );
        spyOn( underTest, 'initDatePicker' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.select ).toHaveBeenCalled();
        expect( underTest.individual ).toEqual( individual );
        expect( underTest.accountType ).toEqual( individual.accountType );
        expect( underTest.initDatePicker ).toHaveBeenCalled();
        expect( underTest.isIndividual ).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD set cooperate account data WHEN publisher account type is Corporate', () => {
        // given
        const corporateAccount: CorporateAccount = new CorporateAccount();
        corporateAccount.accountType = 'LOCAL_COMPANY';
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( corporateAccount ) );
        spyOn( mockCountryService, 'isLegacyPublisherIdentificationDataEnabled' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.select ).toHaveBeenCalled();
        expect( underTest.corporate ).toEqual( corporateAccount );
        expect( underTest.accountType ).toEqual( corporateAccount.accountType );
        expect( mockCountryService.isLegacyPublisherIdentificationDataEnabled ).toHaveBeenCalled();
        expect( underTest.isLegacyPublisherIdentificationDataEnabled ).toBeTruthy();
        expect( underTest.isIndividual ).toBeFalsy();
    } );

    it( 'Method individualSubmit SHOULD update individual account and navigate to profile on success', () => {
        // given
        const individual: IndividualAccount = new IndividualAccount();
        individual.gender = 'Male';
        individual.birthday = '1990-01-01';
        underTest.individual = individual;
        underTest.selectedGenderType = { name: 'Male' } as ItemGroup;
        underTest.birthday = '1990-01-01';
        underTest.pkpImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'pkpImage' ), isPdf: false };
        underTest.npwpImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'npwpImage' ), isPdf: false };
        underTest.idCardImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'idCardImage' ), isPdf: false };
        createAccountFormData( individual );
        spyOn( mockPublisherAccountService, 'updateIndividual' ).and.returnValue( of( {} ) );
        spyOn( underTest, 'showSuccessAlert' ).and.stub();
        spyOn( mockRouter, 'navigate' ).and.stub();
        spyOn( mockStore, 'dispatch' ).and.stub();

        // when
        underTest.individualSubmit();

        // then
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isLoading ).toBeTruthy();
        expect( mockPublisherAccountService.updateIndividual ).toHaveBeenCalled();
        expect( underTest.showSuccessAlert ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [AccountTabPath.profile] );
        expect( underTest.isUploaded ).toBeTruthy();
        expect( mockStore.dispatch ).toHaveBeenCalledWith( loadAccountDetails() );
    } );

    it( 'Method individualSubmit SHOULD set isFailed to true and isLoading to false on error', () => {
        // given
        const individual: IndividualAccount = new IndividualAccount();
        individual.gender = 'Male';
        individual.birthday = '1990-01-01';
        underTest.individual = individual;
        underTest.selectedGenderType = { name: 'Male' } as ItemGroup;
        underTest.birthday = '1990-01-01';
        underTest.pkpImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'pkpImage' ), isPdf: false };
        underTest.npwpImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'npwpImage' ), isPdf: false };
        underTest.idCardImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'idCardImage' ), isPdf: false };
        createAccountFormData( individual );
        spyOn( mockPublisherAccountService, 'updateIndividual' ).and.returnValue( throwError( 'error' ) );

        // when
        underTest.individualSubmit();

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method corporateSubmit SHOULD update corporate account and navigate to profile on success', () => {
        // given
        const corporate: CorporateAccount = new CorporateAccount();
        underTest.corporate = corporate;
        underTest.pkpImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'pkpImage' ), isPdf: false };
        underTest.npwpImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'npwpImage' ), isPdf: false };
        underTest.idCardImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'idCardImage' ), isPdf: false };
        createAccountFormData( corporate );
        spyOn( mockPublisherAccountService, 'updateCorporate' ).and.returnValue( of( {} ) );
        spyOn( underTest, 'showSuccessAlert' ).and.stub();
        spyOn( mockRouter, 'navigate' ).and.stub();
        spyOn( mockStore, 'dispatch' ).and.stub();

        // when
        underTest.corporateSubmit();

        // then
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isLoading ).toBeTruthy();
        expect( mockPublisherAccountService.updateCorporate ).toHaveBeenCalled();
        expect( underTest.showSuccessAlert ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [AccountTabPath.profile] );
        expect( mockStore.dispatch ).toHaveBeenCalledWith( loadAccountDetails() );
    } );

    it( 'Method corporateSubmit SHOULD set isFailed to true and isLoading to false on error', () => {
        // given
        const corporate: CorporateAccount = new CorporateAccount();
        underTest.corporate = corporate;
        underTest.pkpImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'pkpImage' ), isPdf: false };
        underTest.npwpImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'npwpImage' ), isPdf: false };
        underTest.idCardImage = { imageEncodedData: 'base64:image', fileDetail: new File( [''], 'idCardImage' ), isPdf: false };
        createAccountFormData( corporate );
        spyOn( mockPublisherAccountService, 'updateCorporate' ).and.returnValue( throwError( 'error' ) );

        // when
        underTest.corporateSubmit();

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method initDatePicker SHOULD set birthday to today\'s date if birthday is null', () => {
        // given
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( '2023-10-01' );
        spyOn( mockDateRangePickerService, 'generateDateSinglePickerOptions' ).and.stub();
        underTest.birthday = null;

        // when
        underTest.initDatePicker();

        // then
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
        expect( underTest.birthday ).toBe( '2023-10-01' );
        expect( mockDateRangePickerService.generateDateSinglePickerOptions ).toHaveBeenCalledWith( '2023-10-01' );
    } );

    it( 'Method initDatePicker SHOULD use existing birthday if it is not null', () => {
        // given
        underTest.birthday = '1990-01-01';
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( '2023-10-01' );
        spyOn( mockDateRangePickerService, 'generateDateSinglePickerOptions' ).and.stub();

        // when
        underTest.initDatePicker();

        // then
        expect( underTest.birthday ).toBe( '1990-01-01' );
        expect( mockDateRangePickerService.generateDateSinglePickerOptions ).toHaveBeenCalledWith( '1990-01-01' );
    } );

    it( 'Method onDateSelected SHOULD set birthday to formatted date', () => {
        // given
        const date = { start: '2023-10-01' };
        spyOn( mockMomentService, 'formatDate' ).and.returnValue( '2023-10-01' );

        // when
        underTest.onDateSelected( date );

        // then
        expect( underTest.birthday ).toBe( '2023-10-01' );
        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( date.start );
    } );

    it( 'Method handleIdCardImageChange SHOULD reset input value and trigger click event', () => {
        // given
        const event = { preventDefault: jasmine.createSpy( 'preventDefault' ) };
        underTest.uploadIdCardImage = { nativeElement: { value: '', click: jasmine.createSpy( 'click' ) } } as ElementRef;

        // when
        underTest.handleIdCardImageChange( event );

        // then
        expect( event.preventDefault ).toHaveBeenCalled();
        expect( underTest.uploadIdCardImage.nativeElement.value ).toBe( '' );
        expect( underTest.uploadIdCardImage.nativeElement.click ).toHaveBeenCalled();
    } );

    it('Method handleNpwpImageChange SHOULD reset input value and trigger click event', () => {
        // given
        const event = { preventDefault: jasmine.createSpy('preventDefault') };
        underTest.uploadNpwpImage = { nativeElement: { value: '', click: jasmine.createSpy('click') } } as ElementRef;

        // when
        underTest.handleNpwpImageChange(event);

        // then
        expect(event.preventDefault).toHaveBeenCalled();
        expect(underTest.uploadNpwpImage.nativeElement.value).toBe('');
        expect(underTest.uploadNpwpImage.nativeElement.click).toHaveBeenCalled();
    });

    it( 'Method handlePkpImageChange SHOULD reset input value and trigger click event', () => {
        // given
        const event = { preventDefault: jasmine.createSpy( 'preventDefault' ) };
        underTest.uploadPkpImage = { nativeElement: { value: '', click: jasmine.createSpy( 'click' ) } } as ElementRef;

        // when
        underTest.handlePkpImageChange(event);

        // then
        expect( underTest.uploadPkpImage.nativeElement.value ).toBe( '' );
        expect( underTest.uploadPkpImage.nativeElement.click ).toHaveBeenCalled();
    } );

    it( 'Method handleCancelUpdate SHOULD navigate to profile WHEN individual form is not dirty', () => {
        // given
        underTest.individualForm = { form: { dirty: false } } as NgForm;
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.handleCancelUpdate();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [AccountTabPath.profile] );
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

    it( 'Method handleCompanyCancelUpdate SHOULD navigate to profile WHEN corporate form is not dirty', () => {
        // given
        underTest.corporateForm = { form: { dirty: false } } as NgForm;
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.handleCompanyCancelUpdate();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [AccountTabPath.profile] );
    } );

    it( 'Method handleCompanyCancelUpdate SHOULD prepare popup configuration WHEN corporate form is dirty', () => {
        // given
        underTest.corporateForm = { form: { dirty: true } } as NgForm;
        spyOn( underTest, 'preparePopupConfiguration' ).and.stub();

        // when
        underTest.handleCompanyCancelUpdate();

        // then
        expect( underTest.preparePopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'Method preparePopupConfiguration SHOULD set cancelPopupConfiguration correctly', () => {
        // given
        spyOn( mockLocalizationService, 'localize' ).and.callFake( ( key: string ) => key + ' localized' );

        // when
        underTest.preparePopupConfiguration();

        // then
        expect( underTest.isShowCancelConfirmationPopup ).toBeTruthy();
        expect( underTest.cancelPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.cancelPopupConfiguration.actionConfirmationButtonClass ).toBe( 'text-center' );
        expect( underTest.cancelPopupConfiguration.title ).toBe( 'Do you want to leave this page? localized' );
        expect( underTest.cancelPopupConfiguration.message ).toBe( 'Data you have entered may not be saved localized' );
        expect( underTest.cancelPopupConfiguration.actionCancellationButtonName ).toBe( 'Cancel localized' );
        expect( underTest.cancelPopupConfiguration.actionConfirmationButtonName ).toBe( 'Leave localized' );
    } );

    it( 'Method checkFilePdf SHOULD return true if link ends with .pdf', () => {
        // given
        const link = 'file.pdf';

        // when
        const result = underTest.checkFilePdf( link );

        // then
        expect( result ).toBeTruthy();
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
        let formData: FormData = new FormData();
        formData.append( '_content', JSON.stringify( account ) );
        formData.append( '_content_type', 'application/json' );
        if ( underTest.pkpImage.imageEncodedData != undefined ) {
            formData.append( 'pkpImage', underTest.pkpImage.fileDetail, underTest.pkpImage.fileDetail.name );
        }
        if ( underTest.npwpImage.imageEncodedData != undefined ) {
            formData.append( 'npwpImage', underTest.npwpImage.fileDetail, underTest.npwpImage.fileDetail.name );
        }
        if ( underTest.idCardImage.fileDetail != undefined ) {
            formData.append( 'idCardImage', underTest.idCardImage.fileDetail, underTest.idCardImage.fileDetail.name );
        }
        return formData;
    }

} );
