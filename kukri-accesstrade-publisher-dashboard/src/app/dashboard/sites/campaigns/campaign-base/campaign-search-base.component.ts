import {
    CampaignTabService,
    CountryService
} from '../../../../shared/services';
import { TutorialUtil } from '../../../../shared/utils';
import { tutorialStep } from "../../../../shared/constants/tutorial";

export class CampaignSearchBaseComponent {
    currencyCode: string;
    noImagePath = 'assets/images/no-image.png';
    private switchTutorial = true;
    private tutorialStep = tutorialStep;

    constructor( protected campaignTabService: CampaignTabService, protected countryService: CountryService ) {
    }

    ngOnInit() { };

    showCampaign( id: number, name: string, tab: string, isAffiliated: boolean = false ): void {
        this.campaignTabService.selectCampaign( id, name, tab, isAffiliated );
    }

    setCurrency(): void {
        this.countryService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }
    
    ngDoCheck() {
        if ( TutorialUtil.isTutorialAvailable( this.tutorialStep[this.tutorialStep.tapLogo] ) ) {
            this.doSwitchTutorial();
        }
    }
    
    isAvailableTutorial( step: string ): boolean {
        return TutorialUtil.isTutorialAvailable( step );
    }
    goToStep( step: string ) {
        this.doSwitchTutorial();
        TutorialUtil.setCurrentStep( step );
    }

    doSwitchTutorial() {
        this.switchTutorial = !this.switchTutorial;
    }
}