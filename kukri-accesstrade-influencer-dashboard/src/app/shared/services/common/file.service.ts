import {Injectable} from '@angular/core';

@Injectable()
export class FileService {

    /**
     * Download a file with received blob data type
     * @param {any} data
     * @param {string} fileName
     * @param {string} fileType - actually it's MIME type
     */
    downloadBinaryFile(data: any, fileName: string, fileType: string): void {
        this.downloadFile(data, fileName, fileType);
    }

    downloadFile(data: any, fileName: string, fileType: string) {
        const blob = new Blob( [data], { type: fileType });
        const isChromeIOS = navigator.userAgent.match( 'CriOS' );
        if ( isChromeIOS ) {
            const reader = new FileReader();
            reader.onloadend = function() { window.open( reader.result as string ); };
            reader.readAsDataURL( blob );
        } else {
            const url = window.URL.createObjectURL( blob );
            const aTag: HTMLElement = document.createElement( "a" );
            document.body.appendChild( aTag );
            aTag.setAttribute( "href", url );
            aTag.setAttribute( "visibility", "hidden" );
            aTag.setAttribute( "download", fileName );
            aTag.click();
            setTimeout(() => {
                window.URL.revokeObjectURL( url );
                aTag.remove();
            }, 1000 );
        }
    }
}
