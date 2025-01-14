import { inject } from '@angular/core/testing';
import { PagingControllerComponent } from '../../../../app';

describe( 'PagingControllerComponent Test', () => {
    let underTest: PagingControllerComponent;
    beforeEach( inject( [],
        () => {
            underTest = new PagingControllerComponent();
        }
    ) );

    it( 'Method onPageChange SHOULD emit the correct page number', () => {
        // given
        const page = 5;
        spyOn( underTest.pageChange, 'emit' ).and.stub();

        // when
        underTest.onPageChange( page );

        // then
        expect( underTest.pageChange.emit ).toHaveBeenCalledWith( page );
    } );

    it( 'Method nextPage SHOULD increment currentPage WHEN currentPage is less than totalPages', () => {
        // given
        underTest.currentPage = 1;
        underTest.totalPages = 2;

        // when
        underTest.nextPage( new MouseEvent( 'click' ) );

        // then
        expect( underTest.currentPage ).toBe( 2 );
    } );

    it( 'Method nextPage SHOULD set currentPage to 1 WHEN currentPage is equal to totalPages', () => {
        // given
        underTest.currentPage = 2;
        underTest.totalPages = 2;

        // when
        underTest.nextPage( new MouseEvent( 'click' ) );

        // then
        expect( underTest.currentPage ).toBe( 1 );
    } );

    it( 'Method nextPage SHOULD call setPage with currentPage WHEN nextPage is invoked', () => {
        // given
        spyOn( underTest, 'setPage' ).and.stub();

        // when
        underTest.nextPage( new MouseEvent( 'click' ) );

        // then
        expect( underTest.setPage ).toHaveBeenCalledWith( underTest.currentPage );
    } );

    it( 'Method previousPage SHOULD decrement currentPage WHEN currentPage is greater than 1', () => {
        // given
        underTest.currentPage = 2;
        underTest.totalPages = 3;

        // when
        underTest.previousPage( new MouseEvent( 'click' ) );

        // then
        expect( underTest.currentPage ).toBe( 1 );
    } );

    it( 'Method previousPage SHOULD set currentPage to totalPages WHEN currentPage is 1', () => {
        // given
        underTest.currentPage = 1;
        underTest.totalPages = 3;

        // when
        underTest.previousPage( new MouseEvent( 'click' ) );

        // then
        expect( underTest.currentPage ).toBe( 3 );
    } );

    it( 'Method previousPage SHOULD call setPage with currentPage WHEN previousPage is invoked', () => {
        // given
        spyOn( underTest, 'setPage' ).and.stub();

        // when
        underTest.previousPage( new MouseEvent( 'click' ) );

        // then
        expect( underTest.setPage ).toHaveBeenCalledWith( underTest.currentPage );
    } );

    it( 'Method setPage SHOULD set currentPage and pageNumber correctly', () => {
        // given
        const page = 5;

        // when
        underTest.setPage( page );

        // then
        expect( underTest.currentPage ).toBe( page );
        expect( underTest.pageNumber ).toBe( page - 1 );
    } );

    it( 'Method setPage SHOULD emit correct pageNumber WHEN called', () => {
        // given
        const page = 5;
        spyOn( underTest.pageChange, 'emit' );

        // when
        underTest.setPage( page );

        // then
        expect( underTest.pageChange.emit ).toHaveBeenCalledWith( page - 1 );
    } );
} );
