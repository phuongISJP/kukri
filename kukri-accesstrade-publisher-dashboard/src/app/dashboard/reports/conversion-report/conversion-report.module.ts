import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConversionReportComponent } from './conversion-report.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [ConversionReportComponent],
    exports: [ConversionReportComponent]
})

export class ConversionReportModule {
}
