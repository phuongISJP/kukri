import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { SearchCheckboxComponent } from '../components';
import { CheckboxService } from '..';
import { ItemTagsModule } from './item-tags.module';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

@NgModule( {
  imports: [ CommonModule, FormsModule, TranslateModule, MatFormFieldModule, MatInputModule, ItemTagsModule ],
    providers: [CheckboxService],
    declarations: [SearchCheckboxComponent],
    exports: [SearchCheckboxComponent]
})

export class SearchCheckboxModule { }
