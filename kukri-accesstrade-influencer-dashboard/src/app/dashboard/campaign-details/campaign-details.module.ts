import { NgModule } from '@angular/core';
import { PipesModule } from '../../shared/modules/pipes.module';
import { CampaignDetailsComponent } from './campaign-details.component';
import { BaseModule } from 'src/app/shared/modules';
import {SanitizeHtmlPipe} from '../../shared';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule
    ],
    declarations: [CampaignDetailsComponent],
    exports: [CampaignDetailsComponent],
    providers: [SanitizeHtmlPipe]
})

export class CampaignDetailsModule { }