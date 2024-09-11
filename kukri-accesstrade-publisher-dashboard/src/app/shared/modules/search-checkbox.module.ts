import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule, MatInputModule } from '@angular/material';

import { TranslateModule } from '@ngx-translate/core';

import { SearchCheckboxComponent } from '../components';
import { CheckboxService } from '..';
import { ItemTagsModule } from './item-tags.module';

@NgModule( {
  imports: [ CommonModule, FormsModule, TranslateModule, MatFormFieldModule, MatInputModule, ItemTagsModule ],
    providers: [CheckboxService],
    declarations: [SearchCheckboxComponent],
    exports: [SearchCheckboxComponent]
})

export class SearchCheckboxModule { }
