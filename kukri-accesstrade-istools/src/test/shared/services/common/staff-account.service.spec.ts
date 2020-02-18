import { TestBed, inject } from '@angular/core/testing';
import { StaffAccountService, ApiService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
	getPlainText(path: string): Observable<string> {
		return of(path);
	}
}

describe('StaffAccountService Test', () => {
	let underTest: StaffAccountService;
	let mockApiService = new MockApiService();

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [StaffAccountService,
				{ provide: ApiService, useValue: mockApiService }]
		});
	});

	beforeEach(inject([StaffAccountService], (
		staffAccountService: StaffAccountService) => {
		underTest = staffAccountService;
	}));

	it('Method getLoginStaffEmail SHOULD return login staff email WHEN it called', () => {
		// given
		const expected = 'staff@accesstrade.com';
		spyOn(mockApiService, 'getPlainText').and.returnValue(of(expected));

		// when
		let actual = underTest.getLoginStaffEmail();

		// then
		expect(mockApiService.getPlainText).toHaveBeenCalledWith('/v1/staff/account/email');
		actual.subscribe(value => {
			expect(value).toBe(expected);
		});
	});
});
