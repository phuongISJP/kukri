import { NgModule } from '@angular/core';
import { HeaderAccountMenuComponent } from '../components';
import { CommonModule } from '@angular/common';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
    declarations: [HeaderAccountMenuComponent],
    imports: [
        CommonModule,
        NgbDropdownModule,
        RouterModule,
        TranslateModule.forRoot(),
    ],
    exports: [HeaderAccountMenuComponent]
})
export class HeaderAccountMenuModule { }
