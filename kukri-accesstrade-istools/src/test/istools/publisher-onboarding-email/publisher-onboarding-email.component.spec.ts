import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router } from "@angular/router";
import {
    CountryService,
    EmailTemplateService,
    EmailType,
    PermissionService,
    PublisherOnboardingEmailComponent
} from '../../../app';
import { SanitizeHtmlPipe } from "../../../app/shared/pipes";
import { DetailsComponent } from '../../../app/istools/publisher-onboarding-email/details/details.component';

class MockCountryService {
    getPermittedCountries() {
    }
}

class MockPermissionService {
    isAllCountryDataAccessPermitted() {
    }

    hasPermission(): Observable<any> {
        return Observable.of( null );
    }
}

class MockEmailTemplateService {
    getEmailTemplateBy( countryCode: string, onboardingType: EmailType ) {
    }
}

class MockRouter {

}

class MockActivatedRoute {

}
class MockSanitizeHtmlPipe {
    transform() {
    }
}

describe( 'PublisherOnboardingEmailComponent test', () => {
    let underTest: PublisherOnboardingEmailComponent;
    let detailsComponentRef: DetailsComponent;
    const countryCodeIndonesia = "ID";
    const publisherOnboardingWelcome = EmailType.PUBLISHER_ONBOARDING_WELCOME;
    const types = [ 'PUBLISHER_ONBOARDING_WELCOME', 'PUBLISHER_ONBOARDING_DAY1',
        'PUBLISHER_ONBOARDING_DAY2', 'PUBLISHER_ONBOARDING_DAY3',
        'PUBLISHER_ONBOARDING_DAY4', 'PUBLISHER_ONBOARDING_DAY5',
        'PUBLISHER_ONBOARDING_DAY6', 'PUBLISHER_ONBOARDING_DAY7' ];
    const countries = [ { code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" },
        { code: "SG", name: "Singapore", zoneId: "Asia/Singapore" } ];

    const mockCountryService = new MockCountryService();
    const mockPermissionService = new MockPermissionService();
    const mockEmailTemplateService = new MockEmailTemplateService();
    const mockSanitizeHtmlPipe = new MockSanitizeHtmlPipe();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SanitizeHtmlPipe, useValue: mockSanitizeHtmlPipe }
            ]
        });
    });

    beforeEach( inject( [CountryService, EmailTemplateService, PermissionService, ActivatedRoute, SanitizeHtmlPipe],
        ( countryService: CountryService,
          emailTemplateService: EmailTemplateService,
          permissionService: PermissionService, router: Router, route: ActivatedRoute, sanitizeHtmlPipe: SanitizeHtmlPipe ) => {
            underTest = new PublisherOnboardingEmailComponent( countryService, emailTemplateService, permissionService );
            detailsComponentRef = new DetailsComponent( countryService, emailTemplateService, permissionService, router, route, sanitizeHtmlPipe );
    }) );

    it( 'Method ngOnInit SHOULD call getPermittedCountries and setTypes method WHEN staff has permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'getPermittedCountries' ).and.stub();
        spyOn( underTest, 'setTypes' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.setTypes ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD call getPermittedCountries and setTypes method WHEN staff has no permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'getPermittedCountries' ).and.stub();
        spyOn( underTest, 'setTypes' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getPermittedCountries ).not.toHaveBeenCalled();
        expect( underTest.setTypes ).not.toHaveBeenCalled();
    });

    it( 'Method setTypes SHOULD set correct types and lastOnboardingType WHEN called', () => {
        // when
        underTest.setTypes();

        // then
        expect( underTest.types ).toEqual( types );
    });

    it( 'Method selectCountryTab SHOULD set correct countryCode and call setContents WHEN called', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        spyOn( underTest.componentRef, 'setContents' ).and.stub();

        // when
        underTest.selectCountryTab( countryCodeIndonesia );

        // then
        expect( underTest.componentRef.selectedCountryCode ).toEqual( countryCodeIndonesia );
        expect( underTest.componentRef.setContents ).toHaveBeenCalled();
    });

    it( 'Method selectType SHOULD set correct selectedOnboardingType and call setContents WHEN called', () => {
        // given
        underTest.componentRef = detailsComponentRef;
        spyOn( underTest.componentRef, 'setContents' ).and.stub();

        // when
        underTest.selectType( publisherOnboardingWelcome );

        // then
        expect( underTest.componentRef.setContents ).toHaveBeenCalled();
    });

    it( 'Method onActivate SHOULD set correct componentRef and set isDetailsPage to true WHEN called', () => {
        // when
        underTest.onActivate( detailsComponentRef );

        // then
        expect( underTest.componentRef ).toBe( detailsComponentRef );
        expect( underTest.isDetailsPage ).toBe( true );
    });

    it( 'Method getPermittedCountries SHOULD set correct countries WHEN no error occurred', () => {
        // given
        spyOn( mockCountryService, 'getPermittedCountries' ).and.returnValue( Observable.of( countries ) );

        // when
        underTest.getPermittedCountries();

        // then
        expect( mockCountryService.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.countries ).toBe( countries );
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method getPermittedCountries SHOULD true on failed WHEN error occurred', () => {
        // given
        spyOn( mockCountryService, 'getPermittedCountries' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.getPermittedCountries();

        // then
        expect( mockCountryService.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.countries ).toEqual( [] );

        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
    });
});
