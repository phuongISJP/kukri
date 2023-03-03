import { animate, group, query, style, transition, trigger } from "@angular/animations";

const optional = { optional: true };
const transitionTimeEffect = '500ms ease';
const transformXNegative100 = { transform: 'translateX(-100%)' };
const transformXPositive100 = { transform: 'translateX(100%)' };
const transformX0 = { transform: 'translateX(0%)' };
const transformYNegative100 = { transform: 'translateY(-100%)' };
const transformYPositive100 = { transform: 'translateY(100%)' };
const transformY0 = { transform: 'translateY(0%)' };
const animationStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%'
};

let toTheRight = [
    query( ':enter, :leave', [
        style( animationStyle )
    ], optional ),
    query( ':enter', [
        style( transformXPositive100 )
    ], optional ),
    group( [
        query( ':leave', [
            animate( transitionTimeEffect, style( transformXNegative100 ) )
        ], optional ),
        query( ':enter', [
            animate( transitionTimeEffect, style( transformX0 ) )
        ], optional )
    ] )
];

let toTheLeft = [
    query( ':enter, :leave', [
        style( animationStyle )
    ], optional ),
    query( ':enter', [
        style( transformXNegative100 )
    ], optional ),
    group( [
        query( ':leave', [
            animate( transitionTimeEffect, style( transformXPositive100 ) )
        ], optional ),
        query( ':enter', [
            animate( transitionTimeEffect, style( transformX0 ) )
        ], optional )
    ] )
];

let toUp = [query( ':enter, :leave', [
    style( animationStyle )
], optional ),
    query( ':enter', [
        style( transformYPositive100 )
    ], optional ),
    group( [
        query( ':leave', [
            animate( transitionTimeEffect, style( transformYNegative100 ) )
        ], optional ),
        query( ':enter', [
            animate( transitionTimeEffect, style( transformY0 ) )
        ], optional )
    ] )
];

let toDown = [query( ':enter, :leave', [
    style( animationStyle )
], optional ),
    query( ':enter', [
        style( transformYNegative100 )
    ], optional ),
    group( [
        query( ':leave', [
            animate( transitionTimeEffect, style( transformYPositive100 ) )
        ], optional ),
        query( ':enter', [
            animate( transitionTimeEffect, style( transformY0 ) )
        ], optional )
    ] )
];

export const slider =
    trigger( 'routeTransitionAnimations', [
        transition( 'SocialMediaAccountInfo => SocialMediaAccountDetails', toTheRight ),
        transition( 'SocialMediaAccountDetails => SocialMediaAccountInfo', toTheLeft ),
        transition( '* => referralCampaignState', toUp ),
        transition( 'referralCampaignState => account', toDown ),
        transition( 'account => *', toTheRight ),
        transition( '* => account', toTheLeft ),
        transition( '* => referralCampaignState', toTheRight ),
        transition( 'editProfile => *', toDown ),
        transition( '* => editProfile', toUp ),
        transition( '* => AddSocialMediaAccount, * => EditSocialMediaAccount, * => EditBankAccount', toUp ),
        transition( 'AddSocialMediaAccount => *, EditSocialMediaAccount => *, EditBankAccount => *', toDown ),
        transition( 'LinkAdd => LinkInfo, LinkDetails => LinkInfo', toDown ),
        transition( 'LinkInfo => LinkAdd, LinkInfo => LinkDetails', toUp ),
        transition( 'Reports => *, RewardReport => RewardDetail', toTheRight ),
        transition( 'RewardReport => Reports, RewardDetail => *', toTheLeft ),
        transition( 'PaymentReport => Reports', toTheLeft ),
    ] );
