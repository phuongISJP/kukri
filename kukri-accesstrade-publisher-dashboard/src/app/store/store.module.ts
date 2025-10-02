import { NgModule } from '@angular/core';
import { StoreModule as NgRxStoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { campaignsFeatureKey } from './states/campaigns.state';
import { campaignsReducer } from './reducers/campaigns.reducer';
import { CampaignsEffects } from './effects/campaigns.effects';
import { AccountEffects } from './effects/account.effects';
import { accountReducer } from './reducers/account.reducer';
import { accountFeatureKey } from './states/account.state';
import { CountryEffects } from './effects/country.effects';
import { countryFeatureKey } from './states/country.state';
import { countryReducer } from './reducers/country.reducer';
import { DevicesEffects } from './effects/devices.effects';
import { devicesReducer } from './reducers/devices.reducer';
import { devicesFeatureKey } from './states/devices.state';
import { PropertiesEffects } from './effects/properties.effects';
import { propertiesFeatureKey } from './states/properties.state';
import { propertiesReducer } from './reducers/properties.reducer';
import { reportFeatureKey } from './states/report.state';
import { reportReducer } from './reducers/report.reducer';
import { FilterPreferencesEffects } from './effects/filter-preferences.effects';
import { filterPreferencesFeatureKey } from './states/filter-preferences.state';
import { filterPreferencesReducer } from './reducers/filter-preferences.reducer';

@NgModule( {
    declarations: [],
    imports: [
        NgRxStoreModule.forFeature( accountFeatureKey, accountReducer ),
        NgRxStoreModule.forFeature( countryFeatureKey, countryReducer ),
        NgRxStoreModule.forFeature( devicesFeatureKey, devicesReducer ),
        NgRxStoreModule.forFeature( propertiesFeatureKey, propertiesReducer ),
        NgRxStoreModule.forFeature(reportFeatureKey, reportReducer),
        NgRxStoreModule.forFeature( campaignsFeatureKey, campaignsReducer ),
        NgRxStoreModule.forFeature( filterPreferencesFeatureKey, filterPreferencesReducer ),
        EffectsModule.forFeature( [AccountEffects, CountryEffects, DevicesEffects, PropertiesEffects, CampaignsEffects, FilterPreferencesEffects] ),
    ]
} )
export class StoreModule {
}
