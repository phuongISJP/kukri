import { TestBed, inject } from '@angular/core/testing';
import { GoogleChartsService, MomentService, LocalizationService } from '../../../../app';
import { PercentPipe } from '@angular/common';

export class MockLocalizationService {
    localizeMultiple( messages: string[] ): void {}
    localize( message: string ): string {
        return message;
    }
}

describe('GoogleChartsService Test', () => {
  let underTest: GoogleChartsService;
  let percentPipe: PercentPipe;
  let momentService: MomentService;
  let localizationService: LocalizationService;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ GoogleChartsService, PercentPipe, MomentService,
             { provide: LocalizationService, useValue: localizationService }
         ]
     });
  });

  beforeEach(inject([GoogleChartsService, PercentPipe, MomentService], (
          googleChartsService: GoogleChartsService,
          percentPipeInjection: PercentPipe,
          momentServiceInjection: MomentService) => {
      underTest = googleChartsService;
      percentPipe = percentPipeInjection;
      momentService = momentServiceInjection;
  }));

  it('Method setChartArea SHOULD set chart area to smart phone size WHEN width is smart phone', () => {
      // given
      let options = {
              chartArea: {
                  left: 0,
                  right: 0}};
      let defualtLeftSize = 11;
      let smartPhoneLeftSize = 22;
      let defualtRightSize = 33;
      let smartPhoneRightSize = 44;
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( true );

      // when
      underTest.setChartArea(options, defualtLeftSize, smartPhoneLeftSize, defualtRightSize, smartPhoneRightSize);

      // then
      expect( options.chartArea.left ).toBe( smartPhoneLeftSize );
      expect( options.chartArea.right ).toBe( smartPhoneRightSize );
  });

  it('Method setChartArea SHOULD set chart area to default size WHEN width is not smart phone', () => {
      // given
      let options = {
              chartArea: {
                  left: 0,
                  right: 0}};
      let defualtLeftSize = 11;
      let smartPhoneLeftSize = 22;
      let defualtRightSize = 33;
      let smartPhoneRightSize = 44;
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( false );

      // when
      underTest.setChartArea(options, defualtLeftSize, smartPhoneLeftSize, defualtRightSize, smartPhoneRightSize);

      // then
      expect( options.chartArea.left ).toBe( defualtLeftSize );
      expect( options.chartArea.right ).toBe( defualtRightSize );
  });
  
  it('Method getSeriesName SHOULD return empty WHEN width is smart phone', () => {
      // given
      let seriesName = 'seriesName';
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( true );

      // when
      let actual = underTest.getSeriesName(seriesName);

      // then
      expect( actual ).toBe( '' );
  });

  it('Method getSeriesName SHOULD return empty WHEN width is not smart phone', () => {
      // given
      let seriesName = 'seriesName';
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( false );

      // when
      let actual = underTest.getSeriesName(seriesName);

      // then
      expect( actual ).toBe( seriesName );
  });
});
