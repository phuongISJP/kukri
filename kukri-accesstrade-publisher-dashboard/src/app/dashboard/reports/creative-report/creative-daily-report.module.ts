import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CreativeDailyReportComponent } from './creative-daily-report.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [CreativeDailyReportComponent],
    exports: [CreativeDailyReportComponent]
})

export class CreativeDailyReportModule {
}
