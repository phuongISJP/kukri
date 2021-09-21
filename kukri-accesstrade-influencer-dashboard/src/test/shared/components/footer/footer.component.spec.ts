import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FooterComponent } from '../../../../app';

describe('FooterComponent', () => {
    let underTest: FooterComponent;

    beforeEach(() => {

        TestBed.configureTestingModule({
            declarations: [FooterComponent]
        });

        // get test component from the fixture
        underTest = new FooterComponent();
    });

    it('Method ngOnInit SHOULD set isActiveHome to true WHEN selectedPage is home', () => {
        // given
        underTest.selectedPage = 'home';

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isActiveHome).toEqual(true);
    });

    it('Method ngOnInit SHOULD set isActiveReport to true WHEN selectedPage is report', () => {
        // given
        underTest.selectedPage = 'report';

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isActiveReport).toEqual(true);
    });

    it('Method ngOnInit SHOULD set isActiveAccount to true WHEN selectedPage is bank', () => {
        // given
        underTest.selectedPage = 'bank';

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isActiveAccount).toEqual(true);
    });

});
