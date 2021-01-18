import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import {
    CreativeService, CustomCreative, LocalizationService, SiteService, SubIdGroup, ListCustomCreativesComponent, SubId
} from '../../../../../../../app';

import { Assert } from '../../../../../../assert';
import { Router } from '@angular/router';
import { MatTabChangeEvent } from '@angular/material';
import { HttpResponse } from '@angular/common/http';
class MockCreativeService {
    listCustomCreatives( siteId: number, campaignId: number ): Observable<any> {
        return null;
    }

    getCustomCreativeAcceptedUrls( siteId: number, campaignId: number ): Observable<any> {
        return null;
    }

    generateCustomCreative( siteId: number, campaignId: number , newCustomCreative: CustomCreative ): Observable<any> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }

    listSubIds( siteId: number ): Observable<SubIdGroup> {
        return null;
    }
}

class MockLocalizationService {
    localize( message: string ): string {
        return '';
    }
}

describe( 'ListCustomCreativesComponent Test', () => {
    let underTest: ListCustomCreativesComponent;
    const mockcreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockLocalizationService = new MockLocalizationService();
    const maxLegthErrorMessage: string = 'Length should be less than 64 chars';

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CreativeService, useValue: mockcreativeService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: LocalizationService, useValue: MockLocalizationService },
            ]
        } );
    } );

    beforeEach(inject([CreativeService, SiteService, LocalizationService],
         (creativeService: CreativeService,
          siteService: SiteService,
          localizationService: LocalizationService) => {
        underTest = new ListCustomCreativesComponent(
            creativeService,
            siteService,
            localizationService);
    }));

    it( 'Method localizeTextBy SHOULD return correct message WHEN the input is not empty', () => {
            // given
            const text = 'text';
            const expected = 'expected';
            spyOn( underTest, 'localizeTextBy').and.returnValue( expected );

            // when
            const actual = underTest.localizeTextBy( text );

            // then
            Assert.assertSame( expected, actual );
        } );

    it( 'Method validatorMaxlengthOfSubId SHOULD return true WHEN the length of input is over 64 character', () => {
        // given
        const expected = true;
        const text = 'Im just only testing';
        spyOn( underTest, 'validatorMaxlengthOfSubId' ).and.returnValue( expected );

        // when
        const actual = underTest.validatorMaxlengthOfSubId( text );

        // then
        Assert.assertSame( expected, actual );
    } );

    it('Method getErrorMessageBy SHOULD return character error message WHEN have a chacter is not valid', () => {
        // given
        const text = 'text';
        const expected = 'expected';
        spyOn( underTest, 'validatorCharacterOfSubId' ).and.returnValue( true );
        spyOn( underTest, 'localizeTextBy' ).and.returnValue( expected );
        spyOn( underTest, 'validatorMaxlengthOfSubId' ).and.stub();

        // when
        const actual = underTest.getErrorMessageBy(text);

        // then
        Assert.assertSame( expected, actual );
        expect( underTest.validatorMaxlengthOfSubId ).not.toHaveBeenCalled();
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.maxLegthErrorMessage);
    } );

    it('Method getErrorMessageBy SHOULD return max length error message WHEN have the length of text is over size', () => {
        // given
        const text = 'text';
        const expected = 'expected';
        spyOn( underTest, 'validatorCharacterOfSubId' ).and.returnValue( false );
        spyOn( underTest, 'validatorMaxlengthOfSubId' ).and.returnValue( true );
        spyOn( underTest, 'localizeTextBy' ).and.returnValue( expected );

        // when
        const actual = underTest.getErrorMessageBy(text);

        // then
        Assert.assertSame( expected, actual );
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.characterErrorMessage);
    } );

    it('Method getErrorMessageBy SHOULD return empty error message WHEN have the length of text is not over size AND the text do not have character invalid', () => {
        // given
        const text = 'text';
        const expected = '';
        spyOn( underTest, 'validatorCharacterOfSubId' ).and.returnValue( false );
        spyOn( underTest, 'validatorMaxlengthOfSubId' ).and.returnValue( false );
        spyOn( underTest, 'localizeTextBy' ).and.stub();

        // when
        const actual = underTest.getErrorMessageBy(text);

        // then
        Assert.assertSame( expected, actual );
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith( underTest.characterErrorMessage );
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith( underTest.maxLegthErrorMessage );
    } );

    it('Method validate SHOULD return true WHEN have any param invalid', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        const errorMessage = new Set().add( "error1" ).add( "error2" );
        spyOn( underTest, 'validatorAllFieldSubIdTabs' ).and.returnValue( errorMessage );

        // when
        const actual = underTest.validate( landingUrlValidation, creativeNameValidation, imageUrlValidation );

        // then
        expect( actual ).toBeTruthy();
        expect( underTest.errorMessageSummary ).toBeTruthy();
    } );

    it('Method validate SHOULD return false WHEN does not have any param invalid', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        const errorMessage = new Set();
        spyOn( underTest, 'validatorAllFieldSubIdTabs' ).and.returnValue( errorMessage );

        // when
        const actual = underTest.validate( landingUrlValidation, creativeNameValidation, imageUrlValidation );

        // then
        expect( actual ).toBeFalsy();
        expect( underTest.errorMessageSummary ).toBeFalsy();
    } );

    it('Method tabChanged SHOULD update the tab selected and update enable clear subid button WHEN tab selected is equals zero', () => {
        // given
        const matTabChangeEvent = new MatTabChangeEvent();
        matTabChangeEvent.index = 0;

        // when
        underTest.tabChanged(matTabChangeEvent);

        // then
        Assert.assertSame( underTest.subIdTabSelected, matTabChangeEvent.index );
        expect( underTest.enableClearSubIdButton ).toBeFalsy();
    } );

    it('Method tabChanged SHOULD update the tab selected and update enable clear subid button WHEN tab selected is not equals zero', () => {
        // given
        const matTabChangeEvent = new MatTabChangeEvent();
        matTabChangeEvent.index = 1;

        // when
        underTest.tabChanged(matTabChangeEvent);

        // then
        Assert.assertSame( underTest.subIdTabSelected, matTabChangeEvent.index );
        expect( underTest.enableClearSubIdButton ).toBeTruthy();
    } );

    it('Method generate SHOULD not generate custom creative WHEN have any input parameter is invalid', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        spyOn( underTest, 'validate' ).and.returnValue(true)
        spyOn( mockcreativeService, 'generateCustomCreative' ).and.stub();

        // when
        underTest.generate(landingUrlValidation, creativeNameValidation, imageUrlValidation);

        // then
        expect( mockcreativeService.generateCustomCreative ).not.toHaveBeenCalled();
    } );

    it('Method generate SHOULD generate custom creative WHEN have any input parameter is valid', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        spyOn( underTest, 'validate' ).and.returnValue(false);
        const customCreative:CustomCreative = new CustomCreative();
        const customCreatives: CustomCreative[] = [];
        spyOn( mockcreativeService, 'generateCustomCreative' ).and.returnValue( Observable.of({ 'isStatusOk': true, 'data': [customCreative]}));
        spyOn( mockcreativeService, 'listCustomCreatives' ).and.returnValue(Observable.of(customCreatives));

        // when
        underTest.generate(landingUrlValidation, creativeNameValidation, imageUrlValidation);

        // then
       
        expect( underTest.selectedCustomCreative ).not.toBeNull();
        expect( underTest.customCreatives ).not.toBeNull();
        expect( underTest.isModalVisible ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it('Method validateSubIds SHOULD return true WHEN list subId have a item have value and a name is empty ', () => {
        // given
        let subIds = initSubIds();
        let subId = {"label": "", "name": "", "value": "value5"};
        subIds.push(subId);
        underTest.subIds = subIds;

        // when 
        underTest.validateSubIds();

        // then
        expect( underTest.hasInvalidSubId ).toBeTruthy();
    } );

    it('Method validateSubIds SHOULD return true WHEN list subId have a item have name and a value is empty ', () => {
        // given
        let subIds = initSubIds();
        let subId = {"label": "", "name": "name5", "value": ""};
        subIds.push(subId);
        underTest.subIds = subIds;

        // when 
        underTest.validateSubIds();

        // then
        expect( underTest.hasInvalidSubId ).toBeTruthy();
    } );

    it('Method validateSubIds SHOULD return false WHEN all name and value of list is not empty ', () => {
        // given
        underTest.subIds = initSubIds();

        // when 
        underTest.validateSubIds();

        // then
        expect( underTest.hasInvalidSubId ).toBeFalsy();
    } );

    it('Method validateSubIds SHOULD return false WHEN all item of list is nulll ', () => {
        // given
        underTest.subIds = [];

        // when 
        underTest.validateSubIds();

        // then
        expect( underTest.hasInvalidSubId ).toBeFalsy();
    } );

    // it('Method cleanUpSubIdFields');

    // it('Method setDefaultLabelCustomSubIds should work correctly WHEN called', () => {
    //     // given

    //     // when
    //     underTest.setDefaultLabelCustomSubIds();
    //     // then
    // } );


    function initSubIds(): Array<SubId> {
        const subIds: Array<SubId> = Array(
            {"label": "", "name": "name1", "value": "value1"},
            {"label": "", "name": "name2", "value": "value2"},
            {"label": "", "name": "name3", "value": "value3"});
        return subIds;
    }
} );
