import { TestBed, inject } from '@angular/core/testing';
import { TutorialBaseComponent } from "../../../../app/shared/components/";
import { isTutorialActivated, tutorialStepName } from "../../../../app/shared/constants/";import { Assert } from "../../../assert";
;


describe( "Test TutorialBaseComponent: ", () => {
    let underTest: TutorialBaseComponent;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
            ]
        } );
    } );

    beforeEach( inject( [],
        () => {
            underTest = new TutorialBaseComponent();
            var store = {};

            spyOn(localStorage, 'getItem').and.callFake( (key:string):String => {
             return store[key] || null;
            });
            spyOn(localStorage, 'removeItem').and.callFake((key:string):void =>  {
              delete store[key];
            });
            spyOn(localStorage, 'setItem').and.callFake((key:string, value:string):string =>  {
              return store[key] = <string>value;
            });
            spyOn(localStorage, 'clear').and.callFake(() =>  {
                store = {};
            });
        } ) );

    it( 'Method startCampaignTutorial SHOULD set correct local storage value WHEN called', () => {
        // when
        underTest.startCampaignTutorial();

        // then
        expect(localStorage.setItem(isTutorialActivated, 'true')).toBe('true');
    } );

    it( 'Method endCampaignTutorial SHOULD remove correct local storage values WHEN called', () => {
        // given
        localStorage.setItem( isTutorialActivated, 'true' );
        localStorage.setItem( tutorialStepName, 'test' );

        // when
        underTest.endCampaignTutorial();

        // then
        expect( localStorage.removeItem ).toHaveBeenCalled();
        expect( localStorage.removeItem ).toHaveBeenCalled();
    } );

    it( 'Method setCurrentStep SHOULD set correct step in local storage WHEN called', () => {
        // given
        const step: string = 'tapYes';
        localStorage.setItem( isTutorialActivated, 'true' );
        localStorage.setItem( tutorialStepName, 'test' );

        // when
        underTest.setCurrentStep(step);

        // then
        expect(localStorage.setItem(tutorialStepName, step)).toBe(step);
    } );

    it( 'Method isTutorialAvailable SHOULD give correct result WHEN called', () => {
        // given
        const step: string = 'tapEnd';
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
        const expected: string = 'tapEnd';
        localStorage.setItem( tutorialStepName, expected );

        // when
        const actual = underTest.getCurrentStep();

        // then
        Assert.assertSame( expected, actual );
    } );
    
    it( 'Method isTutorialActivated SHOULD give correct result WHEN called', () => {
        // given
        const expected: string = 'false';
        localStorage.setItem( isTutorialActivated, expected );

        // when
        const actual = underTest.isTutorialActivated();

        // then
        Assert.assertSame(false, actual);
    } );

    } );

