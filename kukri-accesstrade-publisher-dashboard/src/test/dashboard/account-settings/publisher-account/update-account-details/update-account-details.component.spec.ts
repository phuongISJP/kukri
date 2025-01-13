import { inject, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    AlertsService,
    CountryService,
    DateRangePickerService,
    LocalizationService,
    MomentService,
    PublisherAccountService
} from '../../../../../app';
import { Observable, of } from 'rxjs';
import {
    UpdateAccountDetailsComponent
} from '../../../../../app/dashboard/account-settings/publisher-account/update-account-details/update-account-details.component';
import { AppState } from '../../../../../app/store/app.state';
import { Store } from '@ngrx/store';
import { ElementRef } from '@angular/core';
import { selectIsLegacyPublisherIdentificationDataEnabled } from '../../../../../app/store/selectors/country.selectors';
import { selectAccountError, selectGetAccountLoading } from '../../../../../app/store/selectors/account.selectors';
import {NgForm} from "@angular/forms";

class MockRouter {
    navigate() {
    }
}

class MockPublisherAccountService {
}

class MockCountryService {
}

class MockMomentService {
    formatDate( date: string ) {
        return date;
    }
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

    it( 'Method ngOnInit SHOULD set component properties based on store selectors', () => {
        // given
        const isLegacyEnabled = true;
        const isLoading = true;
        const isFailed = false;

        mockStore.select = jasmine.createSpy( 'select' ).and.callFake( ( selector ) => {
            switch ( selector ) {
                case selectIsLegacyPublisherIdentificationDataEnabled:
                    return of( isLegacyEnabled );
                case selectGetAccountLoading:
                    return of( isLoading );
                case selectAccountError:
                    return of( isFailed );
                default:
                    return of( null );
            }
        } );

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.select ).toHaveBeenCalledWith( selectIsLegacyPublisherIdentificationDataEnabled );
        expect( mockStore.select ).toHaveBeenCalledWith( selectGetAccountLoading );
        expect( mockStore.select ).toHaveBeenCalledWith( selectAccountError );
        expect( underTest.isLegacyPublisherIdentificationDataEnabled ).toBe( isLegacyEnabled );
        expect( underTest.isLoading ).toBe( isLoading );
        expect( underTest.isFailed ).toBe( isFailed );
    } );

    it( 'Method onDateSelected SHOULD set birthday to formatted date', () => {
        // given
        const date = { start: '2023-10-01' };
        underTest.individualForm = new NgForm([], []);
        underTest.individualForm.form.markAsDirty();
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

    it( 'Method handleNpwpImageChange SHOULD reset input value and trigger click event', () => {
        // given
        const event = { preventDefault: jasmine.createSpy( 'preventDefault' ) };
        underTest.uploadNpwpImage = { nativeElement: { value: '', click: jasmine.createSpy( 'click' ) } } as ElementRef;

        // when
        underTest.handleNpwpImageChange( event );

        // then
        expect( event.preventDefault ).toHaveBeenCalled();
        expect( underTest.uploadNpwpImage.nativeElement.value ).toBe( '' );
        expect( underTest.uploadNpwpImage.nativeElement.click ).toHaveBeenCalled();
    } );

    it( 'Method handlePkpImageChange SHOULD reset input value and trigger click event', () => {
        // given
        const event = { preventDefault: jasmine.createSpy( 'preventDefault' ) };
        underTest.uploadPkpImage = { nativeElement: { value: '', click: jasmine.createSpy( 'click' ) } } as ElementRef;

        // when
        underTest.handlePkpImageChange( event );

        // then
        expect( underTest.uploadPkpImage.nativeElement.value ).toBe( '' );
        expect( underTest.uploadPkpImage.nativeElement.click ).toHaveBeenCalled();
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

} );
