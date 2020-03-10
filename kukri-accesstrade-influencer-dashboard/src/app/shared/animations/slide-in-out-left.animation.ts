import { trigger, state, animate, transition, style } from '@angular/animations';

export const slideInOutLeftAnimation =
    trigger( 'slideInOutLeftAnimation', [

            state( '*', style( {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(255, 255, 255, 1)'
        }) ),
        transition( ':enter', [
            style({ transform: 'translateX(-100%)' }),
            animate( '400ms ease-in', style( { transform: 'translateX(0%)' }) )
        ] ),
        transition( ':leave', [
            animate( '400ms ease-out', style( { transform: 'translateX(-100%)' }) )
       ] )
    ] );