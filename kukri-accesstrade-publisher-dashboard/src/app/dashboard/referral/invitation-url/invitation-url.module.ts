import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../../shared/modules';
import { ClipModule } from 'ng2-clip';
import { InvitationUrlComponent } from './invitation-url.component';
import { PublisherAccountService, ReferralService, CampaignService, CampaignTabService } from 'src/app/shared';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule,
        PipesModule
    ],
    providers: [PublisherAccountService, ReferralService, CampaignService],
    declarations: [InvitationUrlComponent],
    exports: [InvitationUrlComponent]
} )

export class InvitationUrlModule { }