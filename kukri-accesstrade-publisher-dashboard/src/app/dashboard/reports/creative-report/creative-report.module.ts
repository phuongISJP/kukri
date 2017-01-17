import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CreativeReportComponent } from './creative-report.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [CreativeReportComponent],
    exports: [CreativeReportComponent]
})

export class CreativeReportModule {
}
