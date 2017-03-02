import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MonthlyReportComponent } from './monthly-report.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [MonthlyReportComponent],
    exports: [MonthlyReportComponent]
})

export class MonthlyReportModule {
}
