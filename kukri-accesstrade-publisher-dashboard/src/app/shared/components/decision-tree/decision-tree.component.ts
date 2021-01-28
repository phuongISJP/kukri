import { Component, Input } from '@angular/core';
import { DecisionTreeService } from '../../services/common/decision-tree.service';

declare var google: any;

@Component( {
    selector: 'decision-tree',
    templateUrl: 'decision-tree.component.html'
} )
export class DecisionTreeComponent {
    @Input() data: any;
    @Input() chartType: string;
    @Input() options: any;
    @Input() config: any;

    id: string;
    isLoading: boolean;
    chartWrapperPromise: any;
    wrapper: any;

    constructor( decisionTreeService: DecisionTreeService ) {
        this.isLoading = true;
        this.id = 'google_chart_' + parseInt(( Math.random() * 1000 ) + '' );
        this.chartWrapperPromise = decisionTreeService.getChartWrapper();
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
