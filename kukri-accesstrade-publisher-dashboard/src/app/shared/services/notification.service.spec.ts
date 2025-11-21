/**
 * NotificationService Tests
 * Tests for notification management service handling listing and marking notifications as viewed
 */

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { NotificationService } from './notification.service';
import { of } from 'rxjs';

export class MockApiService {
    getData(url: string): any { return of([]); }
    postDataAndGetResponseStatus(url: string, data: any): any { return of(200); }
}

describe('NotificationService Test', () => {
    let underTest: NotificationService;
    let mockApiService: MockApiService;

    beforeEach(() => {
        mockApiService = new MockApiService();
        
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [
                { provide: NotificationService, useFactory: () => new NotificationService(mockApiService as any) }
            ]
        });
        underTest = TestBed.inject(NotificationService);
    });

    it('SHOULD be created WHEN service is instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('Method listNotifications SHOULD fetch notifications WHEN called', () => {
        // given
        const mockNotifications: any[] = [
            { id: 1, subject: 'Test Notification 1' },
            { id: 2, subject: 'Test Notification 2' }
        ];
        spyOn(mockApiService, 'getData').and.returnValue(of(mockNotifications));

        // when
        underTest.listNotifications().subscribe(notifications => {
            // then
            expect(notifications).toEqual(mockNotifications);
            expect(notifications.length).toBe(2);
            expect(mockApiService.getData).toHaveBeenCalledWith('/v1/publishers/me/notifications');
        });
    });

    it('Method listNotifications SHOULD handle empty list WHEN no notifications exist', () => {
        // given
        const emptyNotifications: any[] = [];
        spyOn(mockApiService, 'getData').and.returnValue(of(emptyNotifications));

        // when
        underTest.listNotifications().subscribe(notifications => {
            // then
            expect(notifications).toEqual([]);
            expect(notifications.length).toBe(0);
        });
    });

    it('Method insertViewedNotifications SHOULD mark notifications as viewed WHEN called with valid IDs', () => {
        // given
        const notificationIds = [1, 2, 3];
        const expectedResponseStatus = 200;
        spyOn(mockApiService, 'postDataAndGetResponseStatus').and.returnValue(of(expectedResponseStatus));

        // when
        underTest.insertViewedNotifications(notificationIds).subscribe(status => {
            // then
            expect(status).toBe(expectedResponseStatus);
            expect(mockApiService.postDataAndGetResponseStatus).toHaveBeenCalledWith(
                '/v1/publishers/me/viewed/notifications',
                { notificationIds: notificationIds }
            );
        });
    });

    it('Method insertViewedNotifications SHOULD handle empty array WHEN called with empty notification IDs', () => {
        // given
        const emptyIds: number[] = [];
        const expectedResponseStatus = 200;
        spyOn(mockApiService, 'postDataAndGetResponseStatus').and.returnValue(of(expectedResponseStatus));

        // when
        underTest.insertViewedNotifications(emptyIds).subscribe(status => {
            // then
            expect(status).toBe(expectedResponseStatus);
        });
    });
});
