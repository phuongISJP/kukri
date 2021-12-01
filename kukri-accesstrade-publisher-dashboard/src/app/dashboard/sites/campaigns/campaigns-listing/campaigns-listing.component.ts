import { UnescapePipe } from '../../../../shared/pipes/common/unescape.pipe';
import { LocalizationService } from '../../../../shared/services/common/localization.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { CampaignService, CategoryService, FileService, SiteService, VoucherService } from 'src/app/shared';
import { Promo, PromoCategory, VoucherConditions, VoucherType } from '../../../../shared/models/voucher/voucher.model';
import { Component, HostListener, OnInit } from '@angular/core';
import { Item, ItemGroup, localStorageName } from 'src/app';
import { maxRecordPerPage } from 'src/app/shared/constants/voucher/voucher';
import { hasCategoryChildren} from '../../../../shared/constants';

const maxNumberOfDocuments = 500;
const startIndexInit = 1;

@Component( {
    selector: 'app-campaigns-listing',
    templateUrl: './campaigns-listing.component.html',
    styleUrls: ['./campaigns-listing.component.css']
} )
export class CampaignsListingComponent implements OnInit {

    categoryGroups: ItemGroup[] = [];
    selectedCategories: ItemGroup[] = [];
    hasCategoryChildren: boolean = hasCategoryChildren;

    countSelectedCampaign=3;

    constructor( private categoryService: CategoryService ) { }

    ngOnInit() {
        this.categoryService.getCategories().subscribe( categories => {
            console.log(categories);
            this.categoryGroups = categories;
        } );
    }

    onCategoryChanged( selectedCategories: ItemGroup[] ) {
        this.selectedCategories = selectedCategories;
    }

}
