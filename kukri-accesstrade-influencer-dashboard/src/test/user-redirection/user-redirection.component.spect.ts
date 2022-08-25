import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { UserRedirectionComponent } from "../../app/user-redirection/user-redirection.component";

describe( 'UserRedirectionComponent Test', () => {
    let underTest: UserRedirectionComponent;
    let mockActivatedRoute: any;

    beforeEach(() => {

        mockActivatedRoute = {
            snapshot: {
                queryParams: {
                    referral_id: 'bKcxJJ5oDIhgsITU%2BwDW8',
                    country: 'SG'
                }
            }
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
            ]
        } );

        beforeEach(
            inject( [ActivatedRoute], ( activatedRoute: ActivatedRoute ) => {
                underTest = new UserRedirectionComponent( activatedRoute );
                underTest.signInUrl = "https://domain/sign-in";
            } ) );
    } );

    it( 'Method ngOnInit SHOULD set correct signInUrl WHEN queryParams exists', () => {
        // given

        const queryParam: string = "name=value";
        const expected: string = "https://domain/sign-in?name=value";
        spyOn(underTest, 'generateQueryParams').and.returnValue(queryParam);

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.signInUrl).toBe(expected);
    } );

    it( 'Method ngOnInit SHOULD set correct signInUrl WHEN queryParams does not exist', () => {
        // given

        const queryParam: string = "";
        const expected: string = "https://domain/sign-in";
        spyOn(underTest, 'generateQueryParams').and.returnValue(queryParam);

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.signInUrl).toBe(expected);
    } );

    it( 'Method generateQueryParams SHOULD set return correct query param WHEN called', () => {
        // given
        const expected: string = "referral_id=bKcxJJ5oDIhgsITU%2BwDW8&country=SG";

        // when
        const actual = underTest.generateQueryParams();

        // then
        expect( actual ).toBe( expected );
    } );
} );