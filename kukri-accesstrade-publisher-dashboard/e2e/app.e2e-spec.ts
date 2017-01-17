import { KukriAccesstradePublisherDashboardPage } from './app.po';

describe( 'kukri-accesstrade-publisher-dashboard App', function() {
    let page: KukriAccesstradePublisherDashboardPage;

    beforeEach(() => {
        page = new KukriAccesstradePublisherDashboardPage();
    });

    it( 'should display message saying app works', () => {
        page.navigateTo();
        expect( page.getParagraphText() ).toEqual( 'app works!' );
    });
});
