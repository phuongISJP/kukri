import { inject, TestBed } from '@angular/core/testing';
import { SimpleChange, SimpleChanges } from '@angular/core';
import {
    CampaignsGroupBlockComponent,
    LocalStorageService,
    PublisherAccountService
} from '../../../../app';
import { Observable, of } from "rxjs";
import { Store } from "@ngrx/store";
import { AppState } from "../../../../app/store/app.state";

class MockLocalStorageService {
}

class MockPublisherAccountService {
  getCurrency(): Observable<any> {
    return of (null)
  }
}

class MockStore {
  select(key: string): Observable<any> {
    return of (null)
  }
}

describe('CampaignsGroupBlockComponent Test', () => {
  let underTest: CampaignsGroupBlockComponent;
  const mockLocalStorageService = new MockLocalStorageService();
  const mockPublisherAccountService = new MockPublisherAccountService();
  const mockStore = new MockStore();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LocalStorageService, useValue: mockLocalStorageService },
        { provide: PublisherAccountService, useValue: mockPublisherAccountService },
        { provide: Store, useValue: mockStore }
      ]
    });
  });
  beforeEach(
    inject([ LocalStorageService, PublisherAccountService, Store ],
      (localStorageService: LocalStorageService, publisherAccountService: PublisherAccountService, store: Store<AppState>) => {
        underTest = new CampaignsGroupBlockComponent(localStorageService, publisherAccountService, store);
      },
    ));

  it('Method ngOnChanges SHOULD split campaigns into pages WHEN campaignsGroup input changes', () => {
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

  it('Method ngOnChanges SHOULD not split campaigns into pages WHEN campaignsGroup input is not present in changes', () => {
    // given
    const changes: SimpleChanges = {};

    // when
    underTest.ngOnChanges(changes);

    // then
    expect(underTest.itemGroups.length).toBe(0);
  });
});
