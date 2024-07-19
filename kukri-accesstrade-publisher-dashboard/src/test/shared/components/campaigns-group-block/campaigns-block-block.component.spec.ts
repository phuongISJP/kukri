import { inject, TestBed } from '@angular/core/testing';
import { SimpleChange, SimpleChanges } from '@angular/core';
import { CampaignsGroupBlockComponent, LocalStorageService } from '../../../../app';

class MockLocalStorageService {
}

describe('CampaignsGroupBlockComponent Test', () => {
  let underTest: CampaignsGroupBlockComponent;
  const mockLocalStorageService = new MockLocalStorageService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LocalStorageService, useValue: mockLocalStorageService },
      ]
    });
  });
  beforeEach(
    inject([ LocalStorageService ],
      (localStorageService: LocalStorageService) => {
        underTest = new CampaignsGroupBlockComponent(localStorageService);
      },
    ));

  it('method ngOnChanges SHOULD split campaigns into pages WHEN campaignsGroup input changes', () => {
    // given
    const campaignsGroup = {
      name: 'Campaigns Group',
      campaigns: [ { id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }, { id: 6 }, { id: 7} ],
      description: 'Campaigns Group Description',
    };
    const changes: SimpleChanges = {
      campaignsGroup: new SimpleChange(null, campaignsGroup, true)
    };

    // when
    underTest.ngOnChanges(changes);

    // then
    expect(underTest.itemGroups.length).toBe(2);
  });

  it('method ngOnChanges SHOULD not split campaigns into pages WHEN campaignsGroup input is not present in changes', () => {
    // given
    const changes: SimpleChanges = {};

    // when
    underTest.ngOnChanges(changes);

    // then
    expect(underTest.itemGroups.length).toBe(0);
  });
});
