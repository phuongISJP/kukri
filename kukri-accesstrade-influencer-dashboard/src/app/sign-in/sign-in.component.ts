import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AuthService, FacebookLoginProvider, SocialUser } from 'angularx-social-login';
import { Router } from '@angular/router';
import { Country, Item } from '../shared/models';
import { CountryService } from '../shared/services';
import { localStorageName, documentUrl, defaultLanguageByCountryCode } from '../shared/constants';
import { NgbModal, NgbModalRef, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { env } from '../../environments/environment'
import { forkJoin } from 'rxjs';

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
    readonly owlcarouselOptions = {
        loop: false,
        items: 1,
        dots: false
    };

    constructor( private authService: AuthService,
        private modalService: NgbModal,
        private countryService: CountryService,
        private router: Router) {
    }

    ngOnInit() {
        this.countryService.getCountries().subscribe(( countries: Country[] ) => {
            this.countries = countries;
            this.country = countries[0];
            this.setLanguages();
        });
        this.authService.authState.subscribe(( socialUser ) => {
            this.socialUser = socialUser;
            this.isLoggedIn = ( this.socialUser != null );
            if ( this.isLoggedIn ) {
                this.storeUser();
                this.photoUrl = this.socialUser.photoUrl;
            }
        });
    }

    signInWithFacebook() {
        this.authService.signIn( FacebookLoginProvider.PROVIDER_ID ).then((socialUser: SocialUser) => {
            this.socialUser = socialUser;
            this.isLoggedIn = ( this.socialUser != null );
            if ( this.isLoggedIn ) {
                this.storeUser();
            }
            this.router.navigate( ['/dashboard'] );
        }).catch(error => {});
    }

    signOut() {
        this.isLoggedIn = false;
        this.socialUser = new SocialUser;
        this.authService.signOut();
        this.removeUser();
    }

    open( modal ) {
        this.modalRef = this.modalService.open( modal );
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
