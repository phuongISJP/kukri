import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { SiteService, SubId, SubIdGroup } from '../../../../../app';
import { Observable, of, throwError } from 'rxjs';
import { TranslateService } from "@ngx-translate/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import {
    UpdateSubIdsComponent
} from '../../../../../app/dashboard/account-settings/sites/update-sub-ids/update-sub-ids.component';

class MockActivatedRoute {
    snapshot = {
        params: {
            siteId: 123
        },
    };
}

class MockSiteService {
    updateSubIds(): Observable<any> {
        return of( null );
    }

    listSubIds(): Observable<any> {
        return of( null );
    };
}

class MockTranslateService {
    get() {
    };
}

class MockRouter {
    navigate() {
    };
}

class MockFormBuilder {
    group() {
        return {
            valueChanges: of({}),
            patchValue: () => {
            },
        };
    }

    control() {
        return {
            valueChanges: of({}),
            patchValue: () => {
            },
        };
    }

    get() {
        return {
            valueChanges: of({}),
            patchValue: () => {
            },
        };
    }
    array() {
        return {
            valueChanges: of({}),
            patchValue: () => {
            },
        };
    }
    valid() {
        return true;
    }
}


describe( 'UpdateSubIdComponent Test', () => {
    let underTest: UpdateSubIdsComponent;
    const mockFormBuilder = new MockFormBuilder();
    let mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockTranslateService = new MockTranslateService();
    const subIds: SubId[] = [
        { label: 'subId1', value: 'value1', name: 'name1' },
        { label: 'subId2', value: 'value2', name: 'name2' },
        { label: 'subId3', value: 'value3', name: 'name3' }
    ];
    const subIdGroup: SubIdGroup = {
        subIds,
        baseTrackingUrl: 'baseTrackingUrl'
    };
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: FormBuilder, useValue: mockFormBuilder },
            ]
        } );
        mockRouter = jasmine.createSpyObj( 'Router', ['navigate'] );
        mockActivatedRoute.snapshot.params = { siteId: 123 };
    } );

    beforeEach( inject( [SiteService, TranslateService, Router, ActivatedRoute, FormBuilder],
        ( siteService: SiteService, translate: TranslateService, router: Router, route: ActivatedRoute, fb: FormBuilder ) => {
            underTest = new UpdateSubIdsComponent( siteService, translate, router, route, fb );
        } ) );

    it( 'Method prepareTrackingParams SHOULD prepare tracking params correctly', async () => {
        // given
        const otpSubIds: SubId[] = [
            { label: 'OTP 1', value: 'otp-value-1', name: 'otp-1' },
            { label: 'OTP 2', value: 'otp-value-2', name: 'otp-2' }
        ];
        const customSubIds: SubId[] = [
            { label: 'Custom 1', value: 'custom-value-1', name: 'custom-1' },
            { label: 'Custom 2', value: 'custom-value-2', name: 'custom-2' }
        ];

        // when
        await underTest.prepareTrackingParams( otpSubIds, customSubIds );

        // then
        expect( underTest.currentParams ).toBe( 'otp-1={otp-1}&otp-2={otp-2}&custom-1=custom-value-1&custom-2=custom-value-2' );
    } );

    it( 'Method processUpdateFormValue SHOULD process update form value correctly', () => {
        // given
        const value = {
            optionalSubIds: [
                { label: 'Label 1', value: true, name: 'Name 1' },
                { label: 'Label 2', value: false, name: 'Name 2' },
                { label: 'Label 3', value: true, name: 'Name 3' },
            ],
            customSubIds: [
                { label: 'Custom Label 1', value: 'Value 1', name: 'Custom Name 1' },
                { label: 'Custom Label 2', value: 'Value 2', name: 'Custom Name 2' },
            ],
        };

        // when
        underTest.processUpdateFormValue( value );

        // then
        expect( underTest.optionalSubIdsList.length ).toBe( 2 );
        expect( underTest.optionalSubIdsList[0].label ).toBe( 'Label 1' );
        expect( underTest.optionalSubIdsList[1].name ).toBe( 'Name 3' );

        expect( underTest.customSubIdsList.length ).toBe( 2 );
        expect( underTest.customSubIdsList[0].value ).toBe( 'Value 1' );
        expect( underTest.customSubIdsList[1].label ).toBe( 'Custom Label 2' );
    } );
} );
