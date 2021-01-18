import { Component, Input, SimpleChanges } from '@angular/core';
import { GoogleChartService } from '../../services/google-chart/google-chart.service';
import { GoogleChartConstants } from '../../services/google-chart/google-chart-constants';

declare var google: any;

@Component( {
    selector: 'google-chart-api',
    templateUrl: 'google-chart.component.html'
} )
export class GoogleChartComponent {
    @Input() public dataPromise: any;
    @Input() public chartType: string;
    @Input() public options: any;
    @Input() public config: any;

    googleChartService: any;
    id: string;

    isLoading: boolean;
    columns: any;
    message: string;

    visualizationPromise: any;
    chartWrapperPromise: any;
    googlePromise: any;

    wrapper: any;

    constructor( googleChartService: GoogleChartService ) {
        this.isLoading = true;
        this.message = GoogleChartConstants.GOOGLE_CHART_STATE_INIT;
        this.columns = [];
        this.id = 'google_chart_' + parseInt(( Math.random() * 1000 ) + '' );
        this.googleChartService = googleChartService;

        this.googlePromise = googleChartService.getGoogle();
        this.visualizationPromise = googleChartService.getVisualization();
        this.chartWrapperPromise = googleChartService.getChartWrapper();
    }

    ngOnInit() {
        this.message = GoogleChartConstants.GOOGLE_CHART_STATE_LIB;
        this.chartWrapperPromise.then( ( chartWrapper ) => {
            this.wrapper = new chartWrapper( {
                chartType: this.chartType,
                dataTable: [],
                options: this.options || {},
                containerId: this.id
            } );

            this.drawChart( this.dataPromise );
        } );
    }

    drawChart( dataPromise ) {
        this.message = GoogleChartConstants.GOOGLE_CHART_STATE_DATA;
        this.isLoading = true;
        dataPromise.then( ( data ) => {
            this.message = GoogleChartConstants.GOOGLE_CHART_STATE_RENDER;
            if ( this.config && this.config.firstRowAsData ) {
                this.wrapper.setDataTable( google.visualization.arrayToDataTable( data, true ) );
            } else {
                this.wrapper.setDataTable( google.visualization.arrayToDataTable( data ) );
            }
            this.wrapper.draw();
        } );
    }

    ngOnChanges( changes: SimpleChanges ) {
        if ( changes.dataPromise && !changes.dataPromise.firstChange &&
            changes.options && !changes.options.firstChange ) {
            let newOptions = changes.options.currentValue;
            this.wrapper.setOptions( newOptions );
            this.drawChart( changes.dataPromise.currentValue );
        } else if ( changes.dataPromise && !changes.dataPromise.firstChange ) {
            this.drawChart( changes.dataPromise.currentValue );
        } else if ( changes.options && !changes.options.firstChange ) {
            let newOptions = changes.options.currentValue;
            this.wrapper.setOptions( newOptions );
            this.wrapper.draw();
        }
    }
}
