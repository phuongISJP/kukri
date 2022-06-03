import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MultiCheckboxComponent } from '../components';
import { TranslateModule } from '@ngx-translate/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule( {
    imports: [CommonModule,
            FormsModule, 
            TranslateModule, 
            BrowserAnimationsModule],
    declarations: [MultiCheckboxComponent],
    exports: [MultiCheckboxComponent]
})

export class MultiCheckboxModule { }