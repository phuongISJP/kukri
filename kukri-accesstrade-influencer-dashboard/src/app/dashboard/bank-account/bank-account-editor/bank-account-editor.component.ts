import { Component } from '@angular/core';
import { Location } from '@angular/common';

@Component( {
    templateUrl: 'bank-account-editor.component.html'
})

export class BankAccountEditorComponent{

    constructor(private location: Location) {
    }

    ngOnInit() {
    }

    public back() {
        this.location.back();
    }
}
