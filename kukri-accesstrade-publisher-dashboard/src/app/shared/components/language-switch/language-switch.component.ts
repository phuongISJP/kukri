import {Component, EventEmitter, HostListener, Output} from "@angular/core";
import { AuthService, CountryService, LocalizationService } from "../../services/";
import { availableLanguages } from "../../constants/common";
import { Item } from "../../models/common/item.model";
import { env } from "../../../../environments/environment";

@Component( {
    selector: 'language-switch',
    templateUrl: './language-switch.component.html',
    styleUrls: ['./language-switch.component.scss']
} )

export class LanguageSwitchComponent {
    @Output() openLanguageMenu: EventEmitter<any> = new EventEmitter();
    availableLanguagesByCountry: any = env.availableLanguagesByCountry;
    currentLanguageCode: string;
    isMobile = false;
    availableLanguages: Item[];

    constructor( private localizationService: LocalizationService, private countryService: CountryService, private authenticateService: AuthService ) {
    }

    ngOnInit() {
        this.setCurrentLanguageName();
        this.loadAvailableLanguage();
        this.isMobile = window.innerWidth < 768;
    }

    private setLanguage( toLang: string ): void {
        this.localizationService.setLanguage( toLang );
        this.setCurrentLanguageName();
    }

    private setCurrentLanguageName() {
        this.currentLanguageCode = this.localizationService.getCurrentLanguageCode();
    }

    loadAvailableLanguage() {
        if ( this.authenticateService.isSignedIn() ) {
            this.countryService.getPublisherCountryCode().subscribe(
                ( countryCode: string ) => {
                    this.availableLanguages = this.availableLanguagesByCountry[ countryCode ];
                }
            );
        } else {
            this.availableLanguages = availableLanguages;
        }
    }

    openMenu() {
        if ( this.isMobile ) {
            this.openLanguageMenu.emit( true );
        }
    }

    @HostListener( 'document:click', ['$event'] )
    onClick( event: MouseEvent ) {
        const element = document.getElementById( 'language-menu-wrapper' );
        const isOutsideClick = element && !element.contains( event.target as Node );

        if ( isOutsideClick ) {
            this.openLanguageMenu.emit( false );
        }

        document.querySelectorAll( '.language-menu-list' ).forEach( item => {
            if ( item.contains( event.target as Node ) ) {
                this.openLanguageMenu.emit( false );
            }
        } );
    }
}