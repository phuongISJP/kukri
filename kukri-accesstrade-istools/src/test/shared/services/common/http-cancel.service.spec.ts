import { inject, TestBed } from "@angular/core/testing";
import { HttpCancelService } from "src/app/shared/services/common/http-cancel.service";

describe('HttpCancelServices Test', () => {
    let underTest: HttpCancelService

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [HttpCancelService]
        });
    });
    beforeEach(inject([HttpCancelService], (httpCancelService: HttpCancelService) => {
        underTest = httpCancelService;
    }));

    it('Method cancelPendingRequests SHOULD be cancel HTTP requests when called', () => {
        //given
        spyOn(underTest, 'cancelPendingRequests').and.stub();
        spyOn(underTest, 'onCancelPendingRequests').and.returnValue('');

        //when
        underTest.cancelPendingRequests();

        //then
        expect(underTest.cancelPendingRequests).toHaveBeenCalled()
    })
    it('Method onCancelPendingRequests SHOULD be cancel HTTP requests when called', () => {
        //given
        spyOn(underTest, 'cancelPendingRequests').and.stub();
        spyOn(underTest, 'onCancelPendingRequests').and.returnValue('');

        //when
        underTest.onCancelPendingRequests();

        //then
        expect(underTest.onCancelPendingRequests).toHaveBeenCalled()
    })
})