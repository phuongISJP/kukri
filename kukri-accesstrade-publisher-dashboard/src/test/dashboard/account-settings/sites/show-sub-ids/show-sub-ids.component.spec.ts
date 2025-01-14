import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { DeviceService, SiteService, SubId } from '../../../../../app';
import {
    ShowSubIdsComponent
} from '../../../../../app/dashboard/account-settings/sites/show-sub-ids/show-sub-ids.component';
import { MatDialog } from '@angular/material/dialog';
import { BehaviorSubject, Observable } from 'rxjs';

class MockRoute {
}

class MockSiteService {
    createSite() {
    };

    isAccessibleUrl() {
    };

    generateTrackingUrl(subIds: SubId[], siteUrl: string) {
        return 'www.site.test';
    }
}

class MockMatDialog {
}

class MockDeviceService {
    isMobile: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    isMobile$: Observable<boolean> = this.isMobile.asObservable();
}

describe( 'ShowSubIdsComponent Test', () => {
    let underTest: ShowSubIdsComponent;
    const mockRoute = new MockRoute();
    const mockSiteService = new MockSiteService();
    const mockMatDialog = new MockMatDialog();
    const mockDeviceService = new MockDeviceService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ActivatedRoute, useValue: mockRoute },
                { provide: MatDialog, useValue: mockMatDialog },
                { provide: DeviceService, useValue: mockDeviceService },
            ]
        } );
    } );

    beforeEach( inject( [SiteService, ActivatedRoute, MatDialog, DeviceService],
        ( siteService: SiteService, route: ActivatedRoute, matDialog: MatDialog, deviceService: DeviceService ) => {
            underTest = new ShowSubIdsComponent( siteService, route, matDialog, deviceService );
        } ) );
    it('Method prepareTrackingParams SHOULD prepare tracking params correctly WHEN called', () => {
        // given
        const otpSubIds: SubId[] = [
            new SubId('label1', 'name1', 'name1'),
            new SubId('label2', 'name2', 'name2'),
        ];
        const customSubIds: SubId[] = [
            new SubId('label3', 'value3', 'name3'),
            new SubId('label4', 'value4', 'name4'),
        ];
        const expectedReviewSubIdsList: SubId[] = [
            new SubId('label1', '{name1}', 'name1'),
            new SubId('label2', '{name2}', 'name2'),
            new SubId('label3', 'value3', 'name3'),
            new SubId('label4', 'value4', 'name4'),
        ];

        // when
        underTest.prepareTrackingParams(otpSubIds, customSubIds);

        // then
        expect(underTest.reviewSubIdsList).toEqual(expectedReviewSubIdsList);
    });
} );
