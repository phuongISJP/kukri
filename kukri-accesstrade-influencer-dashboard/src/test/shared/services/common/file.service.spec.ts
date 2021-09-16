import { TestBed, inject } from '@angular/core/testing';
import { FileService } from "../../../../app/shared/services/common/file.service";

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
      const blob = new Blob();
      const fileName = 'fileName';
      const fileType = 'fileType';
      spyOn(underTest, 'downloadFile');

      // when
      underTest.downloadBinaryFile(blob, fileName, fileType);

      // then
      expect(underTest.downloadFile).toHaveBeenCalledWith(blob, fileName, fileType);
  });
});
