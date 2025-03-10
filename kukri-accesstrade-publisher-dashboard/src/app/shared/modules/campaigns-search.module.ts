import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { TranslateModule } from '@ngx-translate/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { CampaignsSearchComponent } from '../components';
import { SearchCheckboxModule } from './search-checkbox.module';
import { LoaderModule } from './loader.module';
import { DirectivesModule } from './directives.module';
import { CampaignsSearchMobileDialogModule } from './campaigns-search-mobile-dialog.module';
import { MatFormFieldModule } from "@angular/material/form-field";

@NgModule({
  declarations: [ CampaignsSearchComponent ],
  imports: [
    CommonModule,
    TranslateModule.forRoot(),
    SearchCheckboxModule,
    FormsModule,
    LoaderModule,
    MatFormFieldModule,
    MatInputModule,
    MatMenuModule,
    NgbDropdownModule,
    DirectivesModule,
    CampaignsSearchMobileDialogModule,
  ],
  exports: [ CampaignsSearchComponent ]
})
export class CampaignsSearchModule {
}
