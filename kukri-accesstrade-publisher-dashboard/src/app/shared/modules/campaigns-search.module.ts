import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { CampaignsSearchComponent } from '../components';
import { SearchCheckboxModule } from './search-checkbox.module';
import { FormsModule } from '@angular/forms';
import { LoaderModule } from './loader.module';

@NgModule( {
    declarations: [ CampaignsSearchComponent ],
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        SearchCheckboxModule,
        FormsModule,
        LoaderModule
    ],
    exports: [ CampaignsSearchComponent ]
} )
export class CampaignsSearchModule {
}
