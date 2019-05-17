import { Component } from "@angular/core";
import { AuthService, CountryService, LocalizationService } from "../../services/";
import { availableLanguages } from "../../constants/common";
import { Item } from "../../models/common/item.model";
import { env } from "../../../../environments/environment";

@Component( {
    selector: 'language-switch',
    templateUrl: './language-switch.component.html'
} )

export class LanguageSwitchComponent {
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
                    this.availableLanguages = this.availableLanguagesByCountry.filter( language => {
                        return language.countryCode == countryCode;
                    } ).map( language => language.availableLanguages )[ 0 ];
                }
            )
        } else {
            this.availableLanguages = availableLanguages;
        }
    }
}