import { inject, TestBed } from "@angular/core/testing";
import { HttpCancelService } from "src/app/shared/services/common/http-cancel.service";

describe( 'HttpCancelServices Test', () => {
    let underTest: HttpCancelService
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [HttpCancelService]
        });
     });
     beforeEach(inject([HttpCancelService], (httpCancelService: HttpCancelService) =>  {
        underTest = httpCancelService;

    }));
})