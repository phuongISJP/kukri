import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../../shared/modules';
import { InvitationUrlComponent } from './invitation-url.component';
import { PublisherAccountService, ReferralService, CampaignService } from '../../../shared';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule
    ],
    providers: [PublisherAccountService, ReferralService, CampaignService],
    declarations: [InvitationUrlComponent],
    exports: [InvitationUrlComponent]
} )

export class InvitationUrlModule { }
