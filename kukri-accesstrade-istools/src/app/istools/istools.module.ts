import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReportModule } from './report/report.module';

import { IstoolsComponent } from './istools.component';

@NgModule({
    imports: [
        ReportModule,
        RouterModule
    ],
    providers: [],
    declarations: [IstoolsComponent],
    exports: [IstoolsComponent]
})

export class IstoolsModule { }