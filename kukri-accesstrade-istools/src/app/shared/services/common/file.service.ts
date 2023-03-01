import { HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Angular2Csv } from '../../assets/scripts/Angular2-csv/Angular2-csv';

@Injectable()
export class FileService {

    /**
     * Download a file with received blob data type
     * @param {Response} data
     * @param {string} fileName
     * @param {string} fileType - actually it's MIME type
     */
    downloadBinaryFile(data: any, fileName: string, fileType: string): void {
        this.downloadFile(data, fileName, fileType);
    }

    /**
     * download a CSV file
     * @param data - 2 dimensions string array
     * @param fileName - should contain ".csv" extension
     */
    downloadCSVFile(data: (string[][] | {}), fileName: string): void {
        let dataCsv: Angular2Csv = this.generateAngular2Csv( data, fileName );
        this.downloadFile(dataCsv.csv, dataCsv.fileName, "text/csv");
    }

    /**
     * Visible for testing.
     */
    downloadFile(data: any, fileName: string, fileType: string) {
        data = new Blob([data], {type: fileType});
        let url = window.URL.createObjectURL(data);
        let aTag: HTMLElement = document.createElement("a");
        document.body.appendChild(aTag);
        aTag.setAttribute("href", url);
        aTag.setAttribute("visibility", "hidden");
        aTag.setAttribute("download", fileName);
        aTag.click();
        window.URL.revokeObjectURL(url);
        aTag.remove();
    }

    downloadExcelFile(data: any, fileName: string): void {
        this.downloadFile(data, fileName, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }

    /**
     * Visible for testing.
     */
    generateAngular2Csv(DataJSON: any, filename: string, options?: any) {
        return new Angular2Csv(DataJSON, filename, options);
    }
}
