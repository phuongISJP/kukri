import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CustomReportComponent } from './custom-report.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [CustomReportComponent],
    exports: [CustomReportComponent]
})

export class CustomReportModule {
}
