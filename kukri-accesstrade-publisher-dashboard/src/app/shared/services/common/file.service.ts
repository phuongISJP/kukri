import {Injectable} from '@angular/core';
import {Angular2Csv} from '../../assets/scripts/Angular2-csv/Angular2-csv';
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

    /**
     * download a CSV file
     * @param data - 2 dimensions string array
     * @param fileName - should contain ".csv" extension
     */
    downloadCSVFile(data: (string[][] | {}), fileName: string): void {
        let dataCsv: Angular2Csv = new Angular2Csv( data, fileName );
        this.downloadFile(dataCsv.csv, dataCsv.fileName, "text/csv");
    }

    /**
     * Download an image file by given base64 encoded data.
     *
     * @param base64EncodedImage
     *      given base 64 encoded data
     * @param fileName
     *      given file name to download
     * @param fileExtension
     *      given extension of the file to download
     */
    downloadImageFileFromBase64Data( base64EncodedImage, fileName, fileExtension ) {
        const byteString = window.atob( base64EncodedImage );
        const arrayBuffer = new ArrayBuffer( byteString.length );
        const int8Array = new Uint8Array( arrayBuffer );
        for ( let i = 0; i < byteString.length; i++ ) {
            int8Array[i] = byteString.charCodeAt( i );
        }
        this.downloadFile( int8Array, fileName + '.' + fileExtension, fileExtension );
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
            }, 1000 );
            aTag.remove();
        }
    }

}
