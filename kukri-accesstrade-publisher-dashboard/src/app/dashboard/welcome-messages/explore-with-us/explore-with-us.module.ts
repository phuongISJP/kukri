import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';

import { BaseModule } from '../../../shared/modules';
import { ExploreWithUsComponent } from './explore-with-us.component';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule
    ],
    providers: [],
    declarations: [ExploreWithUsComponent],
    exports: [ExploreWithUsComponent]
})

export class ExploreWithUsModule { }