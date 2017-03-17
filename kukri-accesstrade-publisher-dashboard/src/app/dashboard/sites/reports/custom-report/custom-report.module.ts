import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { CustomReportComponent } from './custom-report.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        Ng2GoogleChartsModule],
    declarations: [CustomReportComponent],
    exports: [CustomReportComponent]
})

export class CustomReportModule {
}
