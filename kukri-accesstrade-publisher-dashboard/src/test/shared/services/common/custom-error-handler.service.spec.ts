import { Injector } from '@angular/core';
import { of } from 'rxjs';
import { CustomErrorHandler } from '../../../../app/shared/services/common/custom-error-handler.service';
import { ApiService, LocalizationService, LocalStorageService } from '../../../../app/shared/services/common';
import { ErrorLogService } from '../../../../app/shared/services/logs/error-log.service';

class MockInjector {
    private providers = new Map<any, any>();
    get(token: any) { return this.providers.get(token); }
    set(token: any, impl: any) { this.providers.set(token, impl); }
}

describe('CustomErrorHandler', () => {
    let handler: CustomErrorHandler;
    let injector: MockInjector;
    let ls: jasmine.SpyObj<LocalStorageService>;
    let loc: jasmine.SpyObj<LocalizationService>;
    let logs: jasmine.SpyObj<ErrorLogService>;

    beforeEach(() => {
        injector = new MockInjector() as any;
        ls = jasmine.createSpyObj<LocalStorageService>('LocalStorageService', ['getBooleanItem', 'setBooleanItem']);
        loc = jasmine.createSpyObj<LocalizationService>('LocalizationService', ['localize']);
        logs = jasmine.createSpyObj<ErrorLogService>('ErrorLogService', ['generateErrorMessage', 'sendErrorLog', 'backupErrorLogToStorage']);

        logs.sendErrorLog.and.returnValue({
            pipe: jasmine.createSpy('pipe').and.returnValue({
                subscribe: jasmine.createSpy('subscribe')
            })
        } as any);

        injector.set(LocalStorageService, ls);
        injector.set(ApiService, {} as ApiService);
        injector.set(LocalizationService, loc);
        injector.set(ErrorLogService, logs);

        handler = new CustomErrorHandler(injector as unknown as Injector);
        spyOn(window, 'alert');

        // Mock the reloadApp method directly by spying on window.location.replace
        spyOn(handler as any, 'reloadApp').and.stub();
    });

    it('handleError SHOULD do nothing WHEN error or stack missing', () => {
        handler.handleError(null as any);
        handler.handleError({} as any);
        expect(logs.generateErrorMessage).not.toHaveBeenCalled();
    });

    it('handleError SHOULD backup to storage WHEN sendErrorLog subscriber errors', (done: DoneFn) => {
        // given
        const err = new Error('boom');
        logs.generateErrorMessage.and.returnValue('msg');

        const mockObservable = {
            pipe: jasmine.createSpy('pipe').and.returnValue({
                subscribe: jasmine.createSpy('subscribe').and.callFake((_n: any, e: any) => {
                    e(new Error('api'));
                })
            })
        };
        logs.sendErrorLog.and.returnValue(mockObservable as any);
        ls.getBooleanItem.and.returnValue(false);

        // when
        handler.handleError(err);

        setTimeout(() => {
            expect(logs.backupErrorLogToStorage).toHaveBeenCalledWith('msg');
            done();
        });
    });

    it('handleError SHOULD alert and reload WHEN isAppRunning true', (done: DoneFn) => {
        // given
        const err = new Error('boom');
        logs.generateErrorMessage.and.returnValue('msg');
        ls.getBooleanItem.and.returnValue(true);
        loc.localize.and.returnValue('Reload');

        // Use a real observable that completes to trigger finalize
        logs.sendErrorLog.and.returnValue(of(1));

        // when
        handler.handleError(err);

        setTimeout(() => {
            expect(ls.setBooleanItem).toHaveBeenCalled();
            expect(window.alert).toHaveBeenCalledWith('Reload');
            expect((handler as any).reloadApp).toHaveBeenCalled();
            done();
        }, 10);
    });
});


