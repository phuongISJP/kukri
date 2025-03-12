import { NgModule } from '@angular/core';
import { MiniCampaignListComponent } from '../components';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { PipesModule } from './pipes.module';
import { LoaderModule } from './loader.module';

@NgModule( {
    declarations: [MiniCampaignListComponent],
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        RouterModule,
        PipesModule,
        LoaderModule
    ],
    exports: [MiniCampaignListComponent]
} )
export class MiniCampaignListModule {
}
