import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GoogleLoginProvider, SocialUser, AuthService } from 'angularx-social-login';
import { aes256IV, aes256Key, AuthService as AccessTradeAuthService, BaseComponent, CryptoService, InfluencerUser, JwtService, localStorageName, LocalStorageService, publisherDashboardForgetPasswordPage, SiteService, socialNetworkType, utmCampaign, utmContent, utmMedium, utmSource, utmTerm } from 'src/app/shared';
import { ResponseStatusCodes } from 'src/app/shared/constants/response';
import { SignIn } from 'src/app/shared/models/sign-in/sign-in.model';
import { env } from 'src/environments/environment';
import * as uuid from 'uuid';
import { agencyIdParam } from '../../../../../kukri-accesstrade-publisher-dashboard/src/app/shared/constants/common';

@Component({
    selector: 'app-accesstrade',
    templateUrl: './accesstrade.component.html',
    styleUrls: ['./accesstrade.component.css']
})
export class AccesstradeComponent extends BaseComponent implements OnInit {

    socialUser: SocialUser;
    account: SignIn = new SignIn();
    isAccountAuthFailed: boolean = false;
    isSystemError: boolean = false;
    isRemembered: boolean = false;
    isNotInfluencer: boolean = false;
    isNotActivated: boolean = false;
    systemErrorTime: string = '';
    correlationId: string = '';
    showPassword: boolean = false;
    langAvailable: {};

    constructor(private authService: AuthService,
        private accessTradeAuthService: AccessTradeAuthService,
        private jwtService: JwtService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private localStorageService: LocalStorageService,
        private cryptoService: CryptoService) {
        super();
    }

    ngOnInit() {
        this.accessTradeAuthService.signOut();
    }

    signInWithAccesstrade() {
        this.isAccountAuthFailed = false;
        this.isSystemError = false;
        this.isNotInfluencer = false;
        this.isNotActivated = false;
        this.correlationId = '';

        this.showLoader();

        if (!this.account.name || !this.account.password) {
            this.hideLoader();
            return;
        }
        this.correlationId = this.getCorrelationId();
        this.accessTradeAuthService.signIn(this.account.name, this.account.password, this.correlationId).subscribe(
            success => {
                this.hideLoader();
                this.jwtService.loadAuthInfo();
                this.saveSingleSignOn();
                this.completeSignInAction();
            },
            (error: Response) => {
                if (error.status == ResponseStatusCodes.unauthorized) {
                    this.isAccountAuthFailed = true;
                } else if (error.status == ResponseStatusCodes.badRequest) {
                    this.isNotInfluencer = true;
                } else {
                    this.isSystemError = true;
                    this.systemErrorTime = this.localStorageService.getStringItem(localStorageName.apiTimestampKey);
                }
                this.hideLoader();
            }
        );
    }

    signInWithGoogle() {
        this.isAccountAuthFailed = false;
        this.isSystemError = false;
        this.isNotInfluencer = false;
        this.isNotActivated = false;
        this.correlationId = '';

        this.correlationId = this.getCorrelationId();
        this.showLoader();
        this.authService.signIn(GoogleLoginProvider.PROVIDER_ID).then((socialUser: SocialUser) => {
            this.socialUser = socialUser;
            if (this.socialUser != null) {
                this.accessTradeAuthService.authenticateOauth(this.createUser(), this.correlationId).subscribe(
                    success => {
                        this.jwtService.loadAuthInfo();
                        this.saveSingleSignOn();
                        this.completeSignInAction();
                    },
                    (error: Response) => {
                        if (error.status == ResponseStatusCodes.badRequest) {
                            this.isNotActivated = true;
                        } else if (error.status == ResponseStatusCodes.notAcceptable) {
                            this.isNotInfluencer = true;
                        } else {
                            this.isSystemError = true;
                            this.systemErrorTime = this.localStorageService.getStringItem(localStorageName.apiTimestampKey);
                        }
                        this.hideLoader();
                        this.socialUser = null;
                    }
                );
            } else {
                this.hideLoader();
            }
        }).catch(
            error => {
                console.log(`[${this.correlationId}] Error occurs while logging in: ${error}`);
                this.hideLoader();
            }
        );
    }

    createUser(): InfluencerUser {
        const influencerUser: InfluencerUser = new InfluencerUser();
        influencerUser.countryCode = localStorage.getItem(localStorageName.countryCode).toUpperCase();
        influencerUser.socialNetworkType = socialNetworkType.google;
        influencerUser.socialNetworkId = this.socialUser.id;
        influencerUser.socialNetworkAuthToken = this.socialUser.authToken;
        influencerUser.firstName = this.socialUser.firstName;
        influencerUser.lastName = this.socialUser.lastName;
        influencerUser.middleName = this.getMiddleNameFromName();
        influencerUser.email = this.socialUser.email;
        influencerUser.profilePictureUrl = this.socialUser.photoUrl;
        influencerUser.referralId = this.getReferralId();
        influencerUser.agencyId = this.getParameter(agencyIdParam);
        const utmParameters = this.getUtmParameters();
        influencerUser.utmSource = utmParameters.get(utmSource) || null;
        influencerUser.utmMedium = utmParameters.get(utmMedium) || null;
        influencerUser.utmContent = utmParameters.get(utmContent) || null;
        influencerUser.utmCampaign = utmParameters.get(utmCampaign) || null;
        influencerUser.utmTerm = utmParameters.get(utmTerm) || null;
        return influencerUser;
    }

    getMiddleNameFromName(): string {
        return this.socialUser.name.substring(this.socialUser.firstName.length, this.socialUser.name.length - this.socialUser.lastName.length).trim();
    }

    getReferralId(): number {
        try {
            const decryptedReferralId = this.cryptoService.decryptAES256(
                this.getParameter('referral_id'), aes256Key, aes256IV)
                .match(/\d/g).join("");
            const referralId: number = Number(decryptedReferralId);
            if (!isNaN(referralId) && referralId > 0) {
                return referralId;
            }
        } catch (error) {
            // do nothing.
        }
        return null;
    }

    getParameter(parameterName: string): string {
        return this.activatedRoute.snapshot.queryParams[parameterName];
    }

    getUtmParameters(): Map<string, string> {
        let parameters = new Map();
        parameters.set(utmSource, this.activatedRoute.snapshot.queryParams[utmSource]);
        parameters.set(utmMedium, this.activatedRoute.snapshot.queryParams[utmMedium]);
        parameters.set(utmContent, this.activatedRoute.snapshot.queryParams[utmContent]);
        parameters.set(utmCampaign, this.activatedRoute.snapshot.queryParams[utmCampaign]);
        parameters.set(utmTerm, this.activatedRoute.snapshot.queryParams[utmTerm]);
        return parameters;
    }

    close() {
        this.redirectWithQueryParams('/sign-in');
    }

    saveSingleSignOn() {
        this.localStorageService.setItem(localStorageName.isSingleSignOn, '');
    }

    completeSignInAction = () => {
        this.hideLoader();
        this.router.navigate(['/dashboard']);
    };

    togglePassword() {
        this.showPassword = !this.showPassword;
    }

    forgetPassword() {
        const countryCode: string = this.localStorageService.getStringItem(localStorageName.countryCode);
        const forgetPasswordUrl: string = this.getPublisherDashboardUrlBy(countryCode) + publisherDashboardForgetPasswordPage;
        this.openNewWindow(forgetPasswordUrl);
    }

    getPublisherDashboardUrlBy(countryCode: string) {
        return env.publisherDashboardUrls[countryCode];
    }

    openNewWindow(url: string) {
        window.open(url, '_blank');
    }

    getCorrelationId(): string {
        return uuid.v4();
    }

    redirectWithQueryParams( targetPath: string ) {
        this.router.navigate( [targetPath], {
            relativeTo: this.activatedRoute,
            queryParams: this.activatedRoute.snapshot.queryParams,
            queryParamsHandling: 'merge',
        } );
    }
}
