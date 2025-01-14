import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { detectDeviceType, setDeviceType } from '../actions/devices.actions';
import { map, mergeMap } from 'rxjs/operators';
import { BreakpointObserver } from '@angular/cdk/layout';

@Injectable()
export class DevicesEffects {
    protected readonly mobileBreakpoint = '(max-width: 767px)';
    protected readonly tabletBreakpoint = '(min-width: 768px) and (max-width: 1024px)';
    protected readonly desktopBreakpoint = '(min-width: 1024px)';

    constructor( private actions$: Actions, private breakpointObserver: BreakpointObserver ) {
    }

    detectDeviceType$ = createEffect( () =>
        this.actions$.pipe(
            ofType( detectDeviceType ),
            mergeMap( () =>
                this.breakpointObserver.observe( [
                    this.mobileBreakpoint,
                    this.tabletBreakpoint,
                    this.desktopBreakpoint
                ] ).pipe(
                    map( result => {
                        const breakpoints = result.breakpoints;
                        const isMobile = breakpoints[this.mobileBreakpoint];
                        const isTablet = breakpoints[this.tabletBreakpoint];
                        const isDesktop = breakpoints[this.desktopBreakpoint];
                        return setDeviceType( { isMobile, isTablet, isDesktop } );
                    } )
                )
            )
        )
    );
}
