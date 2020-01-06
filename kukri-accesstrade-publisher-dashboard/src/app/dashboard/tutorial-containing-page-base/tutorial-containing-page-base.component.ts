import { tutorialStep } from "../../shared/constants/tutorial";
import { googleChartsChartWidthForSmartPhone } from "../../shared/constants/google-charts/common";
import { TutorialBaseComponent } from "../../shared/components/tutorial/tutorial-base.component";
import {LocalStorageService} from '../../shared/services';

declare let $: any;

export class TutorialContainingPageBaseComponent extends TutorialBaseComponent{
    switchTutorial = true;
    tutorialStep = tutorialStep;

    constructor(protected localStorageService: LocalStorageService) {
        super(localStorageService);
    }

    goToStep( step: string, event: {} = {} ): void {
        this.doSwitchTutorial();
        if ( !this.isSubMenuExtended( event ) ) {
            this.setCurrentStep( step );
        }
    }

    doSwitchTutorial(): void {
        this.switchTutorial = !this.switchTutorial;
    }

    startApplyCampaignTutorial(): void {
        if ( this.isSmartPhone() ) {
            this.setCurrentStep( this.tutorialStep[this.tutorialStep.tapMenuIcon] );
        } else {
            this.setCurrentStep( this.tutorialStep[this.tutorialStep.tapCampaigns] );
        }
        this.startCampaignTutorial();
    }
    
    startGetAffiliateLinkTutorial(): void {
        if ( this.isSmartPhone() ) {
            this.setCurrentStep( this.tutorialStep[this.tutorialStep.tapMenuIcon] );
        } else {
            this.setCurrentStep( this.tutorialStep[this.tutorialStep.tapCampaigns] );
        }
        this.startCampaignTutorial();
    }

    isSmartPhone(): boolean {
        return window.innerWidth <= googleChartsChartWidthForSmartPhone;
    }

    endApplyCampaignTutorial(): void {
        this.endCampaignTutorial();
    }

    isSubMenuExtended( event ) {
        return $( event.target ).closest( '.dropdown' ).hasClass( 'open' );
    }
}