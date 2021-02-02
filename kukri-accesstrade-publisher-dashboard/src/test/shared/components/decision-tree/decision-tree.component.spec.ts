import { DecisionTreeService } from '../../../../app/shared/services/common/decision-tree.service';
import { DecisionTreeComponent } from '../../../../app/shared/components/decision-tree/decision-tree.component';
import { async, inject, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Observable } from "rxjs/Observable";
import { resolve } from 'url';

class MockDecisionTreeService {

    getChartWrapper() {
        return new Promise((resolve) => {
            resolve(class {});
        });
    }
}


describe( "DecisionTreeComponent Test", () => {

    let underTest: DecisionTreeComponent;
    const mockDecisionTreeService = new MockDecisionTreeService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: DecisionTreeService, useValue: mockDecisionTreeService }
            ]
        } );
    } );

    beforeEach( inject( [ DecisionTreeService ],
        ( DecisionTreeService: DecisionTreeService ) => {
            underTest = new DecisionTreeComponent( DecisionTreeService );
        } ) );

    it( "Method ngOnInit SHOULD call correct method WHEN called", fakeAsync(() => {
        // given
        underTest.chartType = 'wordtree';
        underTest.options = {};
        underTest.data = {'wordtree': []};
        spyOn( underTest, 'drawChart').withArgs( underTest.data ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        tick();
        expect( underTest.drawChart ).toHaveBeenCalled();
    } ) );

    it( "Method drawChart SHOULD draw chart without options WHEN data haven't options", fakeAsync(() => {
        // given
        underTest.data = [];
        underTest.id = '1';
        class WrapperTest {
            constructor() {
            }
            draw() {
            }
            setDataTable() {
            }
        };
        spyOn( underTest, 'getGoogleDataTable' ).withArgs( [], false ).and.returnValue( {} );
        underTest.wrapper = new WrapperTest();

        // when
        underTest.drawChart( underTest.data );

        // then
        tick();
        expect( underTest.isLoading ).toBeFalsy();
    } ) );

    it( "Method drawChart SHOULD draw chart with options method WHEN data have options", fakeAsync(() => {
        // given
        underTest.config = {};
        underTest.config.firstRowAsData = [];
        underTest.data = [];
        underTest.id = '1';
        class WrapperTest {
            constructor() {
            }
            draw() {
            }
            setDataTable() {
            }
        };
        spyOn( underTest, 'getGoogleDataTable' ).withArgs( [], true ).and.returnValue( {} );
        underTest.wrapper = new WrapperTest();

        // when
        underTest.drawChart( underTest.data );

        // then
        tick();
        expect( underTest.isLoading ).toBeFalsy();
    } ) );
    
} );