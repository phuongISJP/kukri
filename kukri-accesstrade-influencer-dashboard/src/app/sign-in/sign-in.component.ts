import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AuthService, FacebookLoginProvider, SocialUser } from 'angularx-social-login';
import { Router } from '@angular/router';
import {
    countryCodes,
    documentUrl,
    socialNetworkType
} from '../shared/constants';
import { SignIn } from '../shared/models';
import { AuthService as AccessTradeAushService, JwtService } from '../shared/services';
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
        private accessTradeAushService: AccessTradeAushService,
        private jwtService: JwtService,
        private router: Router) {
    }

    ngOnInit() {
        this.signOut();
    }

    signInWithFacebook() {
        this.authService.signIn( FacebookLoginProvider.PROVIDER_ID ).then((socialUser: SocialUser) => {
            this.socialUser = socialUser;
            this.isLoggedIn = ( this.socialUser != null );
            if ( this.isLoggedIn ) {
                this.photoUrl = socialUser.photoUrl;
                this.accessTradeAushService.authenticateOauth( this.createSignIn() ).subscribe(
                        () => {
                            this.jwtService.loadAuthInfo();
                            this.router.navigate( ['/dashboard'] );
                        },
                        error => {
                            this.isLoggedIn = false;
                            console.log( error  );
                        }
                );
            }
        }).catch(
                error => { console.log( 'logged in Error' );console.log(error); }
        );
    }

    signOut() {
        this.isLoggedIn = false;
        this.socialUser = new SocialUser;
        this.authService.signOut();
        this.accessTradeAushService.signOut();
    }
    
    createSignIn(): any {
        const signIn: SignIn = new SignIn();
        signIn.countryCode = this.countryCode;
        signIn.socialNetworkType = socialNetworkType.facebook;
        signIn.socialNetworkId = this.socialUser.id;
        signIn.authToken = this.socialUser.authToken;
        signIn.firstName = this.socialUser.firstName;
        signIn.lastName = this.socialUser.lastName;
        signIn.email = this.socialUser.email;
        return signIn;
    }

    get termsOfServiceUrl(): string {
        return `${documentUrl}tos/ACCESSTRADE_${this.countryCode}_TOS_FOR_PUBLISHER.pdf`;
    }

    get privacyPolicyUrl(): string {
        return `${documentUrl}pp/ACCESSTRADE_${this.countryCode}_PRIVACY_POLICY_FOR_PUBLISHER.pdf`;
    }
}
