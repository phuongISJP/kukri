import { AcceptedUrlFormatComponent } from "../../../../app";
import { TestBed } from "@angular/core/testing";
import { Clipboard } from "@angular/cdk/clipboard";

class MockClipboard {
    copy( content: string ) {}
}

describe( "AcceptedUrlFormatComponent Test", () => {

    let underTest: AcceptedUrlFormatComponent;
    const mockClipboard = new MockClipboard()
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: Clipboard, useValue: mockClipboard },
            ]
        });

        const clipboard = TestBed.inject(Clipboard);
        underTest = new AcceptedUrlFormatComponent(clipboard);
    });

    it( "Method onCopy SHOULD call correct method WHEN copied successfully", () => {
        // given
        const copiedLink = 'copiedLink';
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();
        spyOn( mockClipboard, 'copy').and.stub();

        // when
        underTest.onCopy( copiedLink );

        // then
        expect( underTest.copiedLink ).toBe( copiedLink );
        expect( underTest.showCopiedSuccessAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedFailedAlert ).not.toHaveBeenCalled();
    });

});
