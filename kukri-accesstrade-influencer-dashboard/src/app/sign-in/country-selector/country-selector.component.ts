import { Router, ActivatedRoute } from '@angular/router';
import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Country } from 'src/app/shared/models';

@Component( {
    selector: 'app-country-selector',
    templateUrl: './country-selector.component.html',
    styleUrls: ['./country-selector.component.css']
} )
export class CountrySelectorComponent implements OnInit {

    selectedCountryCode = 'MY';
    constructor( @Inject( MAT_DIALOG_DATA ) private countries: Country[], private router: Router, private activateRoute: ActivatedRoute,
        private dialogRef: MatDialogRef<CountrySelectorComponent> ) { }

    ngOnInit() {
    }

    chooseCountry( countryCode: string ) {
        this.router.navigate( [], {
            relativeTo: this.activateRoute,
            queryParams: {
                country: countryCode.toLowerCase()
            },
            queryParamsHandling: 'merge'
        } );
        this.selectedCountryCode = countryCode;
        this.dialogRef.close( { event: 'close', data: this.selectedCountryCode } );
    }
}
