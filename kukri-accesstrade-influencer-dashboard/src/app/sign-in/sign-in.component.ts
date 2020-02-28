import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AuthService, FacebookLoginProvider, SocialUser } from 'angularx-social-login';
import { Router } from '@angular/router';
import {
    availableCountries,
    defaultLanguageByCountryCode,
    documentUrl,
    localStorageName,
    socialNetworkType   
} from '../shared/constants';
import {
    Country,
    Item,
    SignIn
} from '../shared/models';
import {
    AuthService as AccessTradeAushService, 
    CountryService,
    JwtService
} from '../shared/services';
import { NgbModal, NgbModalRef, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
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
    country: Country = new Country();
    countries: Country[] = [];
    modalRef: NgbModalRef | any;
    language: Item = new Item();
    availableLanguages: Item[] = [];
    availableLanguagesByCountry = env.availableLanguagesByCountry;
    photoUrl = 'assets/images/welcome.png';
    readonly owlCarouselOptions = {
        loop: false,
        items: 1,
        dots: false
    };

    constructor( private authService: AuthService,
        private accessTradeAushService: AccessTradeAushService,
        private countryService: CountryService,
        private jwtService: JwtService,
        private modalService: NgbModal,
        private router: Router) {
    }

    ngOnInit() {
        // this.countryService.getCountries().subscribe(( countries: Country[] ) => {
            // this.countries = countries;
            // this.country = countries[0];
            // this.setLanguages();
        // });
        this.country = availableCountries[0];
console.log(this.country);
        this.setLanguages();

        this.signOut();
        // this.authService.authState.subscribe(( socialUser ) => {
// console.log( socialUser );
            // this.socialUser = socialUser;
            // this.isLoggedInFB = ( this.socialUser != null );
            // if ( this.isLoggedInFB ) {
                // this.storeUser();
                // this.photoUrl = this.socialUser.photoUrl;
// console.log( this.isLoggedInFB );
            // }
        // });
    }

    signInWithFacebook() {
console.log( 'signInWithFacebook' );
        this.authService.signIn( FacebookLoginProvider.PROVIDER_ID ).then((socialUser: SocialUser) => {
console.log( socialUser );
            this.socialUser = socialUser;
            this.isLoggedIn = ( this.socialUser != null );
            if ( this.isLoggedIn ) {
                // this.storeUser();
                try {
                    let signIn: SignIn = new SignIn();
                    signIn.countryCode = this.country.code;
                    signIn.socialNetworkType = socialNetworkType.facebook;
                    signIn.socialNetworkId = socialUser.id;
                    this.accessTradeAushService.authenticateOauth( signIn ).subscribe(
                            account => {
console.log( 'access API and success' );
console.log( account );
console.log( account.userUid );
console.log( account.secretKey );
console.log( account.accountId );
                                this.jwtService.loadAuthInfo();
                                this.router.navigate( ['/dashboard'] );
                            },
                            error => {
                                console.log( error  );
                                console.log( 'access API and error'  );
                            }
                    );
                } catch (e) {
                    console.error(e);
                }
console.log( 'success' );
            }
            this.router.navigate( ['/dashboard'] );
        }).catch(
                error => { console.log( 'logged in Error' );console.log(error); }
        );
    }

    signOut() {
        this.isLoggedIn = false;
        this.socialUser = new SocialUser;
        this.authService.signOut();
        this.accessTradeAushService.signOut();
        // this.removeUser();
console.log( 'signOut' );
    }

    open( modal ) {
        // this.modalRef = this.modalService.open( modal );
    }

    closeCountry( content ) {
        this.modalRef.close();
        this.country = content;
        this.setLanguages();
    }

    closeLanguage( content ) {
        this.modalRef.close();
        this.language = content;
    }

    setLanguages() {
        this.availableLanguages = this.availableLanguagesByCountry[this.country.code];
        this.language = this.availableLanguages.find(
            language => language.name == defaultLanguageByCountryCode.find(
                language => language.name == this.country.code.toLowerCase()
            ).value
        );
    }

    get termsOfServiceUrl(): string {
        return `${documentUrl}tos/ACCESSTRADE_${this.country.code}_TOS_FOR_PUBLISHER.pdf`;
    }

    get privacyPolicyUrl(): string {
        return `${documentUrl}pp/ACCESSTRADE_${this.country.code}_PRIVACY_POLICY_FOR_PUBLISHER.pdf`;
    }

    private removeUser() {
        localStorage.setItem( localStorageName.accountId, '' );
        localStorage.setItem( localStorageName.userUid, '' );
        localStorage.setItem( localStorageName.secretKey, '' );
    }

    private storeUser() {
        localStorage.setItem( localStorageName.accountId, this.socialUser.id );
        localStorage.setItem( localStorageName.userUid, this.socialUser.email );
        localStorage.setItem( localStorageName.secretKey, this.socialUser.authToken );
    }
}
