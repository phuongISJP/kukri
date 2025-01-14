import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatFormFieldModule, MatInputModule, MatRadioModule } from '@angular/material';

import { CheckboxService } from '../services';
import { SearchRadioMobileDialogComponent } from '../components';
import { ItemTagsModule } from './item-tags.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    ItemTagsModule,
    MatRadioModule,
  ],
  providers: [ CheckboxService ],
  declarations: [ SearchRadioMobileDialogComponent ],
  exports: [ SearchRadioMobileDialogComponent ],
  entryComponents: [ SearchRadioMobileDialogComponent ],
})

export class SearchRadioMobileDialogModule {
}
