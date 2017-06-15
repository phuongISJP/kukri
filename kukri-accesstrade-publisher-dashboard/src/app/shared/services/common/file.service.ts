import { Response } from '@angular/http';
import { Injectable } from '@angular/core';
 
@Injectable()
export class FileService {
      downloadBinaryFile(data: Response, fileName: string, fileType: string) {
        let aTag = document.createElement("a");
        document.body.appendChild(aTag);
        let blob = new Blob([data.blob()], { type: fileType });
        let url = window.URL.createObjectURL(blob);
        aTag.href = url;
        aTag.download = fileName;
        aTag.click();
        window.URL.revokeObjectURL(url);
        aTag.remove();
    }
}
