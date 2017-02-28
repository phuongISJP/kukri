import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DeviceDailyReportComponent } from './device-daily-report.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [DeviceDailyReportComponent],
    exports: [DeviceDailyReportComponent]
})

export class DeviceDailyReportModule {
}
