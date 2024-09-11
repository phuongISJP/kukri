import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

import { CheckboxService } from '../services';
import { SearchCheckboxMobileDialogComponent } from '../components';
import { MatFormFieldModule, MatInputModule } from '@angular/material';
import { ItemTagsModule } from './item-tags.module';

@NgModule({
  imports: [ CommonModule, FormsModule, TranslateModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule, ItemTagsModule ],
  providers: [ CheckboxService ],
  declarations: [ SearchCheckboxMobileDialogComponent ],
  exports: [ SearchCheckboxMobileDialogComponent ],
  entryComponents: [ SearchCheckboxMobileDialogComponent ],
})

export class SearchCheckboxMobileDialogModule {
}
