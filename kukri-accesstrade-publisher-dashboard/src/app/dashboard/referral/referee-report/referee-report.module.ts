import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { DeviceDetectorService } from 'ngx-device-detector';
import { BaseModule, DateRangePickerModule, SingleAutocompleteModule} from 'src/app/shared/modules';
import { RefereeReportComponent } from './referee-report.component';

@NgModule({
    imports: [
        BaseModule,
        DateRangePickerModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule],
    providers: [DeviceDetectorService],
    declarations: [RefereeReportComponent],
    exports: [RefereeReportComponent]
})

export class RefereeReportModule { }