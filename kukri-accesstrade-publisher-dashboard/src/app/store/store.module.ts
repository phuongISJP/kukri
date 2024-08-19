import { NgModule } from '@angular/core';
import { StoreModule as NgRxStoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { AccountEffects } from './effects/account.effects';
import { accountReducer } from './reducers/account.reducer';
import { accountFeatureKey } from './states/account.state';

@NgModule( {
    declarations: [],
    imports: [
        NgRxStoreModule.forFeature( accountFeatureKey, accountReducer ),
        EffectsModule.forFeature([AccountEffects]),
    ]
} )
export class StoreModule {}
