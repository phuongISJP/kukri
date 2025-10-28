/**
 * AlertsService Tests
 * Tests for alert/toast notification service using ngx-toastr
 */

import { TestBed } from '@angular/core/testing';
import { AlertsService } from './alerts.service';
import { ToastrService } from 'ngx-toastr';

export class MockToastrService {
    success(message?: string, title?: string, options?: any): void {}
    error(message?: string, title?: string, options?: any): void {}
    warning(message?: string, title?: string, options?: any): void {}
    info(message?: string, title?: string, options?: any): void {}
}

describe('AlertsService Test', () => {
    let underTest: AlertsService;
    let mockToastr: jasmine.SpyObj<ToastrService>;

    beforeEach(() => {
        const toastrSpy = jasmine.createSpyObj('ToastrService', ['success', 'error', 'warning', 'info']);

        TestBed.configureTestingModule({
            providers: [
                AlertsService,
                { provide: ToastrService, useValue: toastrSpy }
            ]
        });
        underTest = TestBed.inject(AlertsService);
        mockToastr = TestBed.inject(ToastrService) as jasmine.SpyObj<ToastrService>;
    });

    it('SHOULD be created WHEN service is instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('Method showSuccessSimple SHOULD display simple success toast WHEN called', () => {
        // given
        const message = 'Operation successful';

        // when
        underTest.showSuccessSimple(message);

        // then
        expect(mockToastr.success).toHaveBeenCalledWith(message, '', {
            toastClass: 'toast-success',
            positionClass: 'toast-top-center'
        });
    });

    it('Method showSuccessSimple SHOULD position toast at top center WHEN called', () => {
        // given
        const message = 'Success message';

        // when
        underTest.showSuccessSimple(message);

        // then
        const callArgs = mockToastr.success.calls.mostRecent().args[2];
        expect(callArgs.positionClass).toBe('toast-top-center');
    });

    it('Method showErrorSimple SHOULD display simple error toast WHEN called', () => {
        // given
        const message = 'Operation failed';

        // when
        underTest.showErrorSimple(message);

        // then
        expect(mockToastr.error).toHaveBeenCalledWith(message, '', {
            toastClass: 'toast-error',
            positionClass: 'toast-top-center'
        });
    });

    it('Method showErrorSimple SHOULD use error toast class WHEN called', () => {
        // given
        const message = 'Error occurred';

        // when
        underTest.showErrorSimple(message);

        // then
        const callArgs = mockToastr.error.calls.mostRecent().args[2];
        expect(callArgs.toastClass).toBe('toast-error');
    });

    it('Method showSuccess SHOULD display formatted success WHEN called with title', () => {
        // given
        const title = 'Success';

        // when
        underTest.showSuccess(title);

        // then
        expect(mockToastr.success).toHaveBeenCalled();
        const htmlArg = mockToastr.success.calls.mostRecent().args[0];
        expect(htmlArg).toContain(title);
        expect(htmlArg).toContain('toast-icon-success');
    });

    it('Method showSuccess SHOULD display formatted success with message WHEN called with title and message', () => {
        // given
        const title = 'Success Title';
        const message = 'Success message details';

        // when
        underTest.showSuccess(title, message);

        // then
        expect(mockToastr.success).toHaveBeenCalled();
        const htmlArg = mockToastr.success.calls.mostRecent().args[0];
        expect(htmlArg).toContain(title);
        expect(htmlArg).toContain(message);
    });

    it('Method showSuccess SHOULD include success icon WHEN called', () => {
        // given
        const title = 'Test';

        // when
        underTest.showSuccess(title);

        // then
        const htmlArg = mockToastr.success.calls.mostRecent().args[0];
        expect(htmlArg).toContain('toast-icon-success');
    });

    it('Method showError SHOULD display formatted error WHEN called', () => {
        // given
        const title = 'Error';
        const message = 'Error details';

        // when
        underTest.showError(title, message);

        // then
        expect(mockToastr.error).toHaveBeenCalled();
        const htmlArg = mockToastr.error.calls.mostRecent().args[0];
        expect(htmlArg).toContain(title);
        expect(htmlArg).toContain(message);
        expect(htmlArg).toContain('toast-icon-error');
    });

    it('Method showError SHOULD use error toast class WHEN called', () => {
        // given
        const title = 'Error Title';

        // when
        underTest.showError(title);

        // then
        const options = mockToastr.error.calls.mostRecent().args[2];
        expect(options.toastClass).toBe('toast-error');
    });

    it('Method showWarning SHOULD display formatted warning WHEN called', () => {
        // given
        const title = 'Warning';
        const message = 'Warning message';

        // when
        underTest.showWarning(title, message);

        // then
        expect(mockToastr.warning).toHaveBeenCalled();
        const htmlArg = mockToastr.warning.calls.mostRecent().args[0];
        expect(htmlArg).toContain(title);
        expect(htmlArg).toContain(message);
        expect(htmlArg).toContain('toast-icon-warning');
    });

    it('Method showWarning SHOULD use warning toast class WHEN called', () => {
        // given
        const title = 'Warning';

        // when
        underTest.showWarning(title);

        // then
        const options = mockToastr.warning.calls.mostRecent().args[2];
        expect(options.toastClass).toBe('toast-warning');
    });

    it('Method showInfo SHOULD display formatted info WHEN called', () => {
        // given
        const title = 'Information';
        const message = 'Info details';

        // when
        underTest.showInfo(title, message);

        // then
        expect(mockToastr.info).toHaveBeenCalled();
        const htmlArg = mockToastr.info.calls.mostRecent().args[0];
        expect(htmlArg).toContain(title);
        expect(htmlArg).toContain(message);
        expect(htmlArg).toContain('toast-icon-info');
    });

    it('Method showInfo SHOULD use info toast class WHEN called', () => {
        // given
        const title = 'Info';

        // when
        underTest.showInfo(title);

        // then
        const options = mockToastr.info.calls.mostRecent().args[2];
        expect(options.toastClass).toBe('toast-info');
    });
});
