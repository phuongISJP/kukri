import { TestBed, inject } from '@angular/core/testing';
import { GoogleChartsService, MomentService, LocalizationService } from '../../../../app';
import { PercentPipe } from '@angular/common';

describe('GoogleChartsService Test', () => {
  const googleChartsBarChartAreaLeft = 150;
  const googleChartsBarChartAreaLeftForSmartPhone = 150;
  const googleChartsBarChartAreaRight = 100;
  const googleChartsBarChartAreaRightForSmartPhone = 50;
  const googleChartsChartAreaMinimumSideSize = 20;
  const googleChartsChartAreaPercentageColumnSideSize = 35;
  const googleChartsLineChartAreaLeft = 100;
  const googleChartsLineChartAreaRight = 200;
  const googleChartsLineChartAreaRightForSmartPhone = 110;
  const googleChartsLineChartLegendTextFontSize = 13;
  const googleChartsLineChartLegendTextFontSizeForSmartPhone = 8;
  const googleChartsPieChartAreaBottomForPC = 20;
  const googleChartsPieChartAreaBottomForSmartPhone = 10;
  const googleChartsPieChartAreaRightForPC = 50;
  const googleChartsPieChartAreaRightForSmartPhone = 15;
  const googleChartsPieChartAreaWidth = '100%';
  const googleChartsPieChartAreaWidthForSmartPhone = '60%';
  const googleChartsPieChartAreaHeight = '100%';
  const googleChartsPieChartAreaHeightForSmartPhone = '60%';
  const googleChartsPieChartWidthForPC = 400;
  const googleChartsPieChartWidthForSmartPhone = 300;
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

  it('Method setComboChartArea SHOULD set smart phone sizes to option chart area WHEN window width is smart phone', () => {
      // given
      let options = {
              vAxes: [{
                  viewWindow: {
                      max: 999
                  }},
              {
                  viewWindow: {
                      max: 888
                  }},
              ],
              chartArea: {
                  left: 0,
                  right: 0
              }
      };
      const defaultLeftSize = 11;
      const defaultRightSize = 22;
      const isColumnPercentageType = false;
      const isComparisonColumnPercentageType = false;
      const smartPhoneSize = 99;
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( true );
      spyOn( underTest, 'calculateChartAreaSideSize' ).and.returnValue( smartPhoneSize );

      // when
      underTest.setComboChartArea( options, defaultLeftSize, isColumnPercentageType, defaultRightSize, isComparisonColumnPercentageType );

      // then
      expect( options.chartArea.left ).toBe( smartPhoneSize );
      expect( options.chartArea.right ).toBe( smartPhoneSize );
      expect( underTest.calculateChartAreaSideSize ).toHaveBeenCalledWith( 999, isColumnPercentageType );
      expect( underTest.calculateChartAreaSideSize ).toHaveBeenCalledWith( 888, isComparisonColumnPercentageType );
  });

  it('Method setComboChartArea SHOULD set default sizes to option chart area WHEN window width is not smart phone', () => {
      // given
      let options = {
              vAxes: [{
                  viewWindow: {
                      max: 999
                  }},
              {
                  viewWindow: {
                      max: 888
                  }},
              ],
              chartArea: {
                  left: 0,
                  right: 0
              }
      };
      const defaultLeftSize = 11;
      const defaultRightSize = 22;
      const isColumnPercentageType = false;
      const isComparisonColumnPercentageType = false;
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( false );

      // when
      underTest.setComboChartArea( options, defaultLeftSize, isColumnPercentageType, defaultRightSize, isComparisonColumnPercentageType );

      // then
      expect( options.chartArea.left ).toBe( defaultLeftSize );
      expect( options.chartArea.right ).toBe( defaultRightSize );
  });
  
  it('Method calculateChartAreaSideSize SHOULD return size for percentage WHEN column is percentage type', () => {
      // given
      const maxValue = 111;
      const isColumnPercentageType = true;

      // when
      let actual = underTest.calculateChartAreaSideSize( maxValue, isColumnPercentageType );

      // then
      expect( actual ).toBe( googleChartsChartAreaPercentageColumnSideSize );
  });
  
  it('Method calculateChartAreaSideSize SHOULD return size calculated from max value WHEN max value is less than one', () => {
      // given
      const maxValue = 0.123456789;
      const isColumnPercentageType = false;

      // when
      let actual = underTest.calculateChartAreaSideSize( maxValue, isColumnPercentageType );

      // then
      expect( actual ).toBe( 100 );
  });
  
  it('Method calculateChartAreaSideSize SHOULD return size calculated from max value WHEN max value is greater than one', () => {
      // given
      const maxValue = 1234567890.12;
      const isColumnPercentageType = false;

      // when
      let actual = underTest.calculateChartAreaSideSize( maxValue, isColumnPercentageType );

      // then
      expect( actual ).toBe( 120 );
  });

  it('Method calculateChartAreaSideSize SHOULD return size calculated from max value WHEN max value digits is less than 2', () => {
      // given
      const maxValue = 9.1;
      const isColumnPercentageType = false;

      // when
      let actual = underTest.calculateChartAreaSideSize( maxValue, isColumnPercentageType );

      // then
      expect( actual ).toBe( googleChartsChartAreaMinimumSideSize );
  });

  it('Method setPieChartOptions SHOULD set smart phone setting to options WHEN window width is smart phone', () => {
      // given
      let options = {
              chartArea: {
                  bottom: googleChartsPieChartAreaBottomForPC,
                  right: googleChartsPieChartAreaRightForPC,
                  width: '10%',
                  height: '10%'
              },
              legend: {
                  textStyle: {
                      fontSize: googleChartsPieChartLegendTextFontSize
                  }
              },
              width: 0
      };
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( true );

      // when
      underTest.setPieChartOptions( options );

      // then
      expect( options.chartArea.bottom ).toBe( googleChartsPieChartAreaBottomForSmartPhone );
      expect( options.chartArea.right ).toBe( googleChartsPieChartAreaRightForSmartPhone );
      expect( options.chartArea.width ).toBe( googleChartsPieChartAreaWidthForSmartPhone );
      expect( options.chartArea.height ).toBe( googleChartsPieChartAreaHeightForSmartPhone );
      expect( options.legend.textStyle.fontSize ).toBe( googleChartsPieChartLegendTextFontSizeForSmartPhone );
      expect( options.width ).toBe( googleChartsPieChartWidthForSmartPhone );
  });

  it('Method setPieChartOptions SHOULD set default setting to options WHEN window width is not smart phone', () => {
      // given
      const width = '99%';
      const height = '88%';
      let options = {
              chartArea: {
                  bottom: googleChartsPieChartAreaBottomForSmartPhone,
                  right: googleChartsPieChartAreaRightForSmartPhone,
                  width: width,
                  height: height
              },
              legend: {
                  textStyle: {
                      fontSize: googleChartsPieChartLegendTextFontSizeForSmartPhone
                  }
              },
              width: 0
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
      expect( options.width ).toBe( googleChartsPieChartWidthForPC );
  });
  
  it('Method setLineChartOptions SHOULD set smart phone setting to options WHEN window width is smart phone', () => {
      // given
      let options = {
              vAxes: [{
                  viewWindow: {
                      max: 999
                  }
              }],
              chartArea: {
                  left: 11,
                  right: 22
              },
              legend: {
                  textStyle: {
                      fontSize: 33
                  }
              }
      };
      const isColumnPercentageType = false;
      const chartAreaLeftSize = 35;
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( true );
      spyOn( underTest, 'calculateChartAreaSideSize' ).and.returnValue( chartAreaLeftSize );

      // when
      underTest.setLineChartOptions( options, isColumnPercentageType );

      // then
      expect( options.chartArea.left ).toBe( chartAreaLeftSize );
      expect( options.chartArea.right ).toBe( googleChartsLineChartAreaRightForSmartPhone );
      expect( options.legend.textStyle.fontSize ).toBe( googleChartsLineChartLegendTextFontSizeForSmartPhone );
      expect( underTest.calculateChartAreaSideSize ).toHaveBeenCalledWith( 999, isColumnPercentageType );
  });

  it('Method setLineChartOptions SHOULD set default setting to options WHEN window width is not smart phone', () => {
      // given
      let options = {
              vAxes: [{
                  viewWindow: {
                      max: 999
                  }
              }],
              chartArea: {
                  left: 11,
                  right: 22
              },
              legend: {
                  textStyle: {
                      fontSize: 33
                  }
              }
      };
      const isColumnPercentageType = false;
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( false );

      // when
      underTest.setLineChartOptions( options, isColumnPercentageType );

      // then
      expect( options.chartArea.left ).toBe( googleChartsLineChartAreaLeft );
      expect( options.chartArea.right ).toBe( googleChartsLineChartAreaRight );
      expect( options.legend.textStyle.fontSize ).toBe( googleChartsLineChartLegendTextFontSize );
  });

  it('Method setBarChartOptions SHOULD set bar chart side size for smart phone to options WHEN window width is smart phone', () => {
      // given
      let options = {
              chartArea: {
                  left: 0,
                  right: 0
              }
      };
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( true );

      // when
      underTest.setBarChartOptions( options );

      // then
      expect( options.chartArea.left ).toBe( googleChartsBarChartAreaLeftForSmartPhone );
      expect( options.chartArea.right ).toBe( googleChartsBarChartAreaRightForSmartPhone );
  });

  it('Method setBarChartOptions SHOULD set bar chart default side size to options WHEN window width is not smart phone', () => {
      // given
      let options = {
              chartArea: {
                  left: 0,
                  right: 0
              }
      };
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( false );

      // when
      underTest.setBarChartOptions( options );

      // then
      expect( options.chartArea.left ).toBe( googleChartsBarChartAreaLeft );
      expect( options.chartArea.right ).toBe( googleChartsBarChartAreaRight );
  });

  it('Method getSeriesName SHOULD return empty WHEN window width is smart phone', () => {
      // given
      const seriesName = 'seriesName';
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( true );

      // when
      let actual = underTest.getSeriesName( seriesName );

      // then
      expect( actual ).toBe( '' );
  });

  it('Method getSeriesName SHOULD return series name WHEN window width is not smart phone', () => {
      // given
      const seriesName = 'seriesName';
      spyOn( underTest, 'isSmartPhoneWidth' ).and.returnValue( false );

      // when
      let actual = underTest.getSeriesName( seriesName );

      // then
      expect( actual ).toBe( seriesName );
  });

  it('Method getColumnMaxValuesByColumnIndex SHOULD return column max values WHEN given column values and column indexes', () => {
      // given
      const columnValues = [ [ 'Mon Aug 27 2018', 19, 28, 17, 26, 15, 24 ],
                       [ 'Tue Aug 28 2018', 9, 8, 7, 6, 5, 4 ],
                       [ 'Wed Aug 29 2018', 34, 42, 31, 46, 35, 43 ] ];
      const columnIndexes = [ 1, 2, 3, 4, 5, 6 ];

      // when
      let actual = underTest.getColumnMaxValuesByColumnIndex( columnValues, columnIndexes );

      // then
      expect( actual.length ).toBe( 3 );
      expect( actual[0] ).toBe( 28 );
      expect( actual[1] ).toBe( 9 );
      expect( actual[2] ).toBe( 46 );
  });
});
