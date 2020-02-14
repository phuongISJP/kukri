import { trigger, state, animate, transition, style } from '@angular/animations';

export const slideInOutAnimation =
    trigger( 'slideInOutAnimation', [

        state( '*', style( {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(255, 255, 255, 1)'
        }) ),
        transition( ':enter', [
            style( {
                right: '-400%',
                backgroundColor: 'rgba(255, 255, 255, 1)'
            }),
            animate( '400ms ease-in-out', style( {
                right: 0,
                backgroundColor: 'rgba(255, 255, 255, 1)'
            }) )
        ] ),
        transition( ':leave', [
            animate( '1000ms ease-in-out', style( {
                right: '-400%',
                backgroundColor: 'rgba(255, 255, 255, 0)'
            }) )
        ] )
    ] );