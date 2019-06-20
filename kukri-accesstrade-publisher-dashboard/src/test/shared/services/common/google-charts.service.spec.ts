import { TestBed, inject } from '@angular/core/testing';
import { GoogleChartsService, MomentService, LocalizationService } from '../../../../app';
import { PercentPipe } from '@angular/common';

describe('GoogleChartsService Test', () => {
  const googleChartsPieChartAreaBottomForPC = 20;
  const googleChartsPieChartAreaRightForPC = 50;
  const googleChartsPieChartAreaWidth = '100%';
  const googleChartsPieChartAreaWidthForSmartPhone = '60%';
  const googleChartsPieChartAreaHeight = '100%';
  const googleChartsPieChartAreaHeightForSmartPhone = '60%';
  const googleChartsPieChartLegendTextFontSize = 11;
  const googleChartsPieChartLegendTextFontSizeForSmartPhone = 9;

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

  beforeEach(inject([ GoogleChartsService, PercentPipe, MomentService ], (
          googleChartsService: GoogleChartsService,
          percentPipeInjection: PercentPipe,
          momentServiceInjection: MomentService) => {
      underTest = googleChartsService;
      percentPipe = percentPipeInjection;
      momentService = momentServiceInjection;
  }));

  it('Method setChartArea SHOULD set smart phone sizes to option chart area WHEN window width is smart phone', () => {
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
      underTest.setChartArea( options, defualtLeftSize, smartPhoneLeftSize, defualtRightSize, smartPhoneRightSize );

      // then
      expect( options.chartArea.left ).toBe( smartPhoneLeftSize );
      expect( options.chartArea.right ).toBe( smartPhoneRightSize );
  });

  it('Method setChartArea SHOULD set default sizes to option chart area WHEN window width is not smart phone', () => {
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
      underTest.setChartArea( options, defualtLeftSize, smartPhoneLeftSize, defualtRightSize, smartPhoneRightSize );

      // then
      expect( options.chartArea.left ).toBe( defualtLeftSize );
      expect( options.chartArea.right ).toBe( defualtRightSize );
  });

  it('Method setPieChartOptions SHOULD set smart phone setting to options WHEN window width is smart phone', () => {
      // given
      let options = {
              chartArea: {
                  bottom: googleChartsPieChartAreaBottomForPC,
                  right: googleChartsPieChartAreaRightForPC,
                  width: '10%',
                  height: '10%'},
              legend: {
                  textStyle: {
                      fontSize: googleChartsPieChartLegendTextFontSize
                  }
              }
      };
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( true );

      // when
      underTest.setPieChartOptions( options );

      // then
      expect( options.chartArea.bottom ).toBeUndefined();
      expect( options.chartArea.right ).toBeUndefined();
      expect( options.chartArea.width ).toBe( googleChartsPieChartAreaWidthForSmartPhone );
      expect( options.chartArea.height ).toBe( googleChartsPieChartAreaHeightForSmartPhone );
      expect( options.legend.textStyle.fontSize ).toBe( googleChartsPieChartLegendTextFontSizeForSmartPhone );
  });

  it('Method setPieChartOptions SHOULD set pc setting to options WHEN window width is not smart phone', () => {
      // given
      let width = '99%';
      let heigth = '88%';
      let options = {
              chartArea: {
                  bottom: 0,
                  right: 0,
                  width: width,
                  height: heigth},
              legend: {
                  textStyle: {
                      fontSize: googleChartsPieChartLegendTextFontSizeForSmartPhone
                  }
              }
      };
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( false );

      // when
      underTest.setPieChartOptions( options );

      // then
      expect( options.chartArea.bottom ).toBe( googleChartsPieChartAreaBottomForPC );
      expect( options.chartArea.right ).toBe( googleChartsPieChartAreaRightForPC );
      expect( options.chartArea.width ).toBe( googleChartsPieChartAreaWidth );
      expect( options.chartArea.height ).toBe( googleChartsPieChartAreaHeight );
      expect( options.legend.textStyle.fontSize ).toBe( googleChartsPieChartLegendTextFontSize );
  });

  it('Method getSeriesName SHOULD return empty WHEN window width is smart phone', () => {
      // given
      let seriesName = 'seriesName';
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( true );

      // when
      let actual = underTest.getSeriesName( seriesName );

      // then
      expect( actual ).toBe( '' );
  });

  it('Method getSeriesName SHOULD return series name WHEN window width is not smart phone', () => {
      // given
      let seriesName = 'seriesName';
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( false );

      // when
      let actual = underTest.getSeriesName( seriesName );

      // then
      expect( actual ).toBe( seriesName );
  });
});
