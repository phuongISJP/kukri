import { trigger, state, animate, transition, style } from '@angular/animations';

export const slideInOutAnimation =
    trigger( 'slideInOutAnimation', [

        state( '*', style( {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0)'
        }) ),
        transition( ':enter', [
            style( {
                right: '-400%',
                backgroundColor: 'rgba(0, 0, 0, 0.8)'
            }),
            animate( '400ms ease-in-out', style( {
                right: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.8)'
            }) )
        ] ),
        transition( ':leave', [
            animate( '400ms ease-in-out', style( {
                right: '-400%',
                backgroundColor: 'rgba(0, 0, 0, 0)'
            }) )
        ] )
    ] );
export const footerSlideInOutAnimation = trigger( 'flyInOut', [
    state( 'in', style( { transform: 'translateX(0)' }) ),
    transition( 'void => *', [
        style( { transform: 'translateX(-100%)' }),
        animate( 100 )
    ] ),
    transition( '* => void', [
        animate( 100, style( { transform: 'translateX(100%)' }) )
    ] )
] )