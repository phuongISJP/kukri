import { UnescapePipe } from './../../../../shared/pipes/common/unescape.pipe';
import { LocalizationService } from './../../../../shared/services/common/localization.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { CampaignService, FileService, SiteService, VoucherService } from 'src/app/shared';
import { Promo, PromoCategory, promoCSVColumnNames, VoucherConditions, VoucherType, promoCSVFields } from './../../../../shared/models/voucher/voucher.model';
import { Component, HostListener, OnInit } from '@angular/core';
import { Item, ItemGroup, localStorageName } from 'src/app';
import { maxRecordPerPage } from 'src/app/shared/constants/voucher/voucher';
import { DatePipe } from '@angular/common';

const maxNumberOfDocuments = 500;
const startIndexInit = 1;

@Component( {
    selector: 'app-vouchers',
    templateUrl: './vouchers.component.html',
    styleUrls: ['./vouchers.component.css']
} )
export class VouchersComponent implements OnInit {

    panelOpenState: boolean[] = [];
    hasCode = true;

    campaignsForSelector = [];

    progressBarClass: Record<string, boolean> = {};
    currentPromoLeftClass: Record<string, boolean> = {};

    readonly types: ItemGroup[] = [
        new ItemGroup( VoucherType.ALL ),
        new ItemGroup( VoucherType.CODES ),
        new ItemGroup( VoucherType.OTHERS )
    ];

    selectedType: Item = this.types[0];
    conditions: VoucherConditions;
    selectedCampaign: Item;

    promoCategories = [];
    selectedPromoCategory = "All";
    startIndex: number = 1;
    isSearching: boolean = false;
    isLimitReached: boolean = false;
    isNoMoreResult: boolean = false;
    promos = [];
    isScrolled = false;
    isScrollUp = false;
    stopScrollLoading = false;
    isLoading = true;
    alertCopiedLink: boolean;
    alertCopiedPromoCode: boolean;

    constructor( private campaignService: CampaignService,
        private siteService: SiteService,
        private voucherService: VoucherService,
        private ngNavigatorShareService: NgNavigatorShareService,
        private fileService: FileService,
        private localizationService: LocalizationService
    ) { }

    ngOnInit() {
        this.isLoading = true;
        this.initConditions();
        this.loadConditions( localStorageName.voucher );
        this.loadCampaigns();
        this.loadPromoCategories();
        this.loadPromos();
    }

    initConditions() {
        this.conditions = new VoucherConditions();
    }

    loadConditions( localStorageName: string ) {
        let conditions: any = JSON.parse( localStorage.getItem( localStorageName ) );
        if ( !conditions ) {
            return;
        }
        this.conditions = conditions;
        if ( this.conditions.selectedCampaignId && Number( this.conditions.selectedCampaignId ) != 0 ) {
            this.selectedCampaign = new ItemGroup( this.conditions.selectedCampaignName, this.conditions.selectedCampaignId );
        }
        if ( this.conditions.type ) {
            this.selectedType = new ItemGroup( this.conditions.type, this.conditions.type );
        }
    }

    loadCampaigns() {
        this.campaignService.getCampaignsAvailableForPromos( this.siteService.getCurrentSiteId() ).subscribe(
            ( campaigns: ItemGroup[] ) => {
                this.campaignsForSelector = campaigns;
            } );
    }

    loadPromoCategories() {
        this.voucherService.getPromoCategories( this.siteService.getCurrentSiteId(), this.conditions ).subscribe(( promoCategories: PromoCategory[] ) => {
            this.promoCategories = promoCategories;
        } )
    }

    loadPromos() {
        this.voucherService.getPromos( this.siteService.getCurrentSiteId(), this.conditions, this.selectedPromoCategory, maxRecordPerPage, this.startIndex ).subscribe(
            ( promos: Promo[] ) => {
                this.promos = promos;
                this.isLoading = false;
                this.isSearching = false;
                this.stopScrollLoading = ( this.promos.length - this.startIndex + 1 ) < maxRecordPerPage;
            }
        );
    }

    loadMorePromos() {
        this.isSearching = true;
        this.voucherService.getPromos( this.siteService.getCurrentSiteId(), this.conditions, this.selectedPromoCategory, maxRecordPerPage, this.startIndex ).subscribe(
            ( promos: Promo[] ) => {
                if ( promos.length > 0 ) {
                    this.promos = this.promos.concat( promos );
                } else {
                    this.isNoMoreResult = true;
                }
                this.isSearching = false;
                this.stopScrollLoading = ( this.promos.length - this.startIndex + 1 ) < maxRecordPerPage;
            }
        );
    }

    search() {
        this.startIndex = startIndexInit;
        this.isSearching = true;
        this.isLoading = true;
        this.setConditions();
        localStorage.setItem( localStorageName.voucher, JSON.stringify( this.conditions ) );
        this.loadPromoCategories();
        this.loadPromos();
    }

    changeTab( promoCategoryId: string ) {
        this.isLoading = true;
        this.voucherService.getPromos( this.siteService.getCurrentSiteId(), this.conditions, promoCategoryId, maxRecordPerPage, startIndexInit ).subscribe(
            ( promos: Promo[] ) => {
                this.startIndex = startIndexInit;
                this.selectedPromoCategory = promoCategoryId;
                this.promos = promos;
                this.isLoading = false;
                this.stopScrollLoading = ( this.promos.length - this.startIndex + 1 ) < maxRecordPerPage;
            }
        );
    }

    onCampaignChanged( selectedCampaign: Item ) {
        this.selectedCampaign = selectedCampaign;
        
    }

    onTypeChanged( selectedType: Item ) {
        this.selectedType = selectedType;
    }

    getProgress( remainDays: number ): number {
        if ( remainDays <= 5 ) {
            return 50;
        } else if ( remainDays <= 100 ) {
            return 75;
        } else {
            return 100;
        }
    }

    share( affiliateLink: string ) {
        this.ngNavigatorShareService.share( {
            title: '',
            url: affiliateLink,
            files: []
        } ).then(() => {
            return;
        } ).catch(( error ) => {
            console.log( 'Error occurs while sharing in: ' + error );
        } );
    }

    downloadImage( url: string, campaignName: string ) {
        fetch( url.replace('https://', 'https://s3.ap-southeast-1.amazonaws.com/') )
            .then( resp => resp.blob() )
            .then( resp => this.fileService.downloadBinaryFile( resp, campaignName, resp.type ) );
    }

    exportCSVFile() {
        this.voucherService.getPromos( this.siteService.getCurrentSiteId(), new VoucherConditions(), "All", null, null ).subscribe(( promos: Promo[] ) => {
            let exportData: string[][] = [];
            exportData.push( promoCSVColumnNames.map( columnName => this.localizationService.localize( columnName ) ) );
            exportData = exportData.concat( promos.map( value => {
                let promosTemp = [];
                Object.values( promoCSVFields ).map( key => {
                    if (value[key]) {
                        if ( key === "categoryIds" ) {
                            promosTemp.push( value[key].map(
                                categoryName => this.localizationService.localize( categoryName )
                            ).join( ", " ) );
                        } else if ( key === "startDate" || key === "endDate" ) {
                            promosTemp.push( this.getDateTimeFormat( value[key] ) );
                        } else if (key === "campaignName" || key === "title" || key === "description") {
                            promosTemp.push( this.decodeMessege( value[key] ) );
                        } else {
                            promosTemp.push( value[key].toString() );
                        }
                    } else {
                        promosTemp.push("");
                    }
                    
                } );
                return promosTemp;
            } ) );
            this.fileService.downloadCSVFile( exportData, "Promo_List_" + this.getCurrentDate() );
        } );
    }

    getCurrentDate() {
        return new Date().toISOString().split( 'T' )[0];
    }

    lastScrollTop = 0;
    @HostListener( 'window:scroll', [] )
    onScroll() {
        this.showBackToTop();
    }

    onScrollDown() {
        if ( ( this.startIndex + maxRecordPerPage ) > maxNumberOfDocuments ) {
            this.isLimitReached = true;
        } else {
            if ( !this.isSearching && !this.stopScrollLoading ) {
                this.startIndex += maxRecordPerPage;
                this.loadMorePromos();
            }
        }
    }

    showBackToTop() {
        this.isScrolled = document.body.scrollTop > 20 || document.documentElement.scrollTop > 20;
        const nowScrollTop = document.body.scrollTop;
        if (nowScrollTop > this.lastScrollTop) {
            this.isScrollUp = false;
        } else {
            this.isScrollUp = true;
        }
        this.lastScrollTop = nowScrollTop;
    }

    backToTop() {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    }

    getDateTimeFormat( date: Date ): string {
        return new DatePipe('en-US').transform(date, 'yyyy-MM-dd HH:mm:ss');
    }

    getCategoriesName(categoriesName: string[]): string {
        return categoriesName.map(categoryName => this.localizationService.localize(categoryName)).join(", ");
    }
    
    decodeMessege(message: string) {
        return new UnescapePipe().transform(message);
    }

    onCopyPromoCode( ) {
        this.alertCopiedPromoCode = !this.alertCopiedPromoCode;
    }

    onCopyLink( ) {
        this.alertCopiedLink = !this.alertCopiedLink;
    }
    
    getHasCodeClass(code: string): any {
        return {
            'has-code': code !== '',
            'has-no-code': code === ''
        }
    }

    getProgressBarClass(remainDays: number): any {
        return {
            'progress-bar-success': remainDays > 5,
            'progress-bar-danger': remainDays <= 5
        }
    }

    private setConditions() {
        if (this.selectedCampaign != null) {
            this.conditions.selectedCampaignId = Number(this.selectedCampaign.value);
            this.conditions.selectedCampaignName = this.selectedCampaign.name;
        } else {
            this.conditions.selectedCampaignId = null;
            this.conditions.selectedCampaignName = null;
        }
        this.conditions.type = this.selectedType != null ? this.selectedType.name : null;
    }
}
