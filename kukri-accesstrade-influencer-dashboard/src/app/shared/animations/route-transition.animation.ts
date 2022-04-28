import { animate, group, query, style, transition, trigger } from "@angular/animations";

const optional = { optional: true };
let toTheRight = [
    query( ':enter, :leave', [
        style( {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            width: '100%',
            height: '100%',
            margin: 'auto',
        } )
    ], optional ),
    query( ':enter', [
        style( { transform: 'translateX(100%)' } )
    ] ),
    group( [
        query( ':leave', [
            animate( '600ms ease', style( { transform: 'translateX(-100%)' } ) )
        ], optional ),
        query( ':enter', [
            animate( '600ms ease', style( { transform: 'translateX(0%)' } ) )
        ] )
    ] ),
];
let toTheLeft = [
    query( ':enter, :leave', [
        style( {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            width: '100%',
            height: '100%',
            margin: 'auto',
        } )
    ], optional ),
    query( ':enter', [
        style( { transform: 'translateX(-100%)' } )
    ] ),
    group( [
        query( ':leave', [
            animate( '600ms ease', style( { transform: 'translateX(100%)' } ) )
        ], optional ),
        query( ':enter', [
            animate( '600ms ease', style( { transform: 'translateX(0%)' } ) )
        ] )
    ] ),
];

let toUp = [query( ':enter, :leave', [
    style( {
        position: 'absolute',
        width: '100%',
        margin: 'auto',
        height: '100%'
    } )
], { optional: true } ),
    query( ':enter', [
        style( { transform: 'translateY(100%)', } )
    ] ),
    group( [
        query( ':leave', [
            animate( '600ms ease', style( { transform: 'translateY(-100%)', } ) )
        ], { optional: true } ),
        query( ':enter', [
            animate( '600ms ease', style( { transform: 'translateY(0%)' } ) )
        ] )
    ] )
];

let toDown = [query( ':enter, :leave', [
    style( {
        position: 'absolute',
        width: '100%',
        margin: 'auto',
        height: '100%'
    } )
], { optional: true } ),
    query( ':enter', [
        style( { transform: 'translateY(-100%)', } )
    ] ),
    group( [
        query( ':leave', [
            animate( '600ms ease', style( { transform: 'translateY(100%)' } ) )
        ], { optional: true } ),
        query( ':enter', [
            animate( '600ms ease', style( { transform: 'translateY(0%)' } ) )
        ] )
    ] )
];

export const slider =
    trigger( 'routeTransitionAnimations', [
        transition( 'SocialMediaAccountInfo => SocialMediaAccountDetails', toTheRight ),
        transition( 'SocialMediaAccountDetails => SocialMediaAccountInfo', toTheLeft ),
        transition( 'account => *', toTheRight ),
        transition( '* => account', toTheLeft ),
        transition( '* => AddSocialMediaAccount, * => EditSocialMediaAccount, * => EditBankAccount', toUp ),
        transition( 'AddSocialMediaAccount => *, EditSocialMediaAccount => *, EditBankAccount => *', toDown ),
    ] );