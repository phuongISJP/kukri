import {
    BasePaginationComponent
} from "src/app/shared/components/base-pagination.component";
import { inject } from "@angular/core/testing";
import { ConversionReportDetail } from "src/app";

describe('Test BasePaginationComponent: ', () => {
    let underTest: BasePaginationComponent<ConversionReportDetail>;

    beforeEach(inject([],() => { underTest = new BasePaginationComponent(); }));

    it('Method setPage SHOULD set correct conversion reports WHEN get conversions report successfully', () => {
        // given
        const pageNo = 1;

        spyOn(underTest, 'setCurrentPageData').and.stub();

        // when
        underTest.setPage(pageNo);

        // then
        expect(underTest.currentPage).toBe(pageNo);
        expect(underTest.setCurrentPageData).toHaveBeenCalled();
    });

    it('Method setPagination SHOULD set correct data WHEN called', () => {
        //given
        underTest.currentPage = 1;
        underTest.allItemsCount = 12;
        underTest.selectedPageSize = 10;

        // when
        underTest.setPagination();

        // then
        expect(underTest.showFrom).toEqual(1);
        expect(underTest.showTo).toEqual(10);
        expect(underTest.allComplete).toBeFalsy;
        expect(underTest.isChecked).toBeFalsy;
    });

});
