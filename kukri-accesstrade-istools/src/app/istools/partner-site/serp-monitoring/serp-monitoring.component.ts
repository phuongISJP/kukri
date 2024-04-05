import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {HttpErrorResponse} from '@angular/common/http';

import {forkJoin} from 'rxjs';

import {Country, CountryService, PermissionService} from '../../../shared';

@Component({
    selector: 'app-serp-monitoring',
    templateUrl: './serp-monitoring.component.html',
    styleUrls: ['./serp-monitoring.component.scss']
})

export class SerpMonitoringComponent implements OnInit {
    selectedCountryCode: string;
    isLoading = false;
    activeCountryCode = '';
    activeCountries: Country[] = [];
    tabContent = '';
    selectedTabIndex = 0;
    successMessage = '';
    errorMessage = '';
    isAllCountryDataAccessPermitted = false;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private permissionService: PermissionService,
        private countryService: CountryService,
    ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.route.queryParams.subscribe(params => {
            if (params && params.countryCode) {
                this.selectedCountryCode = params.countryCode;
            }
        });
        forkJoin([this.permissionService.isAllCountryDataAccessPermitted(),
            this.countryService.getActiveCountries()]).subscribe(
            ([isAllCountryDataAccessPermitted, activeCountries]) => {
                this.isAllCountryDataAccessPermitted = isAllCountryDataAccessPermitted;
                this.activeCountries = activeCountries;
                this.activeCountryCode = this.activeCountries[0].code;
                if (this.isAllCountryDataAccessPermitted) {
                    const indonesiaIndex = this.activeCountries.findIndex(country => country.code === 'ID');
                    if (indonesiaIndex !== -1) {
                        this.activeCountries.push(this.activeCountries.splice(indonesiaIndex, 1)[0]);
                    }
                    this.activeCountryCode = this.selectedCountryCode = this.selectedCountryCode || 'MY';
                    this.selectedTabIndex = this.activeCountries.findIndex(country => country.code === this.selectedCountryCode);
                    this.navigateTo(this.selectedTabIndex);
                }
                this.isLoading = false;
            },
            (error: HttpErrorResponse) => {
                this.isLoading = false;
                this.errorMessage = error.error.message;
            }
        );
    }

    navigateTo(index: number) {
        const countryCode = this.activeCountries[index].code;
        this.router.navigate([], {
            queryParams: countryCode ? {countryCode} : {},
            relativeTo: this.route
        });
    }
}
