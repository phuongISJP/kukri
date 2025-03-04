import {inject, TestBed} from '@angular/core/testing';
import {ActivatedRoute, Router} from '@angular/router';
import {Country, CountryService, PermissionService} from '../../../../app';
import {SerpMonitoringComponent} from '../../../../app/istools/partner-site';
import { Observable, of, throwError } from 'rxjs';

class MockRouter {
    navigate(...params: any): void { }
}

class MockActivatedRoute {
    queryParams = of({countryCode: 'MY'});
}

class MockPermissionService {
    isAllCountryDataAccessPermitted(): Observable<any> {
        return null;
    }
}

class MockCountryService {
    getActiveCountries(): Observable<Country[]> {
        return null;
    }
}

describe('SerpMonitoringComponent Test', () => {
    let underTest: SerpMonitoringComponent;
    const mockPermissionService = new MockPermissionService();
    const mockCountryService = new MockCountryService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    const activeCountries: Country[] = [
        {code: 'MY', name: 'Malaysia', zoneId: 'Asia/Kuala_Lumpur'},
        {code: 'SG', name: 'Singapore', zoneId: 'Asia/Singapore'},
        {code: 'ID', name: 'Indonesia', zoneId: 'Asia/Jakarta'},
    ];
    beforeEach(() => {

        TestBed.configureTestingModule({
            providers: [
                {provide: ActivatedRoute, useValue: mockActivatedRoute},
                {provide: Router, useValue: mockRouter},
                {provide: PermissionService, useValue: mockPermissionService},
                {provide: CountryService, useValue: mockCountryService},
            ]
        });
    });
    beforeEach(
        inject([ActivatedRoute, Router, PermissionService, CountryService],
            (
                route: ActivatedRoute,
                router: Router,
                permissionService: PermissionService,
                countryService: CountryService,
            ) => {
                underTest = new SerpMonitoringComponent(route, router, permissionService, countryService);
            })
    );

    it('Method ngOnInit SHOULD set correct values WHEN called success and isAllCountryDataAccessPermitted is true', (() => {
        // given
        const isAllCountryDataAccessPermitted = true;
        const queryParams = {countryCode: 'ID'};
        queryParams.countryCode = 'ID';
        spyOn(mockPermissionService, 'isAllCountryDataAccessPermitted').and.returnValue(of(isAllCountryDataAccessPermitted));
        spyOn(mockCountryService, 'getActiveCountries').and.returnValue(of(activeCountries));
        mockActivatedRoute.queryParams = of(queryParams);

        // when
        underTest.ngOnInit();

        // then
        expect(mockCountryService.getActiveCountries).toHaveBeenCalled();
        expect(underTest.selectedCountryCode).toBe('ID');
        expect(underTest.activeCountryCode).toBe('ID');
        expect(underTest.selectedTabIndex).toBe(2);
        expect(underTest.isLoading).toBe(false);
        expect(underTest.activeCountries).toEqual(activeCountries);
    }));

    it('Method ngOnInit SHOULD set correct values WHEN called success and isAllCountryDataAccessPermitted is false', (() => {
        // given
        const countries: Country[] = [
            {code: 'TH', name: 'Thailand', zoneId: 'Asia/Bangkok'},
        ];
        const isAllCountryDataAccessPermitted = false;
        spyOn(mockPermissionService, 'isAllCountryDataAccessPermitted').and.returnValue(of(isAllCountryDataAccessPermitted));
        spyOn(mockCountryService, 'getActiveCountries').and.returnValue(of(countries));

        // when
        underTest.ngOnInit();

        // then
        expect(mockCountryService.getActiveCountries).toHaveBeenCalled();
        expect(mockPermissionService.isAllCountryDataAccessPermitted).toHaveBeenCalled();
        expect(underTest.activeCountryCode).toBe(countries[0].code);
        expect(underTest.selectedTabIndex).toBe(0);
        expect(underTest.isLoading).toBe(false);
        expect(underTest.activeCountries).toEqual(countries);
    }));

    it('Method ngOnInit SHOULD set default values WHEN called success and  isAllCountryDataAccessPermitted is true and selectedCountryCode is null', (() => {
        // given
        const isAllCountryDataAccessPermitted = true;
        const queryParams = null;
        spyOn(mockPermissionService, 'isAllCountryDataAccessPermitted').and.returnValue(of(isAllCountryDataAccessPermitted));
        spyOn(mockCountryService, 'getActiveCountries').and.returnValue(of(activeCountries));
        mockActivatedRoute.queryParams = of(queryParams);

        // when
        underTest.ngOnInit();

        // then
        expect(mockCountryService.getActiveCountries).toHaveBeenCalled();
        expect(underTest.selectedCountryCode).toBe('MY');
        expect(underTest.activeCountryCode).toBe('MY');
        expect(underTest.selectedTabIndex).toBe(0);
        expect(underTest.isLoading).toBe(false);
        expect(underTest.activeCountries).toEqual(activeCountries);
    }));

    it('Method ngOnInit SHOULD handle error WHEN called and error occurred', (() => {
        // given
        const error = {error: {message: 'error'}};
        spyOn(mockPermissionService, 'isAllCountryDataAccessPermitted').and.returnValue(throwError(error));
        spyOn(mockCountryService, 'getActiveCountries').and.returnValue(of(activeCountries));

        // when
        underTest.ngOnInit();

        // then
        expect(mockCountryService.getActiveCountries).toHaveBeenCalled();
        expect(mockCountryService.getActiveCountries).toHaveBeenCalled();
        expect(underTest.isLoading).toBe(false);
        expect(underTest.errorMessage).toBe('error');
    }));

    it('Method navigateTo SHOULD navigate to correct route WHEN called', () => {
        // given
        const  index = 1;
        underTest.activeCountries = activeCountries;
        const expectedQueryParams = {countryCode: underTest.activeCountries[index].code};
        spyOn(mockRouter, 'navigate').and.callThrough();

        // when
        underTest.navigateTo(index);

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([], {queryParams: expectedQueryParams, relativeTo: mockActivatedRoute});
    });
});
