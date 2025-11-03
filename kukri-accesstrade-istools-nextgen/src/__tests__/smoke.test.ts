/**
 * Smoke Test
 * Verifies Jest and MSW setup is working correctly
 */

describe('Test Infrastructure Smoke Test', () => {
  it('SHOULD pass a basic test WHEN running Jest  ', () => {
    // given
    const value = true;

    // when/then
    expect(value).toBe(true);
  });

  it('SHOULD have access to jest matchers WHEN running tests  ', () => {
    // given
    const array = [1, 2, 3];
    const obj = { name: 'test' };

    // when/then
    expect(array).toContain(2);
    expect(obj).toHaveProperty('name');
  });

  it('SHOULD have localStorage available WHEN running tests  ', () => {
    // given/when
    localStorage.setItem('test', 'value');

    // then
    expect(localStorage.getItem('test')).toBe('value');
  });

  it('SHOULD clean up localStorage WHEN test completes  ', () => {
    // given


    // when/then
    expect(localStorage.getItem('test')).toBeNull();
  });

  it('SHOULD have fetch available WHEN running tests  ', async () => {
    // given/when
    const response = await fetch('/test');

    // then
    expect(typeof fetch).toBe('function');
    expect(response.ok).toBe(true);
  });
});
