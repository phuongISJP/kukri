import { KukriAccesstradeIstoolsPage } from './app.po';

describe('kukri-accesstrade-istools App', function() {
  let page: KukriAccesstradeIstoolsPage;

  beforeEach(() => {
    page = new KukriAccesstradeIstoolsPage();
  });

  it('should display message saying app works', () => {
    page.navigateTo();
    expect(page.getParagraphText()).toEqual('app works!');
  });
});
