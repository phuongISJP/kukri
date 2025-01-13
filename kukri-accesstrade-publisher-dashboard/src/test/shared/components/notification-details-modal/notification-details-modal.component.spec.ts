import {
    DeviceService,
    Notification,
    NotificationDetailsModalComponent
} from '../../../../app';
import { inject, TestBed } from "@angular/core/testing";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";

class MockDeviceService {
}

describe( 'NotificationDetailsModalComponent  Test: ', () => {
    let underTest: NotificationDetailsModalComponent;
    const mockDeviceService = new MockDeviceService()
    const mockData = {
        id: 1,
        subject: 'subject',
        description: 'description',
    } as Notification;

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: mockData },
                { provide: DeviceService, useValue:mockDeviceService }
            ]
        } );
    } );
    beforeEach( inject( [
            MAT_DIALOG_DATA, DeviceService
        ],
        (
            data: any,
            deviceService: DeviceService,
        ) => {
            underTest = new NotificationDetailsModalComponent(data, deviceService );
        }
    ) );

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
