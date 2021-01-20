import { Component, Input, SimpleChanges } from '@angular/core';
import { GoogleChartService } from '../../services/google-chart/google-chart.service';

declare var google: any;

@Component( {
    selector: 'google-chart-api',
    templateUrl: 'google-chart.component.html'
} )
export class GoogleChartComponent {
    @Input() data: any;
    @Input() chartType: string;
    @Input() options: any;
    @Input() config: any;

    id: string;
    isLoading: boolean;
    chartWrapperPromise: any;
    wrapper: any;

    constructor( googleChartService: GoogleChartService ) {
        this.isLoading = true;
        this.id = 'google_chart_' + parseInt(( Math.random() * 1000 ) + '' );
        this.chartWrapperPromise = googleChartService.getChartWrapper();
    }

    ngOnInit() {
        this.chartWrapperPromise.then(chartWrapper => {
            this.wrapper = new chartWrapper( {
                chartType: this.chartType,
                dataTable: [],
                options: this.options || {},
                containerId: this.id
            } );
            this.drawChart( this.data );
        } );
    }

    drawChart( data ) {
        this.isLoading = true;
        if ( this.config && this.config.firstRowAsData ) {
            this.wrapper.setDataTable( this.getGoogleDataTable( data, true ) );
        } else {
            this.wrapper.setDataTable( this.getGoogleDataTable( data, false ) );
        }
        this.wrapper.draw();
        this.isLoading = false;
    }

    getGoogleDataTable(data: any, hasOptions: boolean) {
        if ( hasOptions ) {
            return google.visualization.arrayToDataTable( data, true );
        } else {
            return google.visualization.arrayToDataTable( data );
        }
    }
}
