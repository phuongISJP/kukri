import {NgModule} from '@angular/core';
import {BaseModule} from '../../../../shared/modules';
import {PropertyDetailsComponent} from './property-details.component';

@NgModule({
    imports: [
        BaseModule
    ],
    declarations: [PropertyDetailsComponent],
    exports: [PropertyDetailsComponent]
})

export class PropertyDetailsModule {
}
