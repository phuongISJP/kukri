import { Component, ComponentFactoryResolver } from '@angular/core';
import { CountryService } from "../../../shared/services/";
import { BaseComponent } from "../base-component/base-component";

@Component( {
    templateUrl: '../base-component/base-component.html',
    styleUrls: [ './details-style.css' ]
} )
export class DetailsComponent extends BaseComponent {

    constructor(
            protected componentFactoryResolver: ComponentFactoryResolver,
            protected countryService: CountryService) {
        super( componentFactoryResolver, countryService );
    }

    ngOnInit() {
        this.tabContent = 'detail';
        super.ngOnInit();
    }
}
