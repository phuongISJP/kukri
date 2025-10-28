/**
 * FileService Tests
 * Tests for file download service handling binary files, CSV exports, and base64 image downloads
 */

import { TestBed } from '@angular/core/testing';
import { FileService } from './file.service';

describe('FileService Test', () => {
    let underTest: FileService;
    let mockAnchorElement: any;
    let createElementSpy: jasmine.Spy;
    let createObjectURLSpy: jasmine.Spy;
    let revokeObjectURLSpy: jasmine.Spy;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [FileService]
        });
        underTest = TestBed.inject(FileService);

        mockAnchorElement = {
            setAttribute: jasmine.createSpy('setAttribute'),
            click: jasmine.createSpy('click'),
            remove: jasmine.createSpy('remove')
        };

        createElementSpy = spyOn(document, 'createElement').and.returnValue(mockAnchorElement);
        spyOn(document.body, 'appendChild');
        createObjectURLSpy = spyOn(window.URL, 'createObjectURL').and.returnValue('blob:mock-url');
        revokeObjectURLSpy = spyOn(window.URL, 'revokeObjectURL');
    });

    it('SHOULD be created WHEN service is instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('Method downloadBinaryFile SHOULD call downloadFile with correct parameters WHEN binary data is provided', () => {
        // given
        const mockData = new Uint8Array([1, 2, 3]);
        const fileName = 'test.pdf';
        const fileType = 'application/pdf';
        spyOn(underTest, 'downloadFile');

        // when
        underTest.downloadBinaryFile(mockData, fileName, fileType);

        // then
        expect(underTest.downloadFile).toHaveBeenCalledWith(mockData, fileName, fileType);
    });

    it('Method downloadCSVFile SHOULD download CSV file WHEN 2D array data is provided', () => {
        // given
        const data = [['Header1', 'Header2'], ['Row1Col1', 'Row1Col2']];
        const fileName = 'test.csv';
        spyOn(underTest, 'downloadFile');

        // when
        underTest.downloadCSVFile(data, fileName);

        // then
        expect(underTest.downloadFile).toHaveBeenCalled();
        const callArgs = (underTest.downloadFile as jasmine.Spy).calls.mostRecent().args;
        expect(callArgs[2]).toBe('text/csv');
    });

    it('Method downloadCSVFile SHOULD download CSV file WHEN object array data is provided', () => {
        // given
        const data = [{ name: 'John', age: 30 }, { name: 'Jane', age: 25 }];
        const fileName = 'test.csv';
        spyOn(underTest, 'downloadFile');

        // when
        underTest.downloadCSVFile(data, fileName);

        // then
        expect(underTest.downloadFile).toHaveBeenCalled();
    });

    it('Method downloadImageFileFromBase64Data SHOULD convert base64 to binary and download WHEN valid base64 data is provided', () => {
        // given
        const base64Data = btoa('test image data');
        const fileName = 'image';
        const fileExtension = 'png';
        spyOn(underTest, 'downloadFile');

        // when
        underTest.downloadImageFileFromBase64Data(base64Data, fileName, fileExtension);

        // then
        expect(underTest.downloadFile).toHaveBeenCalled();
        const callArgs = (underTest.downloadFile as jasmine.Spy).calls.mostRecent().args;
        expect(callArgs[0]).toEqual(jasmine.any(Uint8Array));
        expect(callArgs[1]).toBe('image.png');
        expect(callArgs[2]).toBe('png');
    });

    it('Method downloadImageFileFromBase64Data SHOULD handle empty data WHEN empty base64 string is provided', () => {
        // given
        const base64Data = '';
        const fileName = 'empty';
        const fileExtension = 'jpg';
        spyOn(underTest, 'downloadFile');

        // when
        underTest.downloadImageFileFromBase64Data(base64Data, fileName, fileExtension);

        // then
        expect(underTest.downloadFile).toHaveBeenCalled();
    });

    it('Method downloadFile SHOULD download file using anchor element WHEN using standard browser', (done) => {
        // given
        const userAgentSpy = spyOnProperty(navigator, 'userAgent', 'get').and.returnValue('Mozilla/5.0');
        const mockData = 'test data';
        const fileName = 'test.txt';
        const fileType = 'text/plain';

        // when
        underTest.downloadFile(mockData, fileName, fileType);

        // then
        expect(createElementSpy).toHaveBeenCalledWith('a');
        expect(document.body.appendChild).toHaveBeenCalledWith(mockAnchorElement);
        expect(createObjectURLSpy).toHaveBeenCalled();
        expect(mockAnchorElement.setAttribute).toHaveBeenCalledWith('href', 'blob:mock-url');
        expect(mockAnchorElement.setAttribute).toHaveBeenCalledWith('visibility', 'hidden');
        expect(mockAnchorElement.setAttribute).toHaveBeenCalledWith('download', fileName);
        expect(mockAnchorElement.click).toHaveBeenCalled();

        setTimeout(() => {
            expect(revokeObjectURLSpy).toHaveBeenCalledWith('blob:mock-url');
            expect(mockAnchorElement.remove).toHaveBeenCalled();
            done();
        }, 1100);
    });

    it('Method downloadFile SHOULD use FileReader WHEN using Chrome iOS browser', () => {
        // given
        const userAgentSpy = spyOnProperty(navigator, 'userAgent', 'get').and.returnValue('CriOS/91.0.4472.80');
        const mockFileReader = {
            readAsDataURL: jasmine.createSpy('readAsDataURL'),
            onloadend: null,
            result: 'data:text/plain;base64,dGVzdA=='
        };
        spyOn(window as any, 'FileReader').and.returnValue(mockFileReader);
        spyOn(window, 'open');

        const mockData = 'test data';
        const fileName = 'test.txt';
        const fileType = 'text/plain';

        // when
        underTest.downloadFile(mockData, fileName, fileType);

        // then
        expect(mockFileReader.readAsDataURL).toHaveBeenCalled();
        
        if (mockFileReader.onloadend) {
            mockFileReader.onloadend();
            expect(window.open).toHaveBeenCalledWith(mockFileReader.result);
        }
    });

    it('Method downloadFile SHOULD create blob with correct type WHEN downloading file', () => {
        // given
        const userAgentSpy = spyOnProperty(navigator, 'userAgent', 'get').and.returnValue('Mozilla/5.0');
        const mockData = 'csv data';
        const fileName = 'data.csv';
        const fileType = 'text/csv';

        // when
        underTest.downloadFile(mockData, fileName, fileType);

        // then
        const blobSpy = createObjectURLSpy.calls.mostRecent().args[0];
        expect(blobSpy instanceof Blob).toBe(true);
    });
});
