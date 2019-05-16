import { Component } from "@angular/core";
import { AuthService, CountryService, LocalizationService } from "../../services/";
import { availableLanguages } from "../../constants/common";
import { env } from "../../../../environments/environment.dev.id";
import languageAvailable = env.availableLanguagesByCountry;

@Component( {
    selector: 'lang-switch',
    templateUrl: './lang-switch.component.html'
} )

export class LangSwitchComponent {
    currentLanguageName: string;
    langAvailable: {};

    constructor( private localizationService: LocalizationService, private countryService: CountryService, private authenticateService: AuthService ) {
        this.setCurrentLanguageName();
        this.loadAvailableLanguage();
    }

    setLanguage( toLang: string ): void {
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
                    this.langAvailable = languageAvailable.filter( lang => {
                        return lang.countryCode == countryCode;
                    } ).map( lang => lang.availableLanguages )[ 0 ];
                }
            )
        } else {
            this.langAvailable = availableLanguages;
        }
    }
}