import {NgModule} from '@angular/core';
import {BaseModule} from '../../../../shared/modules';
import {PropertyDetailsComponent} from './property-details.component';
import { DirectivesModule } from '../../../../shared/modules/directives.module';

@NgModule({
    imports: [
        BaseModule,
        DirectivesModule
    ],
    declarations: [PropertyDetailsComponent],
    exports: [PropertyDetailsComponent]
})

export class PropertyDetailsModule {
}
