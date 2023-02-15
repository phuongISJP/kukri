import {LocalStorageService, NotificationComponent, NotificationService, notificationStyle} from "../../../../app";
import {inject, TestBed} from "@angular/core/testing";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {Observable, of} from "rxjs";

class MockLocalStorageService {
    setBooleanItem(key: string, value: boolean) {
    }

    setItem(key: string, value: string) {
    }
}

class MockNotificationService {
    insertViewedNotifications(): Observable<number> {
        return Observable.of(1)
    }
}

class MockModalService {
    open(): Promise<any> {
        return new Promise<any>(resolve => {
            resolve();
        });
    }
}

describe('NotificationComponent Test', () => {
    let underTest: NotificationComponent;
    let localStorageService = new MockLocalStorageService();
    let notificationService = new MockNotificationService();
    let modalService = new MockModalService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: LocalStorageService, useValue: localStorageService},
                {provide: NotificationService, useValue: notificationService},
                {provide: NgbModal, useValue: modalService}
            ]
        });
    });

    beforeEach(inject([LocalStorageService, NotificationService, NgbModal],
        (
            localStorageService: LocalStorageService,
            notificationService: NotificationService,
            modalService: NgbModal) => {
            underTest = new NotificationComponent(localStorageService, notificationService, modalService);
        }));

    it('Method ngOnChanges SHOULD open modal WHEN openModal is true and notifications length is greater than 0', () => {
        // given
        underTest.openModal = true;
        underTest.modalData = [{
            id: 1,
            description: 'test',
            type: 'test',
            style: notificationStyle.carousel_popup_every_time,
            isViewed: false
        }];
        spyOn(modalService, 'open').and.returnValue({
            result: Promise.resolve()
        });

        // when
        underTest.ngOnChanges();

        // then
        expect(modalService.open).toHaveBeenCalled();
    });

    it('Method ngOnChanges SHOULD not open modal WHEN openModal is false or notifications length is 0', () => {
        // given
        underTest.openModal = false;
        underTest.modalData = [];
        spyOn(modalService, 'open').and.stub();

        // when
        underTest.ngOnChanges();

        // then
        expect(modalService.open).not.toHaveBeenCalled();
    });

    it('Method storageViewed SHOULD call setItem of LocalStorageService with the correct key and value', () => {
        // given
        spyOn(localStorageService, 'setItem');

        // when
        underTest.storageViewed([1, 2, 3]);

        // then
        expect(localStorageService.setItem).toHaveBeenCalledWith('viewedNotifications', JSON.stringify([1, 2, 3]));
    });

    it('Method createViewedNotificationIds SHOULD return an array of ids of notifications that are not viewed and have style carousel_popup_onece', () => {
        // given
        underTest.notifications = [
            {id: 1, description: 'test', type: 'test', style: notificationStyle.carousel_popup_onece, isViewed: false},
            {id: 2, description: 'test', type: 'test', style: notificationStyle.carousel_popup_onece, isViewed: true},
            {
                id: 3,
                description: 'test',
                type: 'test',
                style: notificationStyle.carousel_popup_every_time,
                isViewed: false
            },
        ];

        // when
        let result = underTest.createViewedNotificationIds();

        // then
        expect(result).toEqual([1]);
    })

    it('Method createViewedNotificationIds SHOULD return an empty array WHEN notifications not have style carousel_popup_onece', () => {
        // given
        underTest.notifications = [
            {
                id: 1,
                description: 'test',
                type: 'test',
                style: notificationStyle.carousel_popup_every_time,
                isViewed: false
            },
            {
                id: 2,
                description: 'test',
                type: 'test',
                style: notificationStyle.carousel_popup_every_time,
                isViewed: false
            },
            {
                id: 3,
                description: 'test',
                type: 'test',
                style: notificationStyle.carousel_popup_every_time,
                isViewed: false
            },
        ];

        // when
        let result = underTest.createViewedNotificationIds();

        // then
        expect(result).toEqual([]);
    })

    it('Method onClose SHOULD insert viewed notifications WHEN viewedNotificationIds not empty', () => {
        // given
        underTest.notifications = [
            {id: 1, description: 'test', type: 'test', style: notificationStyle.carousel_popup_onece, isViewed: false},
        ];
        underTest.viewedNotificationIds = [1];
        spyOn(localStorageService, 'setBooleanItem').and.stub();
        spyOn(underTest, 'createViewedNotificationIds').and.returnValue([1]);
        spyOn(underTest, 'storageViewed').and.stub();
        spyOn(notificationService, 'insertViewedNotifications').and.returnValue(of(1));

        // when
        underTest.onClose();

        // then
        expect(localStorageService.setBooleanItem).toHaveBeenCalledWith('isReloaded', false);
        expect(underTest.storageViewed).toHaveBeenCalledWith([1]);
        expect(notificationService.insertViewedNotifications).toHaveBeenCalledWith([1]);
    });

    it('Method onClose SHOULD not insert viewed notifications WHEN viewedNotificationIds empty', () => {
        // given
        underTest.notifications = [
            {
                id: 2,
                description: 'test',
                type: 'test',
                style: notificationStyle.carousel_popup_every_time,
                isViewed: false
            },
        ];
        underTest.viewedNotificationIds = [];
        spyOn(localStorageService, 'setBooleanItem').and.stub();
        spyOn(underTest, 'storageViewed').and.stub();
        spyOn(notificationService, 'insertViewedNotifications').and.returnValue(of([1]))

        // when
        underTest.onClose();

        // then
        expect(localStorageService.setBooleanItem).toHaveBeenCalledWith('isReloaded', false);
        expect(underTest.storageViewed).toHaveBeenCalledWith([]);
        expect(notificationService.insertViewedNotifications).not.toHaveBeenCalledWith([1]);
    });
});
