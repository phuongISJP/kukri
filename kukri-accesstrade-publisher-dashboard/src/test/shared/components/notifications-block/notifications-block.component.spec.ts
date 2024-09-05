import { inject, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import {
    Notification,
    NotificationDetailsModalComponent,
    NotificationsBlockComponent
} from '../../../../app';
import { SimpleChange, SimpleChanges } from '@angular/core';

describe( 'NotificationsBlockComponent Test', () => {
    let underTest: NotificationsBlockComponent;
    const mockDialog = jasmine.createSpyObj( 'MatDialog', ['open'] );
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: MatDialog, useValue: mockDialog }
            ]
        } );
    } );
    beforeEach( inject( [
            MatDialog
        ],
        (
            dialog: MatDialog,
        ) => {
            underTest = new NotificationsBlockComponent( dialog );
        }
    ) );

    it( 'Method ngOnChanges SHOULD split notifications into pages WHEN notifications input changes', () => {
        // given
        const notifications = [{ id: 1 }, { id: 2 }, { id: 3 }];
        const changes: SimpleChanges = {
            notifications: new SimpleChange( null, notifications, true )
        };

        // when
        underTest.ngOnChanges( changes );

        // then
        expect( underTest.itemGroups.length ).toBe( 3 );
    } );

    it( 'Method ngOnChanges SHOULD not split notifications into pages WHEN notifications input is not present in changes', () => {
        // given
        const changes: SimpleChanges = {};

        // when
        underTest.ngOnChanges( changes );

        // then
        expect( underTest.itemGroups.length ).toBe( 0 );
    } );

    it( 'Method openModal SHOULD set modalConfig with mobile configuration WHEN window width is less than 768', () => {
        // given
        const mockNotification = {
            id: 1,
            subject: 'subject',
            description: 'description'
        } as Notification;
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 767 );
        const expectedModalConfig = {
            data: mockNotification,
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            borderRadius: 0,
        };

        // when
        underTest.openModal( mockNotification );

        // then
        expect( mockDialog.open ).toHaveBeenCalledWith( NotificationDetailsModalComponent, expectedModalConfig );
    } );

    it( 'Method openModal SHOULD set modalConfig with desktop configuration WHEN window width is greater than or equal to 768', () => {
        // given
        const mockNotification = {
            id: 1,
            subject: 'subject',
            description: 'description'
        } as Notification;
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 768 );
        const expectedModalConfig = {
            data: mockNotification,
            width: '50%',
            maxHeight: '60%',
        };

        // when
        underTest.openModal( mockNotification );

        // then
        expect( mockDialog.open ).toHaveBeenCalledWith( NotificationDetailsModalComponent, expectedModalConfig );
    } );
} );
