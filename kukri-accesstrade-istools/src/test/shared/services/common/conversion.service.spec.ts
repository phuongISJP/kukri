import { TestBed, inject } from '@angular/core/testing';
import {
	ConversionService,
	ApiService,
	ConversionMassApprovalConditions,
	conversionIdType,
	LocalizationService
} from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
	getData(path: string): Observable<any> {
		return of(path);
	}
}

export class MockLocalizationService {
	localizeMultiple(messages: string[]): void {
	}
}

describe('ConversionService Test', () => {
	let underTest: ConversionService;
	let mockApiService = new MockApiService();
	let mockLocalizationService = new MockLocalizationService();

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [ConversionService,
				{ provide: LocalizationService, useValue: mockLocalizationService },
				{ provide: ApiService, useValue: mockApiService }]
		});
	});

	beforeEach(inject([ConversionService], (
		conversionService: ConversionService) => {
		underTest = conversionService;
	}));

	it('Method updateConversionStatus SHOULD send correct conversionMassApprovalConditions WHEN it called', () => {
		// given
		const conditions = new ConversionMassApprovalConditions();
		let parameters: string[] = [];
		conditions.selectedCampaignId = 1;
		conditions.selectedCampaignName = 'campaign name';
		conditions.selectedConversionStatus = 'APPROVED';
		conditions.selectedConfirmationDate = '2020-02-17';
		conditions.selectedConversionIdType = conversionIdType.conversionId;
		conditions.ids = '1\n2\n3';
		let expected = '/v1/staff/conversion/mass-approval-to-sqs?campaignId=1&campaignName=campaign name&status=APPROVED&confirmationDate=2020-02-17';
		spyOn(underTest, 'createIdsParameter').and.stub();
		spyOn(mockApiService, 'getData').and.returnValue(of(expected));

		// when
		underTest.updateConversionStatus(conditions);

		// then
		expect(underTest.createIdsParameter).toHaveBeenCalled();
		expect(mockApiService.getData).toHaveBeenCalledWith(expected);
	});

	it('Method createIdsParameter SHOULD create correct parameters WHEN given idType is conversionId', () => {
		// given
		let idType = conversionIdType.conversionId;
		let ids = '1\n2\n3';

		let parameters: string[] = [];
		let expectedParameters: string[] = ['conversionIds=1|2|3', 'transactionIds='];

		// when
		underTest.createIdsParameter(idType, ids, parameters);

		// then
		expect(parameters).toEqual(expectedParameters);
	});

	it('Method createIdsParameter SHOULD create correct parameters WHEN given idType is transactionId', () => {
		// given
		let idType = conversionIdType.transactionId;
		let ids = '1\n2\n3';

		let parameters: string[] = [];
		let expectedParameters: string[] = ['transactionIds=1|2|3', 'conversionIds='];

		// when
		underTest.createIdsParameter(idType, ids, parameters);

		// then
		expect(parameters).toEqual(expectedParameters);
	});

});
