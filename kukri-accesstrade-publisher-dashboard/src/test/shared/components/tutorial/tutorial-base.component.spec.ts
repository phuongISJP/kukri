import { inject, TestBed } from '@angular/core/testing';
import {
    isTutorialActivated,
    LocalStorageService,
    tutorialStepName
} from "../../../../app";
import { Assert } from "../../../assert";
import {
    TutorialBaseComponent
} from "../../../../app/shared/components/tutorial/tutorial-base.component";

class MockLocalStorageService {
    setItem( key: string, value: any ): void { };
    getStringItem( key: string ): string | null {
        return null;
    };
    setBooleanItem( key: string, value: any ): void { };
    getBooleanItem( key: string ): boolean | null {
        return null;
    };
    removeItem( key: string ): void {
    };
}

describe( "Test TutorialBaseComponent: ", () => {
    let underTest: TutorialBaseComponent;
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        } );
    } );

    beforeEach( inject( [LocalStorageService],
        ( localStorageService: LocalStorageService) => {
            underTest = new TutorialBaseComponent(localStorageService);
        } ) );

    it( 'Method activateTutorial SHOULD set isTutorialActivated value true WHEN called', () => {
        // given
        spyOn( mockLocalStorageService, 'setBooleanItem' ).and.stub();

        // when
        underTest.activateTutorial();

        // then
        expect( mockLocalStorageService.setBooleanItem ).toHaveBeenCalledWith( isTutorialActivated, true );
    } );

    it( 'Method endCampaignTutorial SHOULD remove local storage values isTutorialActivated and tutorialStepName WHEN called', () => {
        // given
        spyOn( mockLocalStorageService, 'removeItem' ).and.stub();

        // when
        underTest.endCampaignTutorial();

        // then
        expect( mockLocalStorageService.removeItem ).toHaveBeenCalledWith(isTutorialActivated);
        expect( mockLocalStorageService.removeItem ).toHaveBeenCalledWith(tutorialStepName);
    } );

    it( 'Method setCurrentStep SHOULD set correct step in local storage WHEN isTutorialActivated is activated', () => {
        // given
        const step: string = 'tapYes';
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();
        spyOn( underTest, 'isTutorialActivated' ).and.returnValue( 1 );

        // when
        underTest.setCurrentStep( step );

        // then
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( tutorialStepName, step );
    } );

    it( 'Method setCurrentStep SHOULD not call set step in local storage WHEN isTutorialActivated is not activated', () => {
        // given
        const step: string = 'tapYes';
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();
        spyOn( underTest, 'isTutorialActivated' ).and.returnValue( 0 );

        // when
        underTest.setCurrentStep( step );

        // then
        expect( mockLocalStorageService.setItem ).not.toHaveBeenCalled();
    } );

    it( 'Method isTutorialAvailable SHOULD give correct result WHEN called', () => {
        // given
        const step: string = 'tapApplyCampaignEnd';
        const expected: boolean = true;
        spyOn( underTest, 'getCurrentStep' ).and.returnValue( step );
        spyOn( underTest, 'isTutorialActivated' ).and.returnValue( expected );

        // when
        const actual = underTest.isTutorialAvailable( step );

        // then
        Assert.assertSame( expected, actual );
    } );

    it( 'Method getCurrentStep SHOULD return correct step WHEN called', () => {
        // given
        const expected: string = 'tapApplyCampaignEnd';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( expected );

        // when
        const actual = underTest.getCurrentStep();

        // then
        Assert.assertSame( expected, actual );
    } );
    
    it( 'Method isTutorialActivated SHOULD give correct value of isTutorialActivated WHEN called', () => {
        // given
        const expected: boolean = false;
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( expected );

        // when
        const actual = underTest.isTutorialActivated();

        // then
        Assert.assertSame(false, actual);
        expect( mockLocalStorageService.getBooleanItem ).toHaveBeenCalledWith( isTutorialActivated);
    } );

    } );

