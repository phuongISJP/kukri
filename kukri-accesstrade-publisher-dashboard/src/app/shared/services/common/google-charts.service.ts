import { Injectable } from '@angular/core';
import { reportColumnName, googleChartsLineChart, googleChartsSerieColor, googleChartsComparisonSerieColor } from '../../constants';

@Injectable()
export class GoogleChartsService {

    jsonArrayToDataTable( jsonArray: any[], columnNames: any[] ): any[][] {
        let dataTableArray: any[][] = new Array( jsonArray.length + 1 );
        dataTableArray[0] = columnNames;

        for ( let i: number = 0; i < jsonArray.length; i++ ) {
            dataTableArray[i + 1] = [];

            for ( let columnName of columnNames ) {
                dataTableArray[i + 1].push( this.getValue( columnName, jsonArray[i][columnName] ) );
            }
        };

        return dataTableArray;
    }

    jsonArraysToComparisonDataTable( selectedJsonArray: any[], comparisonJsonArray: any[], majorAxisColumnName: string, columnName: string, comparisonColumnName: string ): any[][] {
        let minJsonArrayLength = Math.min( selectedJsonArray.length, comparisonJsonArray.length );
        let dataTableArray: any[][] = new Array( minJsonArrayLength + 1 );
        let columnNames = [majorAxisColumnName, columnName, comparisonColumnName];
        dataTableArray[0] = columnNames;

        for ( let i: number = 0; i < minJsonArrayLength; i++ ) {
            dataTableArray[i + 1] = [];
            dataTableArray[i + 1].push( this.getValue( majorAxisColumnName, selectedJsonArray[i][majorAxisColumnName] ) );
            dataTableArray[i + 1].push( this.getValue( columnName, selectedJsonArray[i][columnName] ) );
            dataTableArray[i + 1].push( this.getValue( comparisonColumnName, comparisonJsonArray[i][comparisonColumnName] ) );
        };

        return dataTableArray;
    }

    generateComparisonChartOptions( serie, comparisonSerie ): any {
        let options: any = googleChartsLineChart.options;

        options.vAxes = [
            { title: serie, textStyle: { color: googleChartsSerieColor } },
            { title: comparisonSerie, textStyle: { color: googleChartsComparisonSerieColor } }
        ];

        return options;
    }

    private getValue( columnName: string, value: string, ): any {
        if ( columnName == reportColumnName.date ) {
            let date = new Date( value )
            date.setHours( 0, 0, 0, 0 );

            return date;
        }

        return value;
    }
}