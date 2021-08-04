import { FilterComponent } from '../components/filter/filter.component';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';

@NgModule( {
    imports: [CommonModule, RouterModule, TranslateModule, FormsModule ],
    declarations: [FilterComponent],
    exports: [FilterComponent]
})

export class FilterModule { }