import { TestBed, inject } from '@angular/core/testing';
import { FileService } from '../../../../app';
import { Angular2Csv } from '../../../../app/shared/assets/scripts/Angular2-csv/Angular2-csv';
import { Response, ResponseOptions } from '@angular/http';

describe('FileService Test', () => {
  let underTest: FileService;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ FileService ]
     });
  });

  beforeEach(inject([FileService], (
          fileService: FileService) => {
      underTest = fileService;
  }));

    afterAll( () => {
        TestBed.resetTestingModule();
    } );

  it('Method downloadBinaryFile SHOULD call downloadFile WHEN called', () => {
      // given
      const blob = new Blob();
      const fileName = 'fileName';
      const fileType = 'fileType';
      spyOn(underTest, 'downloadFile');

      // when
      underTest.downloadBinaryFile(blob, fileName, fileType);

      // then
      expect(underTest.downloadFile).toHaveBeenCalledWith(blob, fileName, fileType);
  });

  it('Method downloadCSVFile SHOULD call downloadFile WHEN called', () => {
      // given
      const data = {};
      const fileName = 'fileName';
      const dataCsv = new Angular2Csv({}, 'fileName');
      dataCsv['csv'] = 'csv';
      dataCsv['fileName'] = fileName;
      spyOn(underTest, 'generateAngular2Csv').and.returnValue(dataCsv);
      spyOn(underTest, 'downloadFile');

      // when
      underTest.downloadCSVFile(data, fileName);

      // then
      expect(underTest.downloadFile).toHaveBeenCalledWith('csv', fileName, 'text/csv');
  });
});
