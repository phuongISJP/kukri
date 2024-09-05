import { NgModule } from '@angular/core';
import { StoreModule as NgRxStoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { AccountEffects } from './effects/account.effects';
import { accountReducer } from './reducers/account.reducer';
import { accountFeatureKey } from './states/account.state';
import { PropertiesEffects } from './effects/properties.effects';
import { propertiesFeatureKey } from './states/properties.state';
import { propertiesReducer } from './reducers/properties.reducer';

@NgModule( {
    declarations: [],
    imports: [
        NgRxStoreModule.forFeature( accountFeatureKey, accountReducer ),
        NgRxStoreModule.forFeature( propertiesFeatureKey, propertiesReducer ),
        EffectsModule.forFeature([AccountEffects, PropertiesEffects]),
    ]
} )
export class StoreModule {}
