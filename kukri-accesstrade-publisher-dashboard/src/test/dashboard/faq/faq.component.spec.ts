import { inject, TestBed } from '@angular/core/testing';
import {
    CountryService,
    FaqComponent,
    FaqDetails,
    LocalizationService,
    PagesService
} from '../../../app';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, Observable } from 'rxjs';

class MockTranslateService {
    onLangChange: Observable<any> = null;
}

class MockCountryService {
    getFaqDetails():
        Observable<FaqDetails> {
        return null
    };
}

class MockLocalizationService {
    localize( message: string ): string {
        return null
    }
}

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

describe( 'FaqComponent Test', () => {
    let underTest: FaqComponent;
    const mockCountryService = new MockCountryService();
    const mockTranslateService = new MockTranslateService();
    const mockLocalizationService = new MockLocalizationService();
    const mockPagesService = new MockPagesService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: PagesService, useValue: mockPagesService }
            ]
        } );
    } );

    beforeEach( inject( [TranslateService, CountryService, LocalizationService, PagesService],
        ( translateService: TranslateService,
          countryService: CountryService,
          localizationService: LocalizationService,
          pagesService: PagesService
        ) => {
            underTest = new FaqComponent( translateService, countryService, localizationService, pagesService );
            mockPagesService.pageTitle.next( 'FAQ' );
        } ) );

    it( 'Method ngOnInit SHOULD set correct data of FAQ details WHEN API call is successful', () => {
        // given
        const faqDetails = new FaqDetails();
        faqDetails.countryCode = "TH";
        faqDetails.supportTeamEmailAddress = "obs-dev@interspace.ne.jp";
        faqDetails.minimumAmount = "60";

        spyOn( mockCountryService, 'getFaqDetails' ).and.returnValue( Observable.of( faqDetails ) );
        spyOn( underTest, 'setFAQTemplateKeys' ).and.stub();
        spyOn( underTest, 'updateFAQTemplateKeysOnLanguageChange' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.setFAQTemplateKeys ).toHaveBeenCalled();
        expect( underTest.updateFAQTemplateKeysOnLanguageChange ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.faqDetails.countryCode ).toBe( faqDetails.countryCode );
        expect( underTest.faqDetails.supportTeamEmailAddress ).toBe( faqDetails.supportTeamEmailAddress );
        expect( underTest.faqDetails.minimumAmount ).toBe( faqDetails.minimumAmount );
    } );

    it( 'Method ngOnInit SHOULD set isFailed to true WHEN API call is failed', () => {
        // given
        const error = new Error();
        spyOn( mockCountryService, 'getFaqDetails' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setFAQTemplateKeys' ).and.stub();
        spyOn( underTest, 'updateFAQTemplateKeysOnLanguageChange' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.setFAQTemplateKeys ).not.toHaveBeenCalled();
        expect( underTest.updateFAQTemplateKeysOnLanguageChange ).not.toHaveBeenCalled();
    } );

    it( 'Method updateFAQTemplateKeysOnLanguageChange SHOULD call setFAQTemplateKeys WHEN called', () => {
        // given
        mockTranslateService.onLangChange = Observable.of( { lang: 'en' } );
        spyOn( underTest, 'setFAQTemplateKeys' ).and.stub();

        // when
        underTest.updateFAQTemplateKeysOnLanguageChange();

        // then
        expect( underTest.setFAQTemplateKeys ).toHaveBeenCalled();
    } );

    it( 'Method setFAQTemplateKeys SHOULD set question and answer key to FAQ WHEN called', () => {
        // given
        const environmentCountryCode = 'ID';
        spyOn( underTest, 'getEnvironmentCountryCode' ).and.returnValue( environmentCountryCode );
        underTest.faqDetails.countryCode = "SG";
        underTest.faqDetails.supportTeamEmailAddress = "obs-dev@interspace.ne.jp";
        underTest.faqDetails.minimumAmount = "50";

        // when
        underTest.setFAQTemplateKeys();

        // then
        expect( underTest.FAQ[0].question ).toBe( "faqQuestion0ID_newbie" );
        expect( underTest.FAQ[1].question ).toBe( "faqQuestion1ID" );
        expect( underTest.FAQ[2].question ).toBe( "faqQuestion2ID" );
        expect( underTest.FAQ[3].question ).toBe( "faqQuestion3ID" );
        expect( underTest.FAQ[4].question ).toBe( "faqQuestion4ID" );
        expect( underTest.FAQ[5].question ).toBe( "faqQuestion5ID" );
        expect( underTest.FAQ[6].question ).toBe( "faqQuestion6ID" );
        expect( underTest.FAQ[7].question ).toBe( "faqQuestion7ID" );
        expect( underTest.FAQ[8].question ).toBe( "faqQuestion8ID" );
        expect( underTest.FAQ[0].answer ).toBe( "faqAnswer0ID_newbie" );
        expect( underTest.FAQ[1].answer ).toBe( "faqAnswer1ID" );
        expect( underTest.FAQ[2].answer ).toBe( "faqAnswer2ID" );
        expect( underTest.FAQ[3].answer ).toBe( "faqAnswer3ID" );
        expect( underTest.FAQ[4].answer ).toBe( "faqAnswer4ID" );
        expect( underTest.FAQ[5].answer ).toBe( "faqAnswer5ID" );
        expect( underTest.FAQ[6].answer ).toBe( "faqAnswer6ID" );
        expect( underTest.FAQ[7].answer ).toBe( "faqAnswer7ID_SG" );
        expect( underTest.FAQ[8].answer ).toBe( "faqAnswer8ID_SG" );
        expect( underTest.FAQ[7].parameter ).toBe( underTest.faqDetails.minimumAmount );
        expect( underTest.FAQ[8].parameter ).toBe( underTest.faqDetails.supportTeamEmailAddress );
    } );
} );
