import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { TranslateModule } from "@ngx-translate/core";;
import { CampaignsSearchComponent } from "../components/campaigns-search/campaigns-search.component";
import { SearchCheckboxModule } from './search-checkbox.module';
import { FormsModule } from '@angular/forms';
import { LoaderModule } from './loader.module';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        SearchCheckboxModule,
        FormsModule,
        LoaderModule
    ],
    declarations: [ CampaignsSearchComponent ],
    exports: [ CampaignsSearchComponent ]
} )
export class CampaignsSearchModule {
}