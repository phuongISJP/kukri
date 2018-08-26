import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TopModule } from './top/top.module';
import { ReportModule } from './report/report.module';

import { IstoolsComponent } from './istools.component';

@NgModule({
    imports: [
        TopModule,
        ReportModule,
        RouterModule,
    ],
    providers: [],
    declarations: [IstoolsComponent],
    exports: [IstoolsComponent]
})

export class IstoolsModule { }