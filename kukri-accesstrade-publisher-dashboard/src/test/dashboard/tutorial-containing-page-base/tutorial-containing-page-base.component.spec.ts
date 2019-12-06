import { TestBed, inject } from '@angular/core/testing';
import {
    TutorialContainingPageBaseComponent,
} from "../../../app";


describe( "Test TutorialContainingPageBaseComponent: ", () => {
    let underTest: TutorialContainingPageBaseComponent;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
            ]
        } );
    } );

    beforeEach( inject( [],
        () => {
            underTest = new TutorialContainingPageBaseComponent();
        } ) );

    it( 'Method goToStep SHOULD call correct method method WHEN called', () => {
        // given
        const step: string = 'tapYes';
        spyOn( underTest, 'doSwitchTutorial' ).and.stub;
        spyOn( underTest, 'setCurrentStep' ).and.stub;

        // when
        underTest.goToStep( step );

        // then
        expect( underTest.doSwitchTutorial ).toHaveBeenCalled();
        expect( underTest.setCurrentStep ).toHaveBeenCalledWith( step )
    } );

    it( 'Method doSwitchTutorial SHOULD change switchTutorial value WHEN called', () => {
        // given
        underTest.switchTutorial = false;

        // when
        underTest.doSwitchTutorial();

        // then
        expect( underTest.switchTutorial ).toBe( true );
    } );

    it( 'Method startApplyCampaignTutorial SHOULD set tapMenuIcon step WHEN screen is smartphone', () => {
        // given
        const step: string = 'tapMenuIcon';
        spyOn( underTest, 'isSmartPhone' ).and.returnValue( true );
        spyOn( underTest, 'startCampaignTutorial' ).and.stub;
        spyOn( underTest, 'setCurrentStep' ).and.stub;

        // when
        underTest.startApplyCampaignTutorial();

        // then
        expect( underTest.startCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.isSmartPhone ).toHaveBeenCalled();
        expect( underTest.setCurrentStep ).toHaveBeenCalledWith( step );
    } );

    it( 'Method startApplyCampaignTutorial SHOULD set tapCampaigns step WHEN screen is not smartphone', () => {
        // given
        const step: string = 'tapCampaigns';
        spyOn( underTest, 'isSmartPhone' ).and.returnValue( false );
        spyOn( underTest, 'startCampaignTutorial' ).and.stub;
        spyOn( underTest, 'setCurrentStep' ).and.stub;

        // when
        underTest.startApplyCampaignTutorial();

        // then
        expect( underTest.startCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.isSmartPhone ).toHaveBeenCalled();
        expect( underTest.setCurrentStep ).toHaveBeenCalledWith( step );
    } );

    it( 'Method endApplyCampaignTutorial SHOULD call endCampaignTutorial WHEN called', () => {
        // given
        spyOn( underTest, 'endCampaignTutorial' ).and.stub;

        // when
        underTest.endApplyCampaignTutorial();

        // then
        expect( underTest.endCampaignTutorial ).toHaveBeenCalled();
    } );
} );

