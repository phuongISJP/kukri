import {NgModule} from '@angular/core';
import {PropertyListComponent} from './property-list.component';
import {BaseModule, PipesModule} from '../../../../shared/modules';

@NgModule({
    imports: [
        BaseModule,
        PipesModule
    ],
    declarations: [PropertyListComponent],
    exports: [PropertyListComponent]
})

export class PropertyListModule {
}
