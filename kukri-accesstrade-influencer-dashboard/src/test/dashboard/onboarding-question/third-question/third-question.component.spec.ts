import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import {
    ThirdQuestionComponent,
    PublisherAccountService
} from '../../../../app';
import { FormBuilder } from '@angular/forms';

class MockRouter {
    navigate(): void { }
};

class MockPublisherAccountService {
    updateAccountInformation(): Observable<any> { return null };
    updateQuestionProcess(): Observable<any> { return null };
};

class MockFormBuilder {
    group() { };
}

describe( 'ThirdQuestionComponent', () => {
    let underTest: ThirdQuestionComponent;
    let mockPublisherAccountService = new MockPublisherAccountService();
    let mockRouter = new MockRouter();
    let mockFormBuilder = new MockFormBuilder();

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' )
        };
        mockFormBuilder = {
            group: jasmine.createSpy( 'group' )
        };
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: FormBuilder, useValue: mockFormBuilder },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        });
    });

    beforeEach( inject( [Router, FormBuilder, PublisherAccountService],
        ( route: Router,
            formBuilder: FormBuilder,
            publisherAccountService: PublisherAccountService ) => {
            underTest = new ThirdQuestionComponent( route, formBuilder, publisherAccountService);
        }) );

    it( 'Method update SHOULD work correctly WHEN called', () => {
        // given
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'getAccountInfo' ).and.stub();
        spyOn( mockPublisherAccountService, 'updateAccountInformation' ).and.returnValue( Observable.of( true ) );
        spyOn( mockPublisherAccountService, 'updateQuestionProcess' ).and.returnValue( Observable.of( true ) );

        // when 
        underTest.update();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard']);
    });

    it( 'Method update SHOULD show an error WHEN exception occurred', () => {
        // given
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'getAccountInfo' ).and.stub();
        spyOn( mockPublisherAccountService, 'updateAccountInformation' ).and.returnValue( Observable.of( true ) );
        spyOn( mockPublisherAccountService, 'updateQuestionProcess' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when 
        underTest.update();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
        expect( underTest.messageClass ).toEqual ( 'alert-danger' );
        expect( underTest.message ).toEqual ( 'Somethings went wrong.' );
        console.log('end')
    });
});
