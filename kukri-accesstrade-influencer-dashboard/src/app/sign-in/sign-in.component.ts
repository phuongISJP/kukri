import { agencyIdParam } from './../../../../kukri-accesstrade-publisher-dashboard/src/app/shared/constants/common';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AuthService, SocialUser, GoogleLoginProvider } from 'angularx-social-login';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseComponent } from '../shared/components/base.component';
import {
    countryCodes,
    documentUrl,
    localStorageName,
    socialNetworkType,
    siteStatus,
    aes256IV,
    aes256Key
} from '../shared/constants';
import { InfluencerUser, Site } from '../shared/models';
import { AuthService as AccessTradeAuthService, JwtService, SiteService, CryptoService } from '../shared/services';
import { take } from 'rxjs/operators';
import { isNumeric } from 'rxjs/internal-compatibility';

@Component( {
    selector: 'app-login',
    templateUrl: './sign-in.component.html',
    styleUrls: [
        './sign-in.component.css',
        '../../../node_modules/bootstrap-social/bootstrap-social.css',
        '../../../node_modules/bootstrap-social/assets/css/font-awesome.css'
    ],
    encapsulation: ViewEncapsulation.None,
})

export class SignInComponent extends BaseComponent implements OnInit {
    socialUser: SocialUser;
    isLoggedIn: boolean = false;
    countryCode: string = countryCodes.malaysia;
    photoUrl = 'assets/images/welcome.png';
    readonly owlCarouselOptions = {
        loop: false,
        items: 1,
        dots: false
    };
    constructor( private authService: AuthService,
        private accessTradeAuthService: AccessTradeAuthService,
        private jwtService: JwtService,
        private router: Router,
        private siteService: SiteService,
        private route: ActivatedRoute,
        private cryptoService: CryptoService) {
        super();
    }

    ngOnInit() {
        this.signOut();
        this.saveCountryCode();
    }

    saveCountryCode() {
        localStorage.setItem( localStorageName.countryCode, countryCodes.malaysia );
        this.jwtService.setTimestampApiPath( countryCodes.malaysia );
    }

    signIn(){
        this.showLoader();
        this.authService.signIn( GoogleLoginProvider.PROVIDER_ID ).then((socialUser: SocialUser) => {
            this.socialUser = socialUser;
            this.isLoggedIn = ( this.socialUser != null );
            if ( this.isLoggedIn ) {
                this.accessTradeAuthService.authenticateOauth( this.createUser() ).subscribe(
                    success => {
                        this.photoUrl = socialUser.photoUrl;
                        this.jwtService.loadAuthInfo();
                        this.setCurrentSite( this.completeSignInAction );
                    },
                    error => {
                        this.hideLoader();
                        this.isLoggedIn = false;
                        this.socialUser = null;
                    }
                );
            } else {
                this.hideLoader();
            }
        }).catch(
            error => {
                console.log( 'Error occurs while logging in: ' + error );
                this.hideLoader();
            }
        );
    }

    signOut() {
        this.showLoader();
        this.isLoggedIn = false;
        this.socialUser = new SocialUser;
        this.authService.authState.pipe(take(1)).subscribe((socialUser: SocialUser) => {
            if ( socialUser != null ) {
                this.authService.signOut().then(() => this.hideLoader());
            } else {
                this.hideLoader();
            }
        });
        this.accessTradeAuthService.signOut();
    }

    createUser(): InfluencerUser {
        const influencerUser: InfluencerUser = new InfluencerUser();
        influencerUser.countryCode = this.countryCode;
        influencerUser.socialNetworkType = socialNetworkType.google;
        influencerUser.socialNetworkId = this.socialUser.id;
        influencerUser.socialNetworkAuthToken = this.socialUser.authToken;
        influencerUser.firstName = this.socialUser.firstName;
        influencerUser.lastName = this.socialUser.lastName;
        influencerUser.middleName = this.getMiddleNameFromName();
        influencerUser.email = this.socialUser.email;
        influencerUser.profilePictureUrl = this.socialUser.photoUrl;
        influencerUser.referralId = this.getReferralId();
        influencerUser.agencyId = this.getAgencyId();
        return influencerUser;
    }

    get termsOfServiceUrl(): string {
        return `${documentUrl}tos/ACCESSTRADE_${this.countryCode}_TOS_FOR_PUBLISHER.pdf`;
    }

    get privacyPolicyUrl(): string {
        return `${documentUrl}pp/ACCESSTRADE_${this.countryCode}_PRIVACY_POLICY.pdf`;
    }

    setCurrentSite( doNext ) {
        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                const approvedSite = sites.find( site => site.status == siteStatus.approved );
                this.siteService.setCurrentSiteId( approvedSite ? approvedSite.id : null )
                doNext();
            }
        );
    }

    completeSignInAction = () => {
        this.hideLoader();
        this.router.navigate( ['/dashboard'] );
    }

    getMiddleNameFromName(): string {
        return this.socialUser.name.substring( this.socialUser.firstName.length, this.socialUser.name.length - this.socialUser.lastName.length ).trim();
    }

    getReferralId(): number {
        try {
            const decryptedReferralId = this.cryptoService.decryptAES256(
                    this.getParameter('referral_id'), aes256Key, aes256IV )
                    .match( /\d/g ).join( "" );
            const referralId: number = Number( decryptedReferralId );
            if ( !isNaN( referralId ) && referralId > 0 ) {
                return referralId;
            }
        } catch ( error ) {
            // do nothing.
        }
        return null;
    }

    getParameter( parameterName: string ): string {
        return this.route.snapshot.queryParams[parameterName];
    }

    getAgencyId() {
        return isNumeric(this.getParameter(agencyIdParam)) ? Number(this.getParameter(agencyIdParam)) : 0;
    }
}
