import { TRANSLATIONS_FORMAT} from '@angular/core';

export const i18nOptionsBase: Object[] = [{ provide: TRANSLATIONS_FORMAT, useValue: 'xlf' }];

export const WEBSITE_STATUS =
    {
        "APPROVED": {
            "iconClass": "ion-checkmark btn-success"
        },
        "REVIEWING": {
            "iconClass": "ion-ios-clock btn-primary"
        },
        "REJECTED": {
            "iconClass": "ion-close btn-danger"
        }
    };


export const GOOGLE_CHART_LINE_CHART_OPTIONS: any = {
    chartType: 'LineChart',
    dataTable: [],
    options: {
        animation: {
            startup: true,
            duration: 300
        },
        hAxis: {
        },
        series: {
            0: { targetAxisIndex: 0 },
            1: { targetAxisIndex: 1 }
        },
        vAxes: {
            0: { title: 'Impression' },
            1: { title: 'Click' }
        },
    }
};

export const GOOGLE_CHART_TABLE_OPTIONS: any = {
    chartType: 'Table',
    dataTable: [],
    options: { 'width': '100%', 'height': '100%', 'page': 'enable' },
};
