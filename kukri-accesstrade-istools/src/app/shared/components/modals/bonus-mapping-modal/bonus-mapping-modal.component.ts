import {Component} from '@angular/core';
import {mappingData} from '../../../../istools/report/bonus-report/mockReportData';

@Component({
    selector: 'bonus-mapping-modal',
    templateUrl: './bonus-mapping-modal.component.html',
    styleUrls: ['./bonus-mapping-modal.component.scss']
})
export class BonusMappingModalComponent {
    constructor() { }
    mappingData = mappingData
}