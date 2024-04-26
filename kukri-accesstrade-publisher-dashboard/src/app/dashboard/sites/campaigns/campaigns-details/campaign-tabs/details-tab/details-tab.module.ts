import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { DetailsTabComponent } from './details-tab.component';
import { NgxLoadingModule } from 'ngx-loading';
import { DirectivesModule } from '../../../../../../shared/modules/directives.module';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule,
        NgxLoadingModule,
        DirectivesModule
    ],
    declarations: [DetailsTabComponent],
    exports: [DetailsTabComponent]
})

export class DetailsTabModule { }