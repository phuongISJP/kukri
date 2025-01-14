import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule, MatInputModule, MatRadioModule } from '@angular/material';

import { TranslateModule } from '@ngx-translate/core';

import { ItemTagsModule } from './item-tags.module';
import { SearchRadioComponent } from '../components';

@NgModule({
  imports: [ CommonModule, FormsModule, TranslateModule, MatFormFieldModule, MatInputModule, ItemTagsModule, MatRadioModule ],
  providers: [],
  declarations: [ SearchRadioComponent ],
  exports: [ SearchRadioComponent ]
})

export class SearchRadioModule {
}
