import {Response} from '@angular/http';
import {Injectable} from '@angular/core';
import { Angular2Csv } from 'angular2-csv/Angular2-csv';
@Injectable()
export class FileService {

    /**
     * Download a file with received blob data type
     * @param {Response} data
     * @param {string} fileName
     * @param {string} fileType - actually it's MIME type
     */
    downloadBinaryFile(data: Response, fileName: string, fileType: string): void {
        this.downloadFile(data.blob(), fileName, fileType);
    }

    /**
     * dowload a CSV file
     * @param data - 2 dimensions string array
     * @param fileName - should contain ".csv" extension
     */
    exportToCSVFile(data: string[][], fileName: string): void {
        this.checkAndRemoveObject(data);
        new Angular2Csv(data, fileName);
    }

    private checkAndRemoveObject(data: any[][]): void{
        for(let index1 in data){
            for(let index2 in data[index1]){
                if (data[index1][index2] instanceof Object){
                    data[index1][index2] = data[index1][index2].f ? data[index1][index2].f : data[index1][index2];
                }
            }
        }
    }

    private downloadFile(data: any, fileName: string, fileType: string)
    {
        data = new Blob([data], {type: fileType});
        let url = window.URL.createObjectURL(data);
        let aTag: HTMLElement = document.createElement("a");
        document.body.appendChild(aTag);
        aTag.setAttribute("href", url);
        aTag.setAttribute("download", fileName);
        aTag.click();
        window.URL.revokeObjectURL(url);
        aTag.remove();
    }
}
