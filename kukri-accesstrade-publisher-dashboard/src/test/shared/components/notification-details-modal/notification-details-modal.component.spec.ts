import { Notification, NotificationDetailsModalComponent } from '../../../../app';

describe( 'NotificationDetailsModalComponent  Test: ', () => {
    let underTest: NotificationDetailsModalComponent;
    const mockNotification = {
        id: 1,
        subject: 'subject',
        description: 'description',
    } as Notification;

    beforeEach( () => {
        underTest = new NotificationDetailsModalComponent( mockNotification );
    } );

    it( 'Method ngAfterViewChecked SHOULD set notification value WHEN called', () => {
        // given
        spyOn( underTest, 'calculateHeight' ).and.stub();

        // when
        underTest.ngAfterViewChecked();

        // then
        expect( underTest.calculateHeight ).toHaveBeenCalled();
    } );

    it( 'Method calculateHeight SHOULD set height value WHEN called', () => {
        // given
        underTest.wrapper = { nativeElement: { clientHeight: 100 } } as any;
        underTest.header = { nativeElement: { clientHeight: 20 } } as any;
        underTest.detail = { nativeElement: { clientHeight: 200, style: {} } } as any;

        // when
        underTest.calculateHeight();

        // then
        expect( underTest.detail.nativeElement.style.height ).toBe( '80px' );
    } );

    it( 'Method calculateHeight SHOULD not set height value WHEN detailElement height less than contentHeight', () => {
        // given
        underTest.wrapper = { nativeElement: { clientHeight: 100 } } as any;
        underTest.header = { nativeElement: { clientHeight: 20 } } as any;
        underTest.detail = { nativeElement: { clientHeight: 50, style: {} } } as any;
        // when
        underTest.calculateHeight();

        // then
        expect( underTest.detail.nativeElement.style.height ).toBe( undefined );
    } );
} );
