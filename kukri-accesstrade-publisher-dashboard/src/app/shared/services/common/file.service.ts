import {Response} from '@angular/http';
import {Injectable} from '@angular/core';

@Injectable()
export class FileService {
    fileName: string;
    fileType: string;
    data: any;

    /**
     * Download a file with received blob data type
     * @param {Response} data
     * @param {string} fileName
     * @param {string} fileType - actually it's MIME type
     */
    downloadBinaryFile(data: Response, fileName: string, fileType: string): void {
        this.data = data.blob();
        this.fileType = fileType;
        this.fileName = fileName;
        this.downloadFile();
    }

    /**
     * dowload a CSV file
     * @param data - 2 dimensions string array
     * @param fileName - should contain ".csv" extension
     */
    exportToCSVFile(data: string[][], fileName: string): void {
        this.fileType = 'text/csv';
        let dataString: string = "";
        this.checkAndRemoveObject(data);
        for (let index in data){
            dataString += data[index].join(",")+"\n";
        }
        this.data = dataString;
        this.fileName = fileName;
        this.downloadFile();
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

    private downloadFile()
    {
        this.data = new Blob([this.data], {type: this.fileType});
        let url = window.URL.createObjectURL(this.data);
        let aTag:HTMLElement = document.createElement("a");
        document.body.appendChild(aTag);
        aTag.setAttribute("href", url);
        aTag.setAttribute("download", this.fileName);
        aTag.click();
        window.URL.revokeObjectURL(url);
        aTag.remove();
    }
}
