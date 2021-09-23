import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SortDropDownComponent } from '../components';

@NgModule( {
    imports: [CommonModule, RouterModule, TranslateModule],
    declarations: [SortDropDownComponent],
    exports: [SortDropDownComponent]
})

export class SortDropDownModule { }