import { Component } from '@angular/core';
import { ShowAccountDetailsComponent } from '../show-account-details.component';
import { CountryService } from '../../../../../shared';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../store/app.state';
import { MatDialog } from '@angular/material/dialog';

@Component({
    selector: 'app-individual-account',
    templateUrl: 'individual-account.component.html',
    styleUrls: ['../show-account-details.component.scss']
})
export class IndividualAccountComponent extends ShowAccountDetailsComponent {
    constructor(
        protected countryService: CountryService,
        protected store: Store<AppState>,
        protected dialog: MatDialog,
    ) {
        super(countryService, store, dialog);
    }
}
