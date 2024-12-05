import { inject, TestBed } from '@angular/core/testing';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
import { Observable, of } from 'rxjs';
import { DeviceService } from '../../../../app';

export class MockFalseBreakpointObserver {
    observe(breakPoint: string): Observable<BreakpointState> {
        return of({ matches: false, breakpoints: {} });
    }
}

export class MockTrueBreakpointObserver {
    observe(breakPoint: string): Observable<BreakpointState> {
        return of({ matches: true, breakpoints: {} });
    }
}

describe('DeviceService Test False', () => {
    let underTest: DeviceService;
    let breakpointObserver: BreakpointObserver;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                DeviceService,
                { provide: BreakpointObserver, useValue: new MockFalseBreakpointObserver() },
            ]
        });
    });

    beforeEach(inject([DeviceService, BreakpointObserver],
        (deviceService: DeviceService, breakpointObserverInjection: BreakpointObserver) => {
            underTest = deviceService;
            breakpointObserver = breakpointObserverInjection;
        }));

    it('isMobile$ SHOULD return false WHEN viewport width is > 768px', () => {
        // given
        spyOn(breakpointObserver, 'observe').and.returnValue(of({ matches: false } as BreakpointState));

        // when
        const actual = underTest.isMobile$;

        // then
        actual.subscribe(isMobile => {
            expect(isMobile).toBeFalsy();
        });
    });
});

describe('DeviceService Test True', () => {
    let underTest: DeviceService;
    let breakpointObserver: BreakpointObserver;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                DeviceService,
                { provide: BreakpointObserver, useClass: MockTrueBreakpointObserver },
            ]
        });
    });

    beforeEach(inject([DeviceService, BreakpointObserver],
        (deviceService: DeviceService, breakpointObserverInjection: BreakpointObserver) => {
            underTest = deviceService;
            breakpointObserver = breakpointObserverInjection;
        }));

    it('isMobile$ SHOULD return true WHEN viewport width is <= 768px', () => {
        // given
        spyOn(breakpointObserver, 'observe').and.returnValue(of({ matches: true } as BreakpointState));

        // when
        const actual = underTest.isMobile$;

        // then
        actual.subscribe(isMobile => {
            expect(isMobile).toBeTruthy();
        });
    });
});
