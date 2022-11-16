import {
    AffiliationLinkUrlsComponent,
} from "../../../../app";
import { NgNavigatorShareService } from 'ng-navigator-share';
import { inject, TestBed } from "@angular/core/testing";

class MockNgNavigatorShareService {
    canShare(): boolean { return false };
    share(): Promise<any> {
        return new Promise(() => { } );
    }
};

describe( "AffiliationLinkUrlsComponent Test", () => {

    let underTest: AffiliationLinkUrlsComponent;
    let mockNgNavigatorShareService: MockNgNavigatorShareService = new MockNgNavigatorShareService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: NgNavigatorShareService, useValue: mockNgNavigatorShareService }
            ]
        } );
    } );

    beforeEach( inject( [NgNavigatorShareService],
        ( ngNavigatorShareService: NgNavigatorShareService
        ) => {
            underTest = new AffiliationLinkUrlsComponent(
                ngNavigatorShareService );
        }) );

    it( "Method onCopy SHOULD call correct method WHEN copied successfully", () => {
        // given
        const isCopied = true;
        const copiedLink = 'copiedLink';
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();

        // when
        underTest.onCopy( isCopied, copiedLink );

        // then
        expect( underTest.copiedLink ).toBe( copiedLink );
        expect( underTest.showCopiedSuccessAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedFailedAlert ).not.toHaveBeenCalled();
    });

    it( "Method onCopy SHOULD call correct method WHEN not copied successfully", () => {
        // given
        const isCopied = false;
        const copiedLink = 'copiedLink';
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();

        // when
        underTest.onCopy( isCopied, copiedLink );

        // then
        expect( underTest.copiedLink ).toBeUndefined();
        expect( underTest.showCopiedFailedAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedSuccessAlert ).not.toHaveBeenCalled();
    });

    it( 'Method share SHOULD call service correctly WHEN called', () => {
        // given
        spyOn( mockNgNavigatorShareService, 'canShare' ).and.returnValue( true );
        spyOn( mockNgNavigatorShareService, 'share' ).and.returnValue( Promise.resolve( "UNKNOWN" ) );

        // when
        underTest.share( 'shorterUrl' );

        // then
        expect( mockNgNavigatorShareService.share ).toHaveBeenCalledWith( {
            title: '',
            url: 'shorterUrl',
            files: []
        } );
    } );

});