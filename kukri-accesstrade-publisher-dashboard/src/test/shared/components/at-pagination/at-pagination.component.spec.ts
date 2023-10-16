import { inject, TestBed } from "@angular/core/testing";
import { AtPaginationComponent } from "../../../../app";

describe( "CreativeLinksComponent Test", () => {
    let underTest: AtPaginationComponent;
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: []
        } );
    } );

    beforeEach( inject( [],
        () => {
            underTest = new AtPaginationComponent();
        } ) );

    it('Method pageChanged SHOULD emit pageChanged event with the given number', () => {
        // given
        const eventNumber = 5;
        const maximumCreativePerPage = 10;
        underTest.currentPageSize = maximumCreativePerPage;
        spyOn(underTest.onPageChange, 'emit').and.stub();
        spyOn(underTest, 'updatePaginationDetails').withArgs(maximumCreativePerPage).and.callThrough();

        // when
        underTest.pageChanged(eventNumber);

        // then
        expect(underTest.currentPage).toBe(eventNumber);
        expect(underTest.updatePaginationDetails).toHaveBeenCalledWith(underTest.currentPageSize);
        expect(underTest.onPageChange.emit).toHaveBeenCalledWith(eventNumber);
    });

    it('Method  pageSizeChanged SHOULD emit pageSizeChanged event with the given number and update pagination details', () => {
        // given
        const eventNumber = 10;
        spyOn(underTest.onPageSizeChange, 'emit').and.stub();
        spyOn(underTest, 'updatePaginationDetails').and.stub();

        // when
        underTest.pageSizeChanged(eventNumber);

        // then
        expect(underTest.onPageSizeChange.emit).toHaveBeenCalledWith(eventNumber);
        expect(underTest.updatePaginationDetails).toHaveBeenCalledWith(eventNumber);
    });

    it('Method ngOnInit SHOULD call updatePaginationDetails with the current page size', () => {
        // given
        spyOn(underTest, 'updatePaginationDetails').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.updatePaginationDetails).toHaveBeenCalledWith(underTest.currentPageSize);
    });

    it('Method updatePaginationDetails SHOULD update pagination details correctly WHEN called', () => {
        // given
        const maximumCreativePerPage = 15;
        underTest.currentPage = 2;
        underTest.allItemsCount = 100;

        // when
        underTest.updatePaginationDetails(maximumCreativePerPage);

        // then
        expect(underTest.currentPageSize).toBe(maximumCreativePerPage);
        expect(underTest.fromIndex).toBe((underTest.currentPage - 1) * maximumCreativePerPage + 1);
        expect(underTest.toIndex).toBe(underTest.fromIndex + maximumCreativePerPage - 1);
        expect(underTest.toIndex).toBeLessThanOrEqual(underTest.allItemsCount);
    });
} );
