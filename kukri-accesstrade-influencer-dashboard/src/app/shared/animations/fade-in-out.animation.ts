import { trigger, state, animate, transition, style } from '@angular/animations';

export const fadeInOutAnimation =
    trigger( 'fadeInOutAnimation', [

        state( '*', style( {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0
        }) ),
        transition( ':enter', [
            style({ opacity: 0 }), 
            animate(400, style({opacity: 1}))
        ] ),
        transition( ':leave', [
            animate(400, style({opacity: 0}))
        ] )
    ] );
