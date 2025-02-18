import {
    Component,
    Input,
    OnChanges,
    OnDestroy,
    OnInit,
    SimpleChanges
} from '@angular/core';
import { Campaign } from '../../models';
import { Subscription } from "rxjs";
import { AppState } from "../../../store/app.state";
import { Store } from "@ngrx/store";
import { selectCurrency } from "../../../store/selectors/account.selectors";


@Component( {
    selector: 'latest-campaigns',
    templateUrl: './latest-campaigns.component.html',
    styleUrls: ['latest-campaigns.component.scss']
} )
export class LatestCampaignsComponent implements OnInit, OnChanges, OnDestroy {
    @Input() title = 'New campaigns';
    @Input() campaigns: Campaign[] = [];
    @Input() columns = 2;
    @Input() maxItemsPerColumn = 3;
    @Input() currencyCode = '';
    campaignsPages: Campaign[][][] = [];
    currentPageItems: Campaign[][] = [];
    noImagePath = 'assets/images/no-image.png';
    totalPages: number;
    currentPage = 1;
    currencyCode: string;
    subscriptionGetCurrency: Subscription;

    constructor(
        private store: Store<AppState>
    ) {
    }

    ngOnInit() {
        this.setCurrency();
    }

    ngOnDestroy() {
        if ( this.subscriptionGetCurrency ) {
            this.subscriptionGetCurrency.unsubscribe();
        }
    }

    setCurrency(): void {
        this.subscriptionGetCurrency = this.store.select( selectCurrency ).subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }

    splitArrayIntoColumns = () => {
        this.campaignsPages = [];
        const maxItemsPerPage = this.columns * this.maxItemsPerColumn;
        if ( this.campaigns && this.campaigns.length > 0 ) {
            this.campaigns.forEach( ( item, index ) => {
                const pageIndex = Math.floor( index / maxItemsPerPage );
                const columnIndex = Math.floor( (index % maxItemsPerPage) / this.maxItemsPerColumn );
                if ( !this.campaignsPages[pageIndex] ) {
                    this.campaignsPages[pageIndex] = Array.from( { length: this.columns }, () => [] );
                }
                this.campaignsPages[pageIndex][columnIndex].push( item );
            } );
            this.totalPages = Math.ceil( this.campaigns.length / maxItemsPerPage );
            this.currentPageItems = this.campaignsPages[0];
        }
    }

    ngOnChanges( changes: SimpleChanges ) {
        if ( (changes.campaigns && changes.campaigns.currentValue) || (changes.columns && changes.columns.currentValue) ) {
            this.splitArrayIntoColumns();
        }
    }

    onPageChange( $event: number ) {
        this.currentPageItems = this.campaignsPages[$event];
    }
}
