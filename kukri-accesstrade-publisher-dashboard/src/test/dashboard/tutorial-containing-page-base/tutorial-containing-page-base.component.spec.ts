import { TestBed, inject } from '@angular/core/testing';
import {
    TutorialContainingPageBaseComponent,
    LocalStorageService
} from "../../../app";

class MockLocalStorageService {
}

describe( "Test TutorialContainingPageBaseComponent: ", () => {
    let underTest: TutorialContainingPageBaseComponent;
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        } );
    } );

    beforeEach( inject( [],
        ( localStorageService: LocalStorageService) => {
            underTest = new TutorialContainingPageBaseComponent(localStorageService);
        } ) );

    it( 'Method goToStep SHOULD call correct method method WHEN called', () => {
        // given
        const step: string = 'tapYes';
        spyOn( underTest, 'doSwitchTutorial' ).and.stub();
        spyOn( underTest, 'setCurrentStep' ).and.stub();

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
        spyOn( underTest, 'activateTutorial' ).and.stub();
        spyOn( underTest, 'setCurrentStep' ).and.stub();

        // when
        underTest.startApplyCampaignTutorial();

        // then
        expect( underTest.activateTutorial ).toHaveBeenCalled();
        expect( underTest.isSmartPhone ).toHaveBeenCalled();
        expect( underTest.setCurrentStep ).toHaveBeenCalledWith( step );
    } );

    it( 'Method startApplyCampaignTutorial SHOULD set tapCampaigns step WHEN screen is not smartphone', () => {
        // given
        const step: string = 'tapCampaigns';
        spyOn( underTest, 'isSmartPhone' ).and.returnValue( false );
        spyOn( underTest, 'activateTutorial' ).and.stub();
        spyOn( underTest, 'setCurrentStep' ).and.stub();

        // when
        underTest.startApplyCampaignTutorial();

        // then
        expect( underTest.activateTutorial ).toHaveBeenCalled();
        expect( underTest.isSmartPhone ).toHaveBeenCalled();
        expect( underTest.setCurrentStep ).toHaveBeenCalledWith( step );
    } );

    it( 'Method endApplyCampaignTutorial SHOULD not call endCampaignTutorial WHEN getCurrentStep is tapCopy', () => {
        // given
        spyOn( underTest, 'endCampaignTutorial' ).and.stub();
        spyOn( underTest, 'getCurrentStep' ).and.returnValue("tapCopy");

        // when
        underTest.endApplyCampaignTutorial();

        // then
        expect( underTest.endCampaignTutorial ).not.toHaveBeenCalled();
    } );

    it( 'Method endApplyCampaignTutorial SHOULD call endCampaignTutorial WHEN getCurrentStep is not tapCopy', () => {
        // given
        spyOn( underTest, 'endCampaignTutorial' ).and.stub();
        spyOn( underTest, 'getCurrentStep' ).and.returnValue("tapAffiliatedCampaignLogo");

        // when
        underTest.endApplyCampaignTutorial();

        // then
        expect( underTest.endCampaignTutorial ).toHaveBeenCalled();
    } );
} );

