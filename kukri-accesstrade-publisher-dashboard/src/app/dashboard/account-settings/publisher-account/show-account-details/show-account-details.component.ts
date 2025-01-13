import { Component, OnDestroy, OnInit } from '@angular/core';
import {
    addPhotoIcon,
    CertificateApprovalStatus,
    CorporateAccount,
    CountryService,
    idCardIcon,
    IndividualAccount,
    NONE_VALUE,
    pdfIcon,
} from '../../../../shared';
import { env } from '../../../../../environments/environment';
import { Store } from '@ngrx/store';
import { selectAccountDetails, selectAccountError, selectGetAccountLoading } from '../../../../store/selectors/account.selectors';
import { Subscription } from 'rxjs/Subscription';
import { selectIsLegacyPublisherIdentificationDataEnabled } from '../../../../store/selectors/country.selectors';
import { AppState } from '../../../../store/app.state';
import { selectDeviceType } from '../../../../store/selectors/devices.selectors';
import { MatDialog } from '@angular/material/dialog';
import { UpdateIndividualAccountComponent } from '../update-account-details/update-individual-account/update-individual-account.component';
import { UpdateCorporateAccountComponent } from '../update-account-details/update-corporate-account/update-corporate-account.component';

@Component( {
    templateUrl: 'show-account-details.component.html',
    styleUrls: ['show-account-details.component.scss']
} )

export class ShowAccountDetailsComponent implements OnInit, OnDestroy {
    individual = new IndividualAccount();
    corporate = new CorporateAccount();
    isLoading = true;
    isFailed = false;
    accountType: string;
    isIndividual = true;
    isLegacyPublisherIdentificationDataEnabled = false;
    certificateApprovalStatus = CertificateApprovalStatus;
    pdfIcon = pdfIcon;
    idCardIcon = idCardIcon;
    addPhotoIcon = addPhotoIcon;
    subscriptions: Subscription[] = [];
    isMobile: boolean;
    fullAddress: string;
    fullName: string;
    protected readonly env = env;
    protected readonly NONE_VALUE = NONE_VALUE;

    constructor(
        protected countryService: CountryService,
        protected store: Store<AppState>,
        protected dialog: MatDialog
    ) {
    }

    ngOnInit() {
        this.subscriptions.push(
            this.store.select( selectDeviceType ).subscribe( deviceType => {
                this.isMobile = deviceType.isMobile;
            } )
        );
        this.subscriptions.push(
            this.store.select( selectAccountDetails ).subscribe( ( { accountDetails, isIndividualAccount } ) => {
                this.isIndividual = isIndividualAccount;
                if ( accountDetails ) {
                    const account = this.isIndividual ? this.individual = accountDetails : this.corporate = accountDetails;
                    this.fullAddress = this.generateAddress( account.address, account.province, account.city, account.zipCode );
                    if ( this.isIndividual ) {
                        this.fullName = this.generateFullName( account.firstName, account.lastName );
                    } else {
                        this.fullName = this.generateFullName( this.corporate.contactFirstName, this.corporate.contactLastName );
                    }
                }
            } )
        );

        this.subscriptions.push(
            this.store.select( selectGetAccountLoading ).subscribe( loading => this.isLoading = loading )
        );

        this.subscriptions.push(
            this.store.select( selectAccountError ).subscribe( error => this.isFailed = error )
        );

        this.subscriptions.push(
            this.store.select( selectIsLegacyPublisherIdentificationDataEnabled ).subscribe(
                enabled => this.isLegacyPublisherIdentificationDataEnabled = enabled )
        );
    }

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
    }

    isPdfFile( link: string ) {
        return link && link.toLowerCase().endsWith( '.pdf' );
    }

    openEditAccountDialog() {
        const config = {
            data: this.isIndividual ? { ...this.individual } : { ...this.corporate },
            width:  '640px',
            disableClose: true,
            panelClass: 'flexible-screen-dialog'
        };
        if ( this.isIndividual ) {
            this.dialog.open( UpdateIndividualAccountComponent, config );
        } else {
            this.dialog.open( UpdateCorporateAccountComponent, config );
        }
    }

    private generateAddress( address: string, province: string, city: string, zipCode: string ) {
        return [address, province, city, zipCode].filter( Boolean ).join( ', ' );
    }

    private generateFullName( firstName: string, lastName: string ) {
        return [firstName, lastName].filter( Boolean ).join( ' ' );
    }
}
