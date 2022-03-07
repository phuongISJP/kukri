import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { TranslateModule } from "@ngx-translate/core";;
import { CampaignsSearchComponent } from "../components/campaigns-search/campaigns-search.component";

import { SearchCheckboxModule } from './search-checkbox.module';


@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        SearchCheckboxModule
    ],
    declarations: [ CampaignsSearchComponent ],
    exports: [ CampaignsSearchComponent ]
} )
export class CampaignsSearchModule {
}