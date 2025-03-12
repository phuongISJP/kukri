import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SingleAutocompleteComponent } from '../components';
import { SingleAutocompleteFilterPipe } from '../components/single-autocomplete/single-autocomplete-filter.pipe';

@NgModule( {
    imports: [CommonModule, FormsModule],
    declarations: [SingleAutocompleteComponent, SingleAutocompleteFilterPipe],
    providers: [SingleAutocompleteFilterPipe],
    exports: [SingleAutocompleteComponent]
})

export class SingleAutocompleteModule { }
