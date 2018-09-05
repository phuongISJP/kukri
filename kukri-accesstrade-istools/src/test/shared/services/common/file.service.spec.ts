import { TestBed, inject, async } from '@angular/core/testing';
import { FileService } from '../../../../app';
import { Angular2Csv } from '../../../../app/shared/assets/scripts/Angular2-csv/Angular2-csv'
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

  it('Method downloadBinaryFile SHOULD call downloadFile WHEN called', () => {
      // given
      let data = new Response(new ResponseOptions());
      let blob = new Blob();
      data['blob'] = () => blob;
      let fileName = 'fileName';
      let fileType = 'fileType';
      spyOn(underTest, 'downloadFile');
      
      // when
      underTest.downloadBinaryFile(data, fileName, fileType);
      
      // then
      expect(underTest.downloadFile).toHaveBeenCalledWith(blob, fileName, fileType);
  });

  it('Method downloadCSVFile SHOULD call downloadFile WHEN called', () => {
      // given
      let data = {};
      let fileName = 'fileName';
      let dataCsv = new Angular2Csv({}, 'fileName');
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
