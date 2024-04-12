import {NgModule} from '@angular/core';
import {SerpMonitoringModule} from './serp-monitoring/serp-monitoring.module';
import {PartnerSiteComponent} from './partner-site.component';
import {BaseModule} from '../../shared';

@NgModule({
    imports: [SerpMonitoringModule, BaseModule],
    providers: [],
    declarations: [PartnerSiteComponent],
    exports: [PartnerSiteComponent]
})

export class PartnerSiteModule { }
