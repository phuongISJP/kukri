import { NgModule } from '@angular/core';
import { StoreModule as NgRxStoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { campaignsFeatureKey } from './states/campaigns.state';
import { campaignsReducer } from './reducers/campaigns.reducer';
import { CampaignsEffects } from './effects/campaigns.effects';

@NgModule( {
    declarations: [],
    imports: [
        NgRxStoreModule.forFeature( campaignsFeatureKey, campaignsReducer ),
        EffectsModule.forFeature( [CampaignsEffects] ),
    ]
} )
export class StoreModule {
}
