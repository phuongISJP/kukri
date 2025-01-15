import { Component } from '@angular/core';
import { ShowAccountDetailsComponent } from '../show-account-details.component';
import { CountryService } from '../../../../../shared';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../store/app.state';
import { MatDialog } from '@angular/material/dialog';

@Component({
    selector: 'app-corporate-account',
    templateUrl: 'corporate-account.component.html',
    styleUrls: ['../show-account-details.component.scss']
})
export class CorporateAccountComponent extends ShowAccountDetailsComponent {
    constructor(
        protected countryService: CountryService,
        protected store: Store<AppState>,
        protected dialog: MatDialog
    ) {
        super(countryService, store, dialog);
    }
}
