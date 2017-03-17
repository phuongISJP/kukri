import { Injectable } from '@angular/core';

@Injectable()
export class GoogleChartsService {

    jsonArrayToDataTable( jsonArray: any[], columnNames: any[] ): any[][] {
        let dataTableArray: any[][] = new Array( jsonArray.length + 1 );
        dataTableArray[0] = columnNames;

        for ( let i: number = 0; i < jsonArray.length; i++ ) {
            dataTableArray[i + 1] = [];

            for ( let columnName of columnNames ) {
                dataTableArray[i + 1].push( jsonArray[i][columnName] );
            }
        };

        return dataTableArray;
    }
}