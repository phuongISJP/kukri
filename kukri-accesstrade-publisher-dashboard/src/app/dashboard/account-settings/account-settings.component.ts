import { Component, OnDestroy, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
    AccountChecking,
    AccountSettingsTabs,
    AccountTabName,
    AccountTabPath,
    BANK_ACCOUNT_TAB_INDEX,
    CountryService,
    deviceBreakPoints,
    ItemTab,
    PagesService,
    PaymentsService,
    PROFILE_TAB_INDEX,
    PROPERTIES_TAB_INDEX,
    PropertyTabPaths,
    SiteService
} from '../../shared';
import { AppState } from '../../store/app.state';
import { Store } from '@ngrx/store';
import { selectAccountSettingChecking } from '../../store/selectors/account.selectors';
import { NoticeType } from '../../shared/models/at-notice/at-nottice.model';
import { Subscription } from 'rxjs/Subscription';

/**
 *    This class represents the lazy loaded HomeComponent.
 */

@Component( {
    templateUrl: 'account-settings.component.html',
    styleUrls: ['account-settings.component.scss']
} )

export class AccountSettingsComponent implements OnInit, OnDestroy {
    constructor(
        protected translate: TranslateService,
        public router: Router,
        protected activatedRoute: ActivatedRoute,
        protected siteService: SiteService,
        protected countryService: CountryService,
        private pagesService: PagesService,
        private store: Store<AppState>
    ) {
        this.pagesService.pageTitle.next( 'Account Settings' );
    }

    countryCode: string;
    minimumInternationalPayment: number;
    isLoading = false;
    notice = 'Fill in your bank account details to ensure prompt payments.';
    accountSettingsTabs: ItemTab[] = AccountSettingsTabs;
    subscriptions: Subscription[] = [];

    protected readonly BANK_ACCOUNT_TAB_INDEX = BANK_ACCOUNT_TAB_INDEX;
    protected readonly window = window;
    protected readonly deviceBreakPoints = deviceBreakPoints;
    protected readonly NoticeType = NoticeType;

    ngOnInit() {
        this.subscriptions.push( this.store.select( selectAccountSettingChecking ).subscribe( ( response: AccountChecking ) => {
            this.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired = !response.isBankAccountValid;
        } ) );

        this.subscriptions.push( this.activatedRoute.url.subscribe( ( val ) => {
            this.setCurrentTab( window.location.href );
        } ) );
    }

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
    }

    navigateTo( tab: ItemTab ) {
        switch ( tab.label ) {
            case AccountTabName.profile:
                this.router.navigate( [AccountTabPath.profile], { relativeTo: this.activatedRoute } );
                break;
            case AccountTabName.bankAccount:
                this.router.navigate( [AccountTabPath.bankAccount], { relativeTo: this.activatedRoute } );
                break;
            case AccountTabName.properties:
                if ( !tab.isRequired ) {
                    this.router.navigate( [AccountTabPath.properties], { relativeTo: this.activatedRoute } );
                } else {
                    this.router.navigate( [PropertyTabPaths.new], { relativeTo: this.activatedRoute } );
                }
                break;
            default:
                this.router.navigate( [AccountTabPath.profile], { relativeTo: this.activatedRoute } );
        }
    }

    setCurrentTab( currentUrl: string ): void {
        this.accountSettingsTabs[PROFILE_TAB_INDEX].isCurrentTab = currentUrl.indexOf( 'publisher-account' ) > -1;
        this.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isCurrentTab = currentUrl.indexOf( 'bank-account' ) > -1;
        this.accountSettingsTabs[PROPERTIES_TAB_INDEX].isCurrentTab = currentUrl.indexOf( 'properties' ) > -1;
    }
}


