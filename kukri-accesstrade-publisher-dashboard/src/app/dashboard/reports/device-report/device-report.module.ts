import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DeviceReportComponent } from './device-report.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [DeviceReportComponent],
    exports: [DeviceReportComponent]
})

export class DeviceReportModule {
}
