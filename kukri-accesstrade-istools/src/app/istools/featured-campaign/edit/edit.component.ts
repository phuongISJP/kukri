import { Component, ComponentFactoryResolver } from '@angular/core';
import { CountryService } from "../../../shared/services/";
import { BaseComponent } from "../base-component/base-component";

@Component( {
    templateUrl: '../base-component/base-component.html',
    styleUrls: [ './edit-style.css' ]
} )
export class EditComponent extends BaseComponent {

    constructor(
            protected componentFactoryResolver: ComponentFactoryResolver,
            protected countryService: CountryService ) {
        super( componentFactoryResolver, countryService );
    }

    ngOnInit() {
        this.tabContent = 'edit';
        super.ngOnInit();
    }
}