import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {Country, CountryService, PermissionService} from '../../../shared';
import {forkJoin} from 'rxjs';
import {HttpErrorResponse} from '@angular/common/http';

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
    isSaveSetting: boolean;
    successMessage = '';
    errorMessage = '';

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
            this.selectedCountryCode = params.countryCode;
        });
        forkJoin([this.permissionService.isAllCountryDataAccessPermitted(),
            this.countryService.getStaffCountryCode(),
            this.countryService.getActiveCountries()]).subscribe(
            ([isAllCountryDataAccessPermitted, countryCode, activeCountries]) => {
                if (isAllCountryDataAccessPermitted) {
                    this.activeCountries = activeCountries;
                    const indonesiaIndex = this.activeCountries.findIndex(country => country.code === 'ID');
                    if (indonesiaIndex !== -1) {
                        this.activeCountries.push(this.activeCountries.splice(indonesiaIndex, 1)[0]);
                    }
                }
                if (this.selectedCountryCode) {
                    this.activeCountryCode = this.selectedCountryCode;
                } else {
                    this.activeCountryCode = 'MY';
                    this.selectedCountryCode = 'MY';
                }
                this.selectedTabIndex = this.activeCountries.findIndex(country => country.code === this.selectedCountryCode);
                this.isLoading = false;
            },
            (error: HttpErrorResponse) => {
                this.isLoading = false;
                this.errorMessage = error.error.message;
            }
        );
    }

    navigateTo(index: number) {
        this.router.navigate([], {
            queryParams: this.activeCountries[index].code ? {countryCode: this.activeCountries[index].code} : {},
            relativeTo: this.route
        });
    }

    saveSetting() {
        this.isSaveSetting = !this.isSaveSetting;
        this.successMessage = 'The settings have been saved successfully.';
    }
}
