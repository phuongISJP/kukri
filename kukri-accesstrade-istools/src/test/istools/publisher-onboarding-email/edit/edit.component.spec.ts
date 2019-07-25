import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import {
    CountryService,
    EmailTemplateService,
    EmailType,
    PermissionService
} from '../../../../app';
import { ActivatedRoute, Router } from "@angular/router";
import { EditComponent } from "../../../../app/istools/publisher-onboarding-email/edit/edit.component";

class MockCountryService {

}

class MockEmailTemplateService {
    updateEmailTemplateDeliveryBy( countryCode: string, onboardingTypeId: EmailType, isDelivery: boolean ) {
    }

    submitEmailTemplateBy( subject: string, body: string, countryCode: string, type: number ) {
    }
}

class MockPermissionService {
}

class MockRouter {
}

class MockActivatedRoute {

}

describe( 'DetailsComponent test', () => {
    let underTest: EditComponent;
    const countryCode = "ID";
    const selectedOnboardingType = EmailType[ EmailType.PUBLISHER_ONBOARDING_WELCOME.toString() ];
    const mockCountryService = new MockCountryService();
    const mockEmailTemplateService = new MockEmailTemplateService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute }
            ]
        } );
    } );

    beforeEach( inject( [ CountryService, EmailTemplateService, PermissionService, Router ],
        ( countryService: CountryService, emailTemplateService: EmailTemplateService,
          permissionService: PermissionService, router: Router, route: ActivatedRoute ) => {
            underTest = new EditComponent( countryService, emailTemplateService, permissionService, router, route );
        } ) );

    it( 'Method submitEmailTemplate SHOULD update email template and redirect to detail page WHEN submit email template successfully', () => {
        // given
        underTest.subject = 'subject';
        underTest.body = 'body';
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = selectedOnboardingType;
        spyOn( mockEmailTemplateService, 'submitEmailTemplateBy' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();

        // when
        underTest.submitEmailTemplate();

        // then
        expect( mockEmailTemplateService.submitEmailTemplateBy ).toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).toHaveBeenCalled();
    } );

    it( 'Method submitEmailTemplate SHOULD set correct error message and not redirect to detail page WHEN submit email template has been failed', () => {
        // given
        underTest.subject = 'subject';
        underTest.body = 'body';
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = selectedOnboardingType;
        spyOn( mockEmailTemplateService, 'submitEmailTemplateBy' ).and.returnValue( Observable.throw( new Error() ) );
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();

        // when
        underTest.submitEmailTemplate();

        // then
        expect( mockEmailTemplateService.submitEmailTemplateBy ).toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.errorMessage ).toBe( 'Failed to update the email. Please try again.' );
    } );
} );