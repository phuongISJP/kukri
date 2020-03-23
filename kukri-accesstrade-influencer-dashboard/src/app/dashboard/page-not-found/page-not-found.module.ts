import { NgModule } from '@angular/core';
import { PageNotFoundComponent } from './page-not-found.component';
import { BaseModule} from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule
    ],
    declarations: [PageNotFoundComponent],
    exports: [PageNotFoundComponent]
})

export class PageNotFoundModule { }