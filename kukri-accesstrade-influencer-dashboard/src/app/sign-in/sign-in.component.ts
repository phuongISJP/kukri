import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AuthService, FacebookLoginProvider, SocialUser } from 'angularx-social-login';
import { Router } from '@angular/router';
import {
    countryCodes,
    documentUrl,
    localStorageName,
    socialNetworkType
} from '../shared/constants';
import { InfluencerUser } from '../shared/models';
import { AuthService as AccessTradeAuthService, JwtService } from '../shared/services';
import { NgbModalRef, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { env } from '../../environments/environment'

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

export class SignInComponent implements OnInit {
    socialUser: SocialUser;
    isLoggedIn: boolean = false;
    countryCode: string = countryCodes.malaysia;
    modalRef: NgbModalRef | any;
    photoUrl = 'assets/images/welcome.png';
    readonly owlCarouselOptions = {
        loop: false,
        items: 1,
        dots: false
    };

    constructor( private authService: AuthService,
        private accessTradeAuthService: AccessTradeAuthService,
        private jwtService: JwtService,
        private router: Router) {
    }

    ngOnInit() {
        this.signOut();
        this.saveCountryCode();
    }

    saveCountryCode() {
        localStorage.setItem( localStorageName.countryCode, countryCodes.malaysia );
    }

    signInWithFacebook() {
        this.authService.signIn( FacebookLoginProvider.PROVIDER_ID ).then((socialUser: SocialUser) => {
            this.socialUser = socialUser;
            this.isLoggedIn = ( this.socialUser != null );
            if ( this.isLoggedIn ) {
                this.photoUrl = socialUser.photoUrl;
                this.accessTradeAuthService.authenticateOauth( this.createFacebookUser() ).subscribe(
                    success => {
                        this.jwtService.loadAuthInfo();
                        this.router.navigate( ['/dashboard'] );
                    },
                    error => {
                        this.isLoggedIn = false;
                        this.socialUser = null;
                    }
                );
            }
        }).catch(
            error => { console.log( 'logged in Error: ' + error ); }
        );
    }

    signOut() {
        this.isLoggedIn = false;
        this.socialUser = new SocialUser;
        this.authService.authState.subscribe((socialUser: SocialUser) => {
            if ( socialUser != null ) {
                this.authService.signOut();
            }
        });
        this.accessTradeAuthService.signOut();
    }

    createFacebookUser(): any {
        const influencerUser: InfluencerUser = new InfluencerUser();
        influencerUser.countryCode = this.countryCode;
        influencerUser.socialNetworkType = socialNetworkType.facebook;
        influencerUser.socialNetworkId = this.socialUser.id;
        influencerUser.socialNetworkAuthToken = this.socialUser.authToken;
        influencerUser.firstName = this.socialUser.firstName;
        influencerUser.lastName = this.socialUser.lastName;
        influencerUser.email = this.socialUser.email;
        return influencerUser;
    }

    get termsOfServiceUrl(): string {
        return `${documentUrl}tos/ACCESSTRADE_${this.countryCode}_TOS_FOR_PUBLISHER.pdf`;
    }

    get privacyPolicyUrl(): string {
        return `${documentUrl}pp/ACCESSTRADE_${this.countryCode}_PRIVACY_POLICY_FOR_PUBLISHER.pdf`;
    }
}
