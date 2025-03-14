import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CampaignsGroupBlockComponent } from '../components';
import { PagingControllerModule } from './paging-controller.module';
import { PipesModule } from './pipes.module';
import { TutorialTooltipModule } from './tutorial-tooltip.module';

@NgModule({
  declarations: [ CampaignsGroupBlockComponent ],
  imports: [
    CommonModule,
    PagingControllerModule,
    PipesModule,
    TranslateModule.forRoot(),
    RouterModule,
    FormsModule,
    TutorialTooltipModule,
  ],
  exports: [ CampaignsGroupBlockComponent ],
})
export class CampaignsGroupBlockModule {
}
