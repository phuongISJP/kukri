import { EmptyValToDashPipe } from '../../../app';

describe('EmptyValToDashPipe', () => {
  const underTest: EmptyValToDashPipe = new EmptyValToDashPipe();

  it( 'Method transform SHOULD set return correct data WHEN called', () => {
    // given
    const reward = 1024.01;

    // when

    const actual = underTest.transform(reward);

    // then
    expect( actual ).toEqual( reward );
  });

  it( 'Method transform SHOULD set return dash string WHEN data is empty', () => {
    // given
    const reward = '';
    const expected = '-';

    // when

    const actual = underTest.transform(reward);

    // then
    expect( actual ).toEqual( expected );
  });
});
