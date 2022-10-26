import {
    AcceptedUrlFormatComponent,
} from "../../../../app";

describe( "AcceptedUrlFormatComponent Test", () => {

    let underTest: AcceptedUrlFormatComponent;
    beforeEach(() => {
        underTest = new AcceptedUrlFormatComponent();
    });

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

});