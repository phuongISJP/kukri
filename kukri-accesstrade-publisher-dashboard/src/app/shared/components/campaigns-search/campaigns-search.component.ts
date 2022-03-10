import { Component } from '@angular/core';
import { Item, ItemGroup } from 'src/app';

@Component({
  selector: 'app-campaigns-search',
  templateUrl: './campaigns-search.component.html',
  styleUrls: ['./campaigns-search.component.css']
})
export class CampaignsSearchComponent {

    keyword: string;
    campaignCategories: ItemGroup[] = [];
    campaignTypes: ItemGroup[] = [];
    countries: ItemGroup[] = [];

    selectedCampaignCategories: Item[] = [];
    selectedCampaignTypes: Item[] = [];
    selectedCountries: Item[] = [];

    constructor() { }

    ngOnInit() {
    }

    onCampaignCategoryChanged( selectedCampaignCategories: ItemGroup[] ) {
        this.selectedCampaignCategories = selectedCampaignCategories;
    }

    onCampaignTypeChanged( selectedCampaignTypes: ItemGroup[] ) {
        this.selectedCampaignTypes = selectedCampaignTypes;
    }

    onCountryChanged( selectedCountries: ItemGroup[] ) {
        this.selectedCountries = selectedCountries;
    }

    search() {
    }
}
