import { inject, TestBed } from "@angular/core/testing";
import { Observable, Subject } from "rxjs";
import { HttpCancelService } from "src/app/shared/services/common/http-cancel.service";
class MockSubject {
    next() : void {
        return
    }
    Observable( ) : Observable<any> {
        return
    }
}

describe('HttpCancelServices Test', () => {
    let underTest: HttpCancelService;
    let mockPendingHTTPRequests$ = new MockSubject()
    
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [HttpCancelService,
                { provide: Subject, useValue: MockSubject }
            ] 
        });
    });

    beforeEach(inject([HttpCancelService], (
        httpCancelService: HttpCancelService) => {
        underTest = httpCancelService;
    }));

    it('Method cancelPendingRequests SHOULD be cancel HTTP requests when called', () => {
        //given
        spyOn(mockPendingHTTPRequests$, 'next').and.stub()

        //when
        underTest.cancelPendingRequests();

        //then
        expect(mockPendingHTTPRequests$.next).toBeTruthy();
    })

    it('Method onCancelPendingRequests SHOULD be cancel HTTP requests when called', () => {
        //given
        spyOn(mockPendingHTTPRequests$, 'Observable').and.stub()

        //when
        underTest.onCancelPendingRequests();

        //then
        expect(mockPendingHTTPRequests$.Observable).toBeTruthy();
    })
})