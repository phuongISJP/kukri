import { NgModule } from '@angular/core';
import { PropertyListComponent } from './property-list.component';
import { AtPaginationModule, BaseModule, PipesModule } from '../../../../shared/modules';
import { DirectivesModule } from '../../../../shared/modules/directives.module';
import { NgxLoadingModule } from 'ngx-loading';

@NgModule({
    imports: [
        BaseModule,
        PipesModule,
        DirectivesModule,
        NgxLoadingModule,
        AtPaginationModule
    ],
    declarations: [PropertyListComponent],
    exports: [PropertyListComponent]
})

export class PropertyListModule {
}
