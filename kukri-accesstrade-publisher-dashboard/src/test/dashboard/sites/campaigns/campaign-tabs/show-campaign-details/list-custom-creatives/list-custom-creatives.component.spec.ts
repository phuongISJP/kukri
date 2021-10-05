import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import {
    CreativeService, CustomCreative, LocalizationService, SiteService, SubIdGroup, ListCustomCreativesComponent, SubId, AcceptedUrls, ADDITIONAL_SUB_ID, SubIdErrorMessage, AdditionalSubId, Item
} from '../../../../../../../app';

import { Assert } from '../../../../../../assert';
import { MatTabChangeEvent } from '@angular/material';
import { AcceptedUrl } from './../../../../../../../app/shared/models/campaigns/creatives/accepted-url.model';
import { OriginalCreativeDetails } from 'src/app/shared/models/campaigns/creatives/original-creative-details.model';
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

    listOriginalCreatives( siteId: number, campaignId: number ): Observable<any> {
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
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockLocalizationService = new MockLocalizationService();
    const maxLegthErrorMessage: string = 'Length should be less than 64 chars';

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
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
        const expectedCharacter = 'expectedCharacter';
        const expecteds: string[] = ['expectedCharacter'];
        spyOn( underTest, 'validatorCharacterOfSubId' ).and.returnValue( true );
        spyOn( underTest, 'validatorMaxlengthOfSubId' ).and.returnValue( false );
        spyOn( underTest, 'localizeTextBy' ).and.returnValue( expectedCharacter );

        // when
        const actual = underTest.getErrorMessageBy(text);

        // then
        expect( actual ).toEqual( expecteds );
        expect( underTest.validatorCharacterOfSubId ).toHaveBeenCalledWith( text );
        expect( underTest.validatorMaxlengthOfSubId ).toHaveBeenCalledWith( text );
        expect( underTest.localizeTextBy ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE );
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE );
    } );

    it('Method getErrorMessageBy SHOULD return max length error message WHEN have the length of text is over size', () => {
        // given
        const text = 'text';
        const expectedCharacter = 'expectedCharacter';
        const expecteds: string[] = ['expectedCharacter'];
        spyOn( underTest, 'validatorCharacterOfSubId' ).and.returnValue( false );
        spyOn( underTest, 'validatorMaxlengthOfSubId' ).and.returnValue( true );
        spyOn( underTest, 'localizeTextBy' ).and.returnValue( expectedCharacter );

        // when
        const actual = underTest.getErrorMessageBy( text );

        // then
        expect( actual ).toEqual( expecteds );
        expect( underTest.validatorCharacterOfSubId ).toHaveBeenCalledWith( text );
        expect( underTest.validatorMaxlengthOfSubId ).toHaveBeenCalledWith( text );
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE );
        expect( underTest.localizeTextBy ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE );
    } );

    it('Method getErrorMessageBy SHOULD return empty error message WHEN have the length of text is not over size AND the text do not have character invalid', () => {
        // given
        const text = 'text';
        const expecteds: string[] = [];
        spyOn( underTest, 'validatorCharacterOfSubId' ).and.returnValue( false );
        spyOn( underTest, 'validatorMaxlengthOfSubId' ).and.returnValue( false );
        spyOn( underTest, 'localizeTextBy' ).and.stub();

        // when
        const actual = underTest.getErrorMessageBy(text);

        // then
        expect( actual ).toEqual( expecteds );
        expect( underTest.validatorCharacterOfSubId ).toHaveBeenCalledWith( text );
        expect( underTest.validatorMaxlengthOfSubId ).toHaveBeenCalledWith( text );
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE );
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE );
    } );

    it('Method getErrorMessageBy SHOULD return max length and invalid character error message WHEN have the length of text is over size and contain the character invalid', () => {
        // given
        const text = 'text';
        const expectedCharacter = 'expectedCharacter';
        const expecteds: string[] = ['expectedCharacter', 'expectedCharacter'];
        spyOn( underTest, 'validatorCharacterOfSubId' ).and.returnValue( true );
        spyOn( underTest, 'validatorMaxlengthOfSubId' ).and.returnValue( true );
        const localizeTextBySpyOn = spyOn( underTest, 'localizeTextBy' );
        localizeTextBySpyOn.withArgs( ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE ).and.returnValue( expectedCharacter );
        localizeTextBySpyOn.withArgs( ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE ).and.returnValue( expectedCharacter );

        // when
        const actual = underTest.getErrorMessageBy( text );

        // then
        expect( actual ).toEqual( expecteds );
        expect( underTest.validatorCharacterOfSubId ).toHaveBeenCalledWith( text );
        expect( underTest.validatorMaxlengthOfSubId ).toHaveBeenCalledWith( text );
        expect( underTest.localizeTextBy ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE );
        expect( underTest.localizeTextBy ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE );
    } );

    it('Method validate SHOULD return true WHEN have any param invalid', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        const errorMessages = new Set<SubIdErrorMessage>( ).add( new SubIdErrorMessage('', '', '') ).add( new SubIdErrorMessage('', '', '') );
        underTest.errorMessages = errorMessages;
        spyOn( underTest, 'validatorAllFieldSubIdTabs' ).withArgs( landingUrlValidation, creativeNameValidation, imageUrlValidation ).and.stub();

        // when
        const actual = underTest.validate( landingUrlValidation, creativeNameValidation, imageUrlValidation );

        // then
        expect( actual ).toBeTruthy();
        expect( underTest.validatorAllFieldSubIdTabs ).toHaveBeenCalledWith( landingUrlValidation, creativeNameValidation, imageUrlValidation );
    } );

    it('Method validate SHOULD return false WHEN does not have any param invalid', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        const errorMessages = new Set<SubIdErrorMessage>();
        underTest.errorMessages = errorMessages;
        spyOn( underTest, 'validatorAllFieldSubIdTabs' ).withArgs( landingUrlValidation, creativeNameValidation, imageUrlValidation ).and.returnValue( errorMessages );

        // when
        const actual = underTest.validate( landingUrlValidation, creativeNameValidation, imageUrlValidation );

        // then
        expect( actual ).toBeFalsy();
        expect( underTest.validatorAllFieldSubIdTabs ).toHaveBeenCalledWith( landingUrlValidation, creativeNameValidation, imageUrlValidation );
    } );

    it('Method tabChanged SHOULD update the tab selected and update enable clear subid button WHEN tab selected is equals zero', () => {
        // given
        underTest.subIdTabSelected = 0;

        // when
        underTest.changeTab( );

        // then
        expect( underTest.enableClearSubIdButton ).toBeFalsy();
    } );

    it('Method tabChanged SHOULD update the tab selected and update enable clear subid button WHEN tab selected is not equals zero', () => {
        // given
        underTest.subIdTabSelected = 1;

        // when
        underTest.changeTab( );

        // then
        expect( underTest.enableClearSubIdButton ).toBeTruthy();
    } );

    it('Method generate SHOULD not generate custom creative WHEN have any input parameter is invalid', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        spyOn( underTest, 'validate' ).and.returnValue( true )
        spyOn( mockCreativeService, 'generateCustomCreative' ).and.stub( );
        spyOn( underTest, 'setAdditionalSubIdsItem' ).and.stub();

        // when
        underTest.generate( landingUrlValidation, creativeNameValidation, imageUrlValidation );

        // then
        expect( mockCreativeService.generateCustomCreative ).not.toHaveBeenCalled( );
        expect( underTest.setAdditionalSubIdsItem ).not.toHaveBeenCalledWith( underTest.utms );
        expect( underTest.setAdditionalSubIdsItem ).not.toHaveBeenCalledWith( underTest.targets );
        expect( underTest.setAdditionalSubIdsItem ).not.toHaveBeenCalledWith( underTest.opts );
    } );

    it('Method generate SHOULD generate custom creative WHEN have any input parameter is valid', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        spyOn( underTest, 'validate' ).and.returnValue(false);
        const customCreative:CustomCreative = new CustomCreative();
        const customCreatives: CustomCreative[] = [];
        spyOn( mockCreativeService, 'generateCustomCreative' ).and.returnValue( Observable.of({ 'isStatusOk': true, 'data': [customCreative]}));
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue(Observable.of(customCreatives));
        const setAdditionalSubIdsItemSpyOn = spyOn( underTest, 'setAdditionalSubIdsItem' );
        setAdditionalSubIdsItemSpyOn.withArgs( underTest.utms ).and.stub();
        setAdditionalSubIdsItemSpyOn.withArgs( underTest.targets ).and.stub();
        setAdditionalSubIdsItemSpyOn.withArgs( underTest.opts ).and.stub();

        // when
        underTest.generate(landingUrlValidation, creativeNameValidation, imageUrlValidation);

        // then
        expect( underTest.selectedCustomCreative ).not.toBeNull();
        expect( underTest.customCreatives ).not.toBeNull();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setAdditionalSubIdsItem ).toHaveBeenCalledWith( underTest.utms );
        expect( underTest.setAdditionalSubIdsItem ).toHaveBeenCalledWith( underTest.targets );
        expect( underTest.setAdditionalSubIdsItem ).toHaveBeenCalledWith( underTest.opts );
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

    it('Method cleanUpSubIdFields SHOULD set default value for utms tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let utms = Array({ "label": "label1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "label2", "placeHolder": "placeHolder2", "value": "value2" });
        underTest.subIdTabSelected = 1;
        spyOn( underTest, 'initAdditionalSubId' ).withArgs( ADDITIONAL_SUB_ID.UTMS ).and.returnValue( utms );

        // when
        underTest.cleanUpSubIdFields();

        // then
        expect( underTest.utms ).not.toBeNull();
        expect( underTest.utms[0].value ).toEqual('value1');
        expect( underTest.utms[1].value ).toEqual('value2');
        expect( underTest.initAdditionalSubId ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.UTMS );
    });

    it('Method cleanUpSubIdFields SHOULD set default value for targets tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let targets = Array({ "label": "label1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "label2", "placeHolder": "placeHolder2", "value": "value2" });
        underTest.subIdTabSelected = 2;
        spyOn( underTest, 'initAdditionalSubId' ).withArgs( ADDITIONAL_SUB_ID.TARGETS ).and.returnValue( targets );

        // when
        underTest.cleanUpSubIdFields();

        // then
        expect( underTest.targets ).not.toBeNull();
        expect( underTest.targets[0].value ).toEqual('value1');
        expect( underTest.targets[1].value ).toEqual('value2');
        expect( underTest.initAdditionalSubId ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.TARGETS );
    });

    it('Method cleanUpSubIdFields SHOULD set default value for opts tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let opts = Array({ "label": "label1", "placeHolder": "", "value": "value1" },
            { "label": "label2", "placeHolder": "", "value": "value2" });
        spyOn( underTest, 'initAdditionalSubId' ).withArgs( ADDITIONAL_SUB_ID.OPTS ).and.returnValue( opts );
        underTest.subIdTabSelected = 3;

        // when
        underTest.cleanUpSubIdFields();

        // then
        expect( underTest.opts ).not.toBeNull();
        expect( underTest.opts[0].value ).toEqual('value1');
        expect( underTest.opts[1].value ).toEqual('value2');
        expect( underTest.opts[0].placeHolder ).toEqual('');
        expect( underTest.opts[1].placeHolder ).toEqual('');
        expect( underTest.initAdditionalSubId ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.OPTS );
    });

    it('Method cleanUpSubIdFields SHOULD set default value for custom tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let subIds = Array({ "label": "label1", "name": "name1", "value": "value1" },
            { "label": "label2", "name": "name2", "value": "value2" });
        underTest.subIds = subIds;
        underTest.subIdTabSelected = 4;
        spyOn( underTest, 'setDefaultLabelCustomSubIds' ).and.stub();

        // when
        underTest.cleanUpSubIdFields();

        // then
        expect( underTest.subIds ).not.toBeNull();
        expect( underTest.setDefaultLabelCustomSubIds ).toHaveBeenCalled();
        expect( underTest.subIds[0].name ).toEqual('');
        expect( underTest.subIds[0].value ).toEqual('');
        expect( underTest.subIds[1].name ).toEqual('');
        expect( underTest.subIds[1].value ).toEqual('');
    });

    it('Method ngOnInit SHOULD work correctly WHEN not occurred error', () => {
        // given
        const landingUrls: AcceptedUrl[] = [{"displayValue": '', "validationValue": ''}];
        const imageUrls: AcceptedUrl[] = [{"displayValue": '', "validationValue": ''}];
        const customCreatives: CustomCreative[] = [];
        const acceptedUrls: AcceptedUrls = {"landingUrls": landingUrls, "imageUrls": imageUrls};
        const siteId: number = 100;
        const subIdGroups: SubIdGroup =  new SubIdGroup();
        underTest.isCustomCreativeAvailable = true;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue(siteId);
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue(Observable.of(customCreatives));
        spyOn( mockCreativeService, 'getCustomCreativeAcceptedUrls').and.returnValue(Observable.of(acceptedUrls));
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue(Observable.of(subIdGroups));
        spyOn( underTest, 'setDefaultLabelCustomSubIds' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        Assert.assertSame( underTest.siteId, siteId );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.customCreatives ).not.toBeNull();
        expect( underTest.acceptedUrls ).not.toBeNull();
        expect( underTest.subIds ).not.toBeNull();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.listCustomCreatives ).toHaveBeenCalledWith(siteId, underTest.campaignId );
        expect( mockCreativeService.getCustomCreativeAcceptedUrls ).toHaveBeenCalledWith(siteId, underTest.campaignId );
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( siteId );
        expect( underTest.setDefaultLabelCustomSubIds ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set no list custom creative link and set isloading false WHEN occurred error', () => {
        // given
        const siteId = 101;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        const error = new Error();
        const originalCreative = new OriginalCreativeDetails();
        originalCreative.name = "name";
        originalCreative.landingUrl = "landingUrl";
        const originalCreatives: OriginalCreativeDetails[] = [originalCreative];
        underTest.isCustomCreativeAvailable = false;
        spyOn( mockCreativeService, 'listOriginalCreatives' ).and.returnValue(Observable.of(originalCreatives));
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setDefaultLabelCustomSubIds').and.stub();
        spyOn( mockCreativeService, 'getCustomCreativeAcceptedUrls' ).and.stub();
        spyOn( mockSiteService, 'listSubIds' ).and.stub();


        // when
        underTest.ngOnInit();

        // then
        expect( underTest.originalCreatives.length ).toBe( 1 );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.listCustomCreatives ).toHaveBeenCalledWith( siteId, underTest.campaignId );
        expect( underTest.isLoading ).toBe( false );
        expect( mockCreativeService.getCustomCreativeAcceptedUrls ).not.toHaveBeenCalled();
        expect( mockSiteService.listSubIds ).not.toHaveBeenCalled();
        expect( underTest.setDefaultLabelCustomSubIds ).not.toHaveBeenCalled();
    } );

    it('Method addCreativeMessage SHOULD add correct error message WHEN field validate is empty', () => {
        // given
        const fieldValidate = {'required': true, 'url': false, 'pattern': false};
        const labelName = 'labelname';
        const requiredErrorMessage = 'requiredErrorMessage';
        const localizeTextBySpyOn = spyOn( underTest, 'localizeTextBy' );
        localizeTextBySpyOn.withArgs( labelName ).and.returnValue( labelName );
        localizeTextBySpyOn.withArgs( ADDITIONAL_SUB_ID.REQUIRED_ERROR_MESSAGE ).and.returnValue( requiredErrorMessage );
        localizeTextBySpyOn.withArgs( ).and.stub();

        // when
        underTest.addCreativeMessage( fieldValidate, labelName );

        // then
        expect( underTest.errorMessages.size ).toEqual( 1 );
        expect ( underTest.localizeTextBy ).toHaveBeenCalledWith( labelName );
        expect ( underTest.localizeTextBy ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.REQUIRED_ERROR_MESSAGE );
        expect ( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.URL_NOT_CORRECT_ERROR_MESSAGE );
        expect ( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.URL_NOT_ACCEPTED_FORMATS_ERROR_MESSAGE );
    } );

    it('Method addCreativeMessage SHOULD add correct error message WHEN field validate has url invalid', () => {
        // given
        const fieldValidate = {'required': false, 'url': true, 'pattern': false};
        const labelName = 'labelname';
        const urlErrorMessage = 'urlErrorMessage';
        const localizeTextBySpyOn = spyOn( underTest, 'localizeTextBy' );
        localizeTextBySpyOn.withArgs( labelName ).and.returnValue( labelName );
        localizeTextBySpyOn.withArgs( ADDITIONAL_SUB_ID.URL_NOT_CORRECT_ERROR_MESSAGE ).and.returnValue( urlErrorMessage );
        localizeTextBySpyOn.withArgs( ).and.stub();

        // when
        underTest.addCreativeMessage( fieldValidate, labelName );

        // then
        expect( underTest.errorMessages.size ).toEqual( 1 );
        expect ( underTest.localizeTextBy ).toHaveBeenCalledWith( labelName );
        expect ( underTest.localizeTextBy ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.URL_NOT_CORRECT_ERROR_MESSAGE );
        expect ( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.REQUIRED_ERROR_MESSAGE );
        expect ( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.URL_NOT_ACCEPTED_FORMATS_ERROR_MESSAGE );
    } );

    it('Method addCreativeMessage SHOULD add correct error message WHEN field validate has url valid but not accepted formats', () => {
        // given
        const fieldValidate = {'required': false, 'url': false, 'pattern': true};
        const labelName = 'labelname';
        const urlNotAcceptedErrorMessage = 'urlNotAcceptedErrorMessage';
        const localizeTextBySpyOn = spyOn( underTest, 'localizeTextBy' );
        localizeTextBySpyOn.withArgs( labelName ).and.returnValue( labelName );
        localizeTextBySpyOn.withArgs( ADDITIONAL_SUB_ID.URL_NOT_ACCEPTED_FORMATS_ERROR_MESSAGE ).and.returnValue( urlNotAcceptedErrorMessage );
        localizeTextBySpyOn.withArgs( ).and.stub( );

        // when
        underTest.addCreativeMessage( fieldValidate, labelName );

        // then
        expect( underTest.errorMessages.size ).toEqual( 1 );
        expect ( underTest.localizeTextBy ).toHaveBeenCalledWith( labelName );
        expect ( underTest.localizeTextBy ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.URL_NOT_ACCEPTED_FORMATS_ERROR_MESSAGE );
        expect ( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.REQUIRED_ERROR_MESSAGE );
        expect ( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.URL_NOT_CORRECT_ERROR_MESSAGE );
    } );

    it('Method addAdditionalSubIdsMessage SHOULD work correctly WHEN called', () => {
        // given
        const errorMessage: string[] = ['errorMessage'];
        let additionalSubIds: AdditionalSubId[] = Array( {"label": "label5", "placeHolder": "placeHolder5", "value": ".มเปญที่ได้รับ"} );
        const tabName = 'tabName';
        spyOn( underTest, 'getErrorMessageBy' ).withArgs( '.มเปญที่ได้รับ' ).and.returnValue( errorMessage );
        spyOn( underTest, 'addSubIdErrorMessage' ).withArgs( tabName, 'label5', 'errorMessage').and.stub( );

        // when
        underTest.addAdditionalSubIdsMessage( additionalSubIds, tabName );

        // then
        expect( underTest.getErrorMessageBy ).toHaveBeenCalledWith( '.มเปญที่ได้รับ' );
        expect( underTest.addSubIdErrorMessage ).toHaveBeenCalledWith( tabName, 'label5', 'errorMessage' );
    } );

    it('Method addCustomSubIdsMessage SHOULD work correctly WHEN sub id has name is empty and value has a character not allowed', () => {
        // given
        underTest.subIds = [{"label": "label1", "name": "", "value": "มเปญที่ได้รับ"}];
        const tabName = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_LABEL;
        const requiredErrorMessage = 'requiredError';
        const characterErrorMessage = 'characterErrorMessage';
        const localizeSpyOn = spyOn( underTest, 'localizeTextBy' );
        localizeSpyOn.withArgs('Name is required').and.returnValue(requiredErrorMessage);
        const getErrorMessageBySpyOn = spyOn( underTest, 'getErrorMessageBy' );
        getErrorMessageBySpyOn.withArgs('').and.returnValue('');
        getErrorMessageBySpyOn.withArgs('มเปญที่ได้รับ').and.returnValue(characterErrorMessage);
        const addSubIdErrorMessageSpyOn = spyOn( underTest, 'addSubIdErrorMessage' );
        addSubIdErrorMessageSpyOn.withArgs(tabName, 'label1', `name: ${requiredErrorMessage}`).and.stub();
        addSubIdErrorMessageSpyOn.withArgs(tabName, 'label1', `value: ${characterErrorMessage}`).and.stub();

        //  when
        underTest.addCustomSubIdsMessage();

        // then
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith('Value is required');
        expect( underTest.getErrorMessageBy ).toHaveBeenCalledWith('');
        expect( underTest.getErrorMessageBy ).toHaveBeenCalledWith('มเปญที่ได้รับ');
        expect( underTest.addSubIdErrorMessage ).toHaveBeenCalledWith(tabName, 'label1', `name: ${requiredErrorMessage}`);
        expect( underTest.addSubIdErrorMessage ).toHaveBeenCalledWith(tabName, 'label1', `value: ${characterErrorMessage}`);
    } );

    it('Method addCustomSubIdsMessage SHOULD work correctly WHEN sub id has name is a character not allowed and value has empty', () => {
        // given
        underTest.subIds = [{"label": "label1", "name": "มเปญที่ได้รับ", "value": ""}];
        const tabName = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_LABEL;
        const requiredErrorMessage = 'requiredError';
        const characterErrorMessage = 'characterErrorMessage';
        const localizeSpyOn = spyOn( underTest, 'localizeTextBy' );
        localizeSpyOn.withArgs('Value is required').and.returnValue(requiredErrorMessage);
        const getErrorMessageBySpyOn = spyOn( underTest, 'getErrorMessageBy' );
        getErrorMessageBySpyOn.withArgs('').and.returnValue('');
        getErrorMessageBySpyOn.withArgs('มเปญที่ได้รับ').and.returnValue(characterErrorMessage);
        const addSubIdErrorMessageSpyOn = spyOn( underTest, 'addSubIdErrorMessage' );
        addSubIdErrorMessageSpyOn.withArgs(tabName, 'label1', `value: ${requiredErrorMessage}`).and.stub();
        addSubIdErrorMessageSpyOn.withArgs(tabName, 'label1', `name: ${characterErrorMessage}`).and.stub();

        //  when
        underTest.addCustomSubIdsMessage();

        // then
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith('Name is required');
        expect( underTest.getErrorMessageBy ).toHaveBeenCalledWith('');
        expect( underTest.getErrorMessageBy ).toHaveBeenCalledWith('มเปญที่ได้รับ');
        expect( underTest.addSubIdErrorMessage ).toHaveBeenCalledWith(tabName, 'label1', `value: ${requiredErrorMessage}`);
        expect( underTest.addSubIdErrorMessage ).toHaveBeenCalledWith(tabName, 'label1', `name: ${characterErrorMessage}`);
    } );

    it('Method addCustomSubIdsMessage SHOULD work correctly WHEN sub id has name is valid and value is valid', () => {
        // given
        underTest.subIds = [{"label": "label1", "name": "name1", "value": "value1"}];
        const tabName = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_LABEL;
        spyOn( underTest, 'localizeTextBy' ).and.stub();
        const getErrorMessageBySpyOn = spyOn( underTest, 'getErrorMessageBy' );
        getErrorMessageBySpyOn.withArgs('name1').and.returnValue('');
        getErrorMessageBySpyOn.withArgs('value1').and.returnValue('');
        spyOn( underTest, 'addSubIdErrorMessage' ).and.stub();

        //  when
        underTest.addCustomSubIdsMessage();

        // then
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith('Name is required');
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith('Value is required');
        expect( underTest.getErrorMessageBy ).toHaveBeenCalledWith('name1');
        expect( underTest.getErrorMessageBy ).toHaveBeenCalledWith('value1');
        expect( underTest.addSubIdErrorMessage ).not.toHaveBeenCalledWith( );
        expect( underTest.addSubIdErrorMessage ).not.toHaveBeenCalledWith( );
    } );

    it( 'Method addCustomSubIdsMessage SHOULD work correctly WHEN sub id has duplicate name parameter', () => {
        // given
        underTest.subIds = [{ "label": "label1", "name": "name1", "value": "value1" }, { "label": "label2", "name": "name1", "value": "value2" }];
        const tabName = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_LABEL;
        const localizeSpyOn = spyOn( underTest, 'localizeTextBy' );
        const parameterExistErrorMessage = 'Parameter already exists';
        localizeSpyOn.withArgs( 'Parameter already exists' ).and.returnValue( parameterExistErrorMessage );
        const addSubIdErrorMessageSpyOn = spyOn( underTest, 'addSubIdErrorMessage' );
        addSubIdErrorMessageSpyOn.withArgs( tabName, 'label1', `name: ${parameterExistErrorMessage}` ).and.stub();
        addSubIdErrorMessageSpyOn.withArgs( tabName, 'label2', `name: ${parameterExistErrorMessage}` ).and.stub();

        // when
        underTest.addCustomSubIdsMessage();

        // then
        expect( underTest.addSubIdErrorMessage ).toHaveBeenCalledWith( tabName, 'label1', `name: ${parameterExistErrorMessage}` );
        expect( underTest.addSubIdErrorMessage ).toHaveBeenCalledWith( tabName, 'label2', `name: ${parameterExistErrorMessage}` );
    });

    it('Method validatorAllFieldSubIdTabs SHOULD work correctly WHEN called', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        const addCreativeMessageSpyOn = spyOn( underTest, 'addCreativeMessage' );
        const addAdditionalSubIdsMessageSpyOn = spyOn( underTest, 'addAdditionalSubIdsMessage' );
        addCreativeMessageSpyOn.withArgs( landingUrlValidation, ADDITIONAL_SUB_ID.LANDING_URL ).and.stub( );
        addCreativeMessageSpyOn.withArgs( creativeNameValidation, ADDITIONAL_SUB_ID.CREATIVE_NAME ).and.stub( );
        addCreativeMessageSpyOn.withArgs( imageUrlValidation, ADDITIONAL_SUB_ID.IMG_URL ).and.stub( );
        addAdditionalSubIdsMessageSpyOn.withArgs( underTest.utms, ADDITIONAL_SUB_ID.UTM_SUB_ID_LABEL ).and.stub( );
        addAdditionalSubIdsMessageSpyOn.withArgs( underTest.targets, ADDITIONAL_SUB_ID.TARGET_SUB_ID_LABEL ).and.stub( );
        addAdditionalSubIdsMessageSpyOn.withArgs( underTest.opts, ADDITIONAL_SUB_ID.OPT_SUB_ID_LABEL ).and.stub( );
        spyOn( underTest, 'addCustomSubIdsMessage' ).and.stub( );
        spyOn( underTest, 'validateOriginalCreative' ).and.stub( );

        // when
        underTest.validatorAllFieldSubIdTabs( landingUrlValidation, creativeNameValidation, imageUrlValidation );

        // then
        expect( underTest.addCreativeMessage ).toHaveBeenCalledWith( landingUrlValidation, ADDITIONAL_SUB_ID.LANDING_URL );
        expect( underTest.addCreativeMessage ).toHaveBeenCalledWith( creativeNameValidation, ADDITIONAL_SUB_ID.CREATIVE_NAME );
        expect( underTest.addCreativeMessage ).toHaveBeenCalledWith( imageUrlValidation, ADDITIONAL_SUB_ID.IMG_URL );
        expect( underTest.addAdditionalSubIdsMessage ).toHaveBeenCalledWith( underTest.utms, ADDITIONAL_SUB_ID.UTM_SUB_ID_LABEL );
        expect( underTest.addAdditionalSubIdsMessage ).toHaveBeenCalledWith( underTest.targets, ADDITIONAL_SUB_ID.TARGET_SUB_ID_LABEL );
        expect( underTest.addAdditionalSubIdsMessage ).toHaveBeenCalledWith( underTest.opts, ADDITIONAL_SUB_ID.OPT_SUB_ID_LABEL );
        expect( underTest.addCustomSubIdsMessage ).toHaveBeenCalled( );
    } );

    it('Method validateOriginalCreative SHOULD do nothing WHEN isCustomCreativeAvailable is true', () => {
        // given
        underTest.isCustomCreativeAvailable = true;

        // when
        underTest.validateOriginalCreative();

        // then
        expect( underTest.newCustomCreative.landingUrl ).toEqual( '' );
        expect( underTest.errorMessages.size ).toBe( 0 );
    } );

    it('Method validateOriginalCreative SHOULD set landing url WHEN isCustomCreativeAvailable is false and selectedOriginalCreative is not null', () => {
        // given
        underTest.isCustomCreativeAvailable = false;
        const landingUrl = 'landingUrl';
        underTest.selectedOriginalCreative = new Item( 'name', landingUrl );

        // when
        underTest.validateOriginalCreative();

        // then
        expect( underTest.newCustomCreative.landingUrl ).toBe( landingUrl );
        expect( underTest.errorMessages.size ).toBe( 0 );
    } );

    it('Method validateOriginalCreative SHOULD set error message WHEN isCustomCreativeAvailable is false and selectedOriginalCreative is null', () => {
        // given
        underTest.isCustomCreativeAvailable = false;
        spyOn( underTest, 'addSubIdErrorMessage' ).and.stub();
        spyOn( underTest, 'localizeTextBy' ).and.returnValues( 'labelNameLocalization', 'requiredErrorMessage' );

        // when
        underTest.validateOriginalCreative();

        // then
        expect( underTest.newCustomCreative.landingUrl ).toEqual( '' );
        expect( underTest.addSubIdErrorMessage ).toHaveBeenCalledWith( 'labelNameLocalization', '', 'requiredErrorMessage' );
    } );

    it('Method setAdditionalSubIdsItem SHOULD work correctly WHEN called', () => {
        // given
        underTest.newCustomCreative.subIds = [];
        const additionalSubIds: AdditionalSubId[] = Array(
            {"label": "opt1", "placeHolder": "placeHolder1", "value": "value1"},
            {"label": "opt2", "placeHolder": "placeHolder2", "value": ""},
            {"label": "opt3", "placeHolder": "placeHolder3", "value": "value3"});

        // when
        underTest.setAdditionalSubIdsItem( additionalSubIds );

        // then
        expect( underTest.newCustomCreative.subIds.length ).toEqual( 2 );
    } );

    it('Method validatorCharacterOfSubId SHOULD return false WHEN the input has the character is allowed by the regex partern ', () => {
        // given
        let input = '{}_++_{}-[]()[]()'

        // when
        let actual = underTest.validatorCharacterOfSubId(input);

        // then
        expect(actual).toBeFalsy();
    } );

    it('Method validatorCharacterOfSubId SHOULD return true WHEN the input has the character is not allowed by the regex partern ', () => {
        // given
        let input = 'ký tự không phải english'

        // when
        let actual = underTest.validatorCharacterOfSubId(input);

        // then
        expect(actual).toBeTruthy();
    } );

    it('Method generateByOriginalCreative SHOULD call generate WHEN called', () => {
        // given
        spyOn( underTest, 'generate' ).and.stub();

        // when
        let actual = underTest.generateByOriginalCreative( true );

        // then
        expect( underTest.generate ).toHaveBeenCalledWith( null, true, null );
    } );

    it( 'Method hasDuplicate SHOULD return true WHEN duplicate name exists', () => {
        // given
        underTest.subIds = initSubIds();

        // when 
        underTest.hasDuplicates("name1");

        // then
        expect( underTest.hasDuplicates ).toBeTruthy();
    });

    function initSubIds(): Array<SubId> {
        const subIds: Array<SubId> = Array(
            {"label": "", "name": "name1", "value": "value1"},
            {"label": "", "name": "name2", "value": "value2"},
            {"label": "", "name": "name3", "value": "value3"},
            {"label": "", "name": "name1", "value": "value1"}
            );
        return subIds;
    }

} );
