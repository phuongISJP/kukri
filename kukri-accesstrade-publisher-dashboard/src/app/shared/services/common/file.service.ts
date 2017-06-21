import {Response} from '@angular/http';
import {Injectable} from '@angular/core';

@Injectable()
export class FileService {
    /**
     * Download a file with received blob data type
     * @param {Response} data
     * @param {string} fileName
     * @param {string} fileType - actually it's MIME type
     */
    downloadBinaryFile(data: Response, fileName: string, fileType: string): void {
        let aTag = document.createElement("a");
        document.body.appendChild(aTag);
        let blob: Blob = new Blob([data.blob()], {type: fileType});
        let url: string = window.URL.createObjectURL(blob);
        aTag.href = url;
        aTag.download = fileName;
        aTag.click();
        window.URL.revokeObjectURL(url);
        aTag.remove();
    }
}
