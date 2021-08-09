import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SortDropDownComponent } from '../components';

@NgModule( {
    imports: [CommonModule, RouterModule],
    declarations: [SortDropDownComponent],
    exports: [SortDropDownComponent]
})

export class SortDropDownModule { }