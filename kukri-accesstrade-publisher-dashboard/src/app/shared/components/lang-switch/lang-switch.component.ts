import { Component } from "@angular/core";
import { AuthService, CountryService, LocalizationService } from "../../services/";
import { availableLanguages } from "../../constants/common";
import { Item } from "../../models/common/item.model";
import { env } from "../../../../environments/environment";

@Component( {
    selector: 'lang-switch',
    templateUrl: './lang-switch.component.html'
} )

export class LangSwitchComponent {
    availableLanguagesByCountry = env.availableLanguagesByCountry;
    currentLanguageName: string;
    availableLanguages: Item[];

    constructor( private localizationService: LocalizationService, private countryService: CountryService, private authenticateService: AuthService ) {
    }

    ngOnInit() {
        this.setCurrentLanguageName();
        this.loadAvailableLanguage();
    }

    private setLanguage( toLang: string ): void {
        this.localizationService.setLanguage( toLang );
        this.setCurrentLanguageName();
    }

    private setCurrentLanguageName() {
        this.currentLanguageName = this.localizationService.getCurrentLanguageName();
    }

    loadAvailableLanguage() {
        if ( this.authenticateService.isSignedIn() ) {
            this.countryService.getPublisherCountryCode().subscribe(
                ( countryCode: string ) => {
                    this.availableLanguages = this.availableLanguagesByCountry.filter( lang => {
                        return lang.countryCode == countryCode;
                    } ).map( lang => lang.availableLanguages )[ 0 ];
                }
            )
        } else {
            this.availableLanguages = availableLanguages;
        }
    }
}