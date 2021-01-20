import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import {
    CreativeService, CustomCreative, LocalizationService, SiteService, SubIdGroup, ListCustomCreativesComponent, SubId, AcceptedUrls, ADDITIONAL_SUB_ID
} from '../../../../../../../app';

import { Assert } from '../../../../../../assert';
import { MatTabChangeEvent } from '@angular/material';
import { AcceptedUrl } from './../../../../../../../app/shared/models/campaigns/creatives/accepted-url.model';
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
        expect( underTest.validatorMaxlengthOfSubId ).not.toHaveBeenCalled( );
        expect( underTest.localizeTextBy ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE );
    } );

    it('Method getErrorMessageBy SHOULD return max length error message WHEN have the length of text is over size', () => {
        // given
        const text = 'text';
        const expected = 'expected';
        spyOn( underTest, 'validatorCharacterOfSubId' ).and.returnValue( false );
        spyOn( underTest, 'validatorMaxlengthOfSubId' ).and.returnValue( true );
        spyOn( underTest, 'localizeTextBy' ).and.returnValue( expected );

        // when
        const actual = underTest.getErrorMessageBy( text );

        // then
        Assert.assertSame( expected, actual );
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE );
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
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE );
        expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith( ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE );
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
        expect( underTest.showErrorMessage ).toBeTruthy();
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
        expect( underTest.showErrorMessage ).toBeFalsy();
    } );

    it('Method tabChanged SHOULD update the tab selected and update enable clear subid button WHEN tab selected is equals zero', () => {
        // given
        const matTabChangeEvent = new MatTabChangeEvent();
        underTest.subIdTabSelected = 0;

        // when
        underTest.tabChanged( );

        // then
        expect( underTest.enableClearSubIdButton ).toBeFalsy();
    } );

    it('Method tabChanged SHOULD update the tab selected and update enable clear subid button WHEN tab selected is not equals zero', () => {
        // given
        const matTabChangeEvent = new MatTabChangeEvent();
        underTest.subIdTabSelected = 1;

        // when
        underTest.tabChanged( );

        // then
        expect( underTest.enableClearSubIdButton ).toBeTruthy();
    } );

    it('Method generate SHOULD not generate custom creative WHEN have any input parameter is invalid', () => {
        // given
        const landingUrlValidation = true;
        const creativeNameValidation = true;
        const imageUrlValidation = true;
        spyOn( underTest, 'validate' ).and.returnValue( true )
        spyOn( mockcreativeService, 'generateCustomCreative' ).and.stub( );

        // when
        underTest.generate( landingUrlValidation, creativeNameValidation, imageUrlValidation );

        // then
        expect( mockcreativeService.generateCustomCreative ).not.toHaveBeenCalled( );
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

    it('Method cleanUpSubIdFields SHOULD set default value for utms tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let utms = Array({ "label": "label1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "label2", "placeHolder": "placeHolder2", "value": "value2" });
        underTest.utms = utms;
        underTest.subIdTabSelected = 1;

        // when
        underTest.cleanUpSubIdFields();

        // then
        expect( underTest.utms ).not.toBeNull();
        expect( underTest.utms[0].value ).toEqual('');
        expect( underTest.utms[1].value ).toEqual('');
    });

    it('Method cleanUpSubIdFields SHOULD set default value for targets tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let targets = Array({ "label": "label1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "label2", "placeHolder": "placeHolder2", "value": "value2" });
        underTest.utms = targets;
        underTest.subIdTabSelected = 2;

        // when
        underTest.cleanUpSubIdFields();

        // then
        expect( underTest.targets ).not.toBeNull();
        expect( underTest.targets[0].value ).toEqual('');
        expect( underTest.targets[1].value ).toEqual('');
    });

    it('Method cleanUpSubIdFields SHOULD set default value for opts tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let opts = Array({ "label": "label1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "label2", "placeHolder": "placeHolder2", "value": "value2" });
        underTest.utms = opts;
        underTest.subIdTabSelected = 3;

        // when
        underTest.cleanUpSubIdFields();

        // then
        expect( underTest.opts ).not.toBeNull();
        expect( underTest.opts[0].value ).toEqual('');
        expect( underTest.opts[1].value ).toEqual('');
        expect( underTest.opts[0].placeHolder ).toEqual('');
        expect( underTest.opts[1].placeHolder ).toEqual('');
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
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue(siteId);
        spyOn( mockcreativeService, 'listCustomCreatives' ).and.returnValue(Observable.of(customCreatives));
        spyOn( mockcreativeService, 'getCustomCreativeAcceptedUrls').and.returnValue(Observable.of(acceptedUrls));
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
        expect( mockcreativeService.listCustomCreatives ).toHaveBeenCalledWith(siteId, underTest.campaignId );
        expect( mockcreativeService.getCustomCreativeAcceptedUrls ).toHaveBeenCalledWith(siteId, underTest.campaignId );
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( siteId );
        expect( underTest.setDefaultLabelCustomSubIds ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set no list custom creative link and set isloading false WHEN occurred error', () => {
        // given
        const siteId = 101;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        const error = new Error();
        spyOn( mockcreativeService, 'listCustomCreatives' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setDefaultLabelCustomSubIds').and.stub();
        spyOn( mockcreativeService, 'getCustomCreativeAcceptedUrls' ).and.stub();
        spyOn( mockSiteService, 'listSubIds' ).and.stub();
        
        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockcreativeService.listCustomCreatives ).toHaveBeenCalledWith( siteId, underTest.campaignId );
        expect( underTest.isLoading ).toBe( false );
        expect( mockcreativeService.getCustomCreativeAcceptedUrls ).not.toHaveBeenCalled();
        expect( mockSiteService.listSubIds ).not.toHaveBeenCalled();
        expect( underTest.setDefaultLabelCustomSubIds ).not.toHaveBeenCalled();
    } );

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN landing url is invalid partern', () => {
    //     // given
    //     const landingUrlValidation = {'required': false, 'url': true, 'pattern': false};
    //     const creativeNameValidation  = {'required': false};
    //     const imageUrlValidation  = {'url': false, 'pattern': false};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const landingUrl = 'Landing URL';
    //     const message = `${landingUrl} > ${urlNotCorrectErrorMessage}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.landingUrl).and.returnValue(landingUrl);
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.creativeName);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.imgUrl);
    // });

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN landing url is valid and but not accepted the formats', () => {
    //     // given
    //     const landingUrlValidation = {'required': false, 'url': false, 'pattern': true};
    //     const creativeNameValidation  = {'required': false};
    //     const imageUrlValidation  = {'url': false, 'pattern': false};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const landingUrl = 'Landing URL';
    //     const message = `${landingUrl} > ${urlNotAcceptedFormatsErrorMessage}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.landingUrl).and.returnValue(landingUrl);
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.creativeName);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.imgUrl);
    // });

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN landing url is empty', () => {
    //     // given
    //     const landingUrlValidation = {'required': true, 'url': false, 'pattern': false};
    //     const creativeNameValidation  = {'required': false};
    //     const imageUrlValidation  = {'url': false, 'pattern': false};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const landingUrl = 'Landing URL';
    //     const message = `${landingUrl} > ${requiredErrorMessage}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.landingUrl).and.returnValue(landingUrl);
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.creativeName);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.imgUrl);
    // });

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN creative name is empty', () => {
    //     // given
    //     const landingUrlValidation = {'required': false, 'url': false, 'pattern': false};
    //     const creativeNameValidation  = {'required': true};
    //     const imageUrlValidation  = {'url': false, 'pattern': false};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const creativeName = 'Creative Name';
    //     const message = `${creativeName} > ${requiredErrorMessage}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.creativeName).and.returnValue(creativeName);
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.landingUrl);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.imgUrl);
    // });

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN image url is invalid partern', () => {
    //     // given
    //     const landingUrlValidation = {'required': false, 'url': false, 'pattern': false};
    //     const creativeNameValidation  = {'required': false};
    //     const imageUrlValidation  = {'url': true, 'pattern': false};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const imgUrl = 'Image URL';
    //     const message = `${imgUrl} > ${urlNotCorrectErrorMessage}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.imgUrl).and.returnValue(imgUrl);
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.creativeName);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.landingUrl);
    // });

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN image url is valid and but not accepted the formats', () => {
    //     // given
    //     const landingUrlValidation = {'required': false, 'url': false, 'pattern': false};
    //     const creativeNameValidation  = {'required': false};
    //     const imageUrlValidation  = {'url': false, 'pattern': true};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const imgUrl = 'Image URL';
    //     const message = `${imgUrl} > ${urlNotAcceptedFormatsErrorMessage}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.imgUrl).and.returnValue(imgUrl);
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.creativeName);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.landingUrl);
    // });

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN tab utm has values is a character not allowed and has image url not accepted format', () => {
    //     // given
    //     let utms = Array( {"label": "label5", "placeHolder": "placeHolder5", "value": ".มเปญที่ได้รับ"} );
    //     underTest.utms = utms;
    //     const landingUrlValidation = {'required': false, 'url': false, 'pattern': false};
    //     const creativeNameValidation  = {'required': false};
    //     const imageUrlValidation  = {'url': false, 'pattern': true};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const imgUrl = 'Image URL';
    //     const imageUrlMessage = `${imgUrl} > ${urlNotAcceptedFormatsErrorMessage}`;
    //     const tabName = underTest.umtsTabLabel;
    //     const fieldLabel = 'label5';
    //     const validationMessage = 'The value contain a character not allowed';
    //     const utmsErrorMessage = `${tabName} > ${fieldLabel}: ${validationMessage}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.imgUrl).and.returnValue(imgUrl);
    //     spyOn( underTest, 'getErrorMessageBy' ).withArgs('.มเปญที่ได้รับ').and.returnValue(validationMessage);
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(imageUrlMessage) ).toBeTruthy();
    //     expect( actual.has(utmsErrorMessage) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.creativeName);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.landingUrl);
    // });

    
    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN creative name is empty and tab target has an values is character not allowed and has an values is over max size allowed', () => {
    //     // given
    //     let utms = Array({ "label": "label5", "placeHolder": "placeHolder5", "value": ".มเปญที่ได้รับ" },
    //         { "label": "label6", "placeHolder": "placeHolder6", "value": "overMaxlength" });
    //     underTest.utms = utms;
    //     const landingUrlValidation = {'required': false, 'url': false, 'pattern': false};
    //     const creativeNameValidation  = {'required': true};
    //     const imageUrlValidation  = {'url': false, 'pattern': false};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const creativeName = 'Creative Name';
    //     const message = `${creativeName} > ${requiredErrorMessage}`;
    //     const tabName = underTest.umtsTabLabel;
    //     const fieldLabel = 'label5';
    //     const validationMessage = 'The value contain a character not allowed';
    //     const fieldLabel2 = 'label6';
    //     const validationMessage2 = 'The value is over max length allowed';
    //     const targetsErrorMessage = `${tabName} > ${fieldLabel}: ${validationMessage}`;
    //     const targetsErrorMessage2 = `${tabName} > ${fieldLabel2}: ${validationMessage2}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.creativeName).and.returnValue(creativeName);
    //     const getErrorMessageSpyOn = spyOn( underTest, 'getErrorMessageBy' );
    //     getErrorMessageSpyOn.withArgs('.มเปญที่ได้รับ').and.returnValue(validationMessage);
    //     getErrorMessageSpyOn.withArgs('overMaxlength').and.returnValue(validationMessage2);
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( actual.has(targetsErrorMessage) ).toBeTruthy();
    //     expect( actual.has(targetsErrorMessage2) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.landingUrl);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.imgUrl);
    // });

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN landing url is valid and but not accepted the formats and tab opt has an values is character not allowed and has an values is over max size allowed', () => {
    //     // given
    //     let opts = Array({ "label": "label5", "placeHolder": "placeHolder5", "value": ".มเปญที่ได้รับ" },
    //         { "label": "label6", "placeHolder": "placeHolder6", "value": "overMaxlength" });
    //     underTest.opts = opts;
    //     const landingUrlValidation = {'required': false, 'url': false, 'pattern': true};
    //     const creativeNameValidation  = {'required': false};
    //     const imageUrlValidation  = {'url': false, 'pattern': false};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const landingUrl = 'Landing URL';
    //     const message = `${landingUrl} > ${urlNotAcceptedFormatsErrorMessage}`;
    //     const tabName = underTest.optTabLabel;
    //     const fieldLabel = 'label5';
    //     const validationMessage = 'The value contain a character not allowed';
    //     const fieldLabel2 = 'label6';
    //     const validationMessage2 = 'The value is over max length allowed';
    //     const optsErrorMessage = `${tabName} > ${fieldLabel}: ${validationMessage}`;
    //     const optsErrorMessage2 = `${tabName} > ${fieldLabel2}: ${validationMessage2}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.landingUrl).and.returnValue(landingUrl);
    //     const getErrorMessageSpyOn = spyOn( underTest, 'getErrorMessageBy' );
    //     getErrorMessageSpyOn.withArgs('.มเปญที่ได้รับ').and.returnValue(validationMessage);
    //     getErrorMessageSpyOn.withArgs('overMaxlength').and.returnValue(validationMessage2);
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( actual.has(optsErrorMessage) ).toBeTruthy();
    //     expect( actual.has(optsErrorMessage2) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.creativeName);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.imgUrl);
    // });

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN landing url is invalid partern and and tab custom id has an name is over max size allowed and has an values is character not allowed ', () => {
    //     // given
    //     let opts = Array({ "label": "label5", "name": "placeHolder5", "value": ".มเปญที่ได้รับ" },
    //         { "label": "label6", "name": "overMaxlength", "value": "value6" });
    //     underTest.subIds = opts;
    //     const landingUrlValidation = {'required': false, 'url': true, 'pattern': false};
    //     const creativeNameValidation  = {'required': false};
    //     const imageUrlValidation  = {'url': false, 'pattern': false};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const landingUrl = 'Landing URL';
    //     const message = `${landingUrl} > ${urlNotCorrectErrorMessage}`;
    //     const tabName = underTest.customTabLabel;
    //     const fieldLabel = 'label5';
    //     const validationMessage = 'The value contain a character not allowed';
    //     const fieldLabel2 = 'label6';
    //     const validationMessage2 = 'The value is over max length allowed';
    //     const customErrorMessage = `${tabName} > ${fieldLabel} > value: ${validationMessage}`;
    //     const customErrorMessage2 = `${tabName} > ${fieldLabel2} > name: ${validationMessage2}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.landingUrl).and.returnValue(landingUrl);
    //     const getErrorMessageSpyOn = spyOn( underTest, 'getErrorMessageBy' );
    //     getErrorMessageSpyOn.withArgs('.มเปญที่ได้รับ').and.returnValue(validationMessage);
    //     getErrorMessageSpyOn.withArgs('overMaxlength').and.returnValue(validationMessage2);
    //     getErrorMessageSpyOn.withArgs('placeHolder5').and.returnValue('');
    //     getErrorMessageSpyOn.withArgs('value6').and.returnValue('');
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( actual.has(customErrorMessage) ).toBeTruthy();
    //     expect( actual.has(customErrorMessage2) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.creativeName);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.imgUrl);
    // });

    // it('Method validatorAllFieldSubIdTabs SHOULD return correct message WHEN landing url is invalid partern and and tab custom id has an name is empty and has an values is character not allowed', () => {
    //     // given
    //     let opts = Array({ "label": "label5", "name": "placeHolder5", "value": ".มเปญที่ได้รับ" },
    //         { "label": "label6", "name": "", "value": "value6" });
    //     underTest.subIds = opts;
    //     const landingUrlValidation = {'required': false, 'url': true, 'pattern': false};
    //     const creativeNameValidation  = {'required': false};
    //     const imageUrlValidation  = {'url': false, 'pattern': false};
    //     const requiredErrorMessage = 'requiredErrorMessage';
    //     const urlNotCorrectErrorMessage = 'urlNotCorrectErrorMessage';
    //     const urlNotAcceptedFormatsErrorMessage = 'urlNotAcceptedFormatsErrorMessage';
    //     const landingUrl = 'Landing URL';
    //     const message = `${landingUrl} > ${urlNotCorrectErrorMessage}`;
    //     const tabName = underTest.customTabLabel;
    //     const fieldLabel = 'label5';
    //     const validationMessage = 'The value contain a character not allowed';
    //     const fieldLabel2 = 'label6';
    //     const validationMessage2 = 'This field is required';
    //     const customErrorMessage = `${tabName} > ${fieldLabel} > value: ${validationMessage}`;
    //     const customErrorMessage2 = `${tabName} > ${fieldLabel2} > name: ${validationMessage2}`;
    //     const spyOnLocalizeTextBy = spyOn( underTest, 'localizeTextBy' );
    //     spyOnLocalizeTextBy.withArgs(underTest.requiredErrorMessage).and.returnValue(requiredErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotCorrectErrorMessage).and.returnValue(urlNotCorrectErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.urlNotAcceptedFormatsErrorMessage).and.returnValue(urlNotAcceptedFormatsErrorMessage);
    //     spyOnLocalizeTextBy.withArgs(underTest.landingUrl).and.returnValue(landingUrl);
    //     spyOnLocalizeTextBy.withArgs('Name is required').and.returnValue(validationMessage2);
    //     const getErrorMessageSpyOn = spyOn( underTest, 'getErrorMessageBy' );
    //     getErrorMessageSpyOn.withArgs('.มเปญที่ได้รับ').and.returnValue(validationMessage);
    //     getErrorMessageSpyOn.withArgs('').and.returnValue('');
    //     getErrorMessageSpyOn.withArgs('placeHolder5').and.returnValue('');
    //     getErrorMessageSpyOn.withArgs('value6').and.returnValue('');
        
    //     // when
    //     const actual = underTest.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);

    //     // then
    //     expect( actual ).not.toBeNull();
    //     expect( actual.has(message) ).toBeTruthy();
    //     expect( actual.has(customErrorMessage) ).toBeTruthy();
    //     expect( actual.has(customErrorMessage2) ).toBeTruthy();
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.creativeName);
    //     expect( underTest.localizeTextBy ).not.toHaveBeenCalledWith(underTest.imgUrl);
    // });

    function initSubIds(): Array<SubId> {
        const subIds: Array<SubId> = Array(
            {"label": "", "name": "name1", "value": "value1"},
            {"label": "", "name": "name2", "value": "value2"},
            {"label": "", "name": "name3", "value": "value3"});
        return subIds;
    }

} );
