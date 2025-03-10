import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

import { ItemTagsModule } from './item-tags.module';
import { SearchRadioComponent } from '../components';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";

@NgModule({
  imports: [ CommonModule, FormsModule, TranslateModule, MatFormFieldModule, MatInputModule, ItemTagsModule, MatRadioModule ],
  providers: [],
  declarations: [ SearchRadioComponent ],
  exports: [ SearchRadioComponent ]
})

export class SearchRadioModule {
}
