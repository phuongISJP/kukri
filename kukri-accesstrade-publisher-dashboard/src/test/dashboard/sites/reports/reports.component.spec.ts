import { TestBed, inject } from "@angular/core/testing";
import { Subject } from "rxjs";
import { NavigationEnd, Router } from "@angular/router";
import { PagesService } from "../../../../app/shared";
import { ReportsComponent } from "../../../../app/dashboard/sites/reports/reports.component";

class MockPagesService {
  pageTitle = new Subject<string>();
}

class MockRouter {
  url = "/dashboard/sites/reports/conversion";
  events = new Subject<any>();
}

describe("ReportsComponent", () => {
  let underTest: ReportsComponent;
  let mockPagesService: MockPagesService;
  let mockRouter: MockRouter;

  beforeEach(() => {
    mockPagesService = new MockPagesService();
    mockRouter = new MockRouter();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: PagesService, useValue: mockPagesService },
        { provide: Router, useValue: mockRouter },
      ],
    });
  });

  beforeEach(
    inject(
      [PagesService, Router],
      (pagesService: PagesService, router: Router) => {
        underTest = new ReportsComponent(pagesService, router);
      },
    ),
  );

  it("should create", () => {
    // given

    // when

    // then
    expect(underTest).toBeDefined();
  });

  it("Method constructor SHOULD set page title to Reports when constructed", () => {
    // given
    spyOn(mockPagesService.pageTitle, "next");

    // when
    const component = new ReportsComponent(
      mockPagesService as any,
      mockRouter as any,
    );

    // then
    expect(mockPagesService.pageTitle.next).toHaveBeenCalledWith("Reports");
  });

  it("Method constructor SHOULD define 9 navigate links when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks.length).toBe(9);
  });

  it("Method constructor SHOULD have Conversion as first link when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks[0]).toEqual({
      label: "Conversion",
      url: "/dashboard/sites/reports/conversion",
    });
  });

  it("Method constructor SHOULD have Daily as second link when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks[1]).toEqual({
      url: "/dashboard/sites/reports/daily",
      label: "Daily",
    });
  });

  it("Method constructor SHOULD have Monthly as third link when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks[2]).toEqual({
      url: "/dashboard/sites/reports/monthly",
      label: "Monthly",
    });
  });

  it("Method constructor SHOULD have Campaign as fourth link when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks[3]).toEqual({
      url: "/dashboard/sites/reports/campaign",
      label: "Campaign",
    });
  });

  it("Method constructor SHOULD have Creative as fifth link when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks[4]).toEqual({
      url: "/dashboard/sites/reports/creative",
      label: "Creative",
    });
  });

  it("Method constructor SHOULD have Sub ID as sixth link when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks[5]).toEqual({
      url: "/dashboard/sites/reports/sub-id",
      label: "Sub ID",
    });
  });

  it("Method constructor SHOULD have Monthly Device as seventh link when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks[6]).toEqual({
      url: "/dashboard/sites/reports/device/monthly",
      label: "Monthly Device",
    });
  });

  it("Method constructor SHOULD have Daily Device as eighth link when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks[7]).toEqual({
      url: "/dashboard/sites/reports/device/daily",
      label: "Daily Device",
    });
  });

  it("Method constructor SHOULD have Custom as ninth link when initialized", () => {
    // given

    // when

    // then
    expect(underTest.navigateLinks[8]).toEqual({
      url: "/dashboard/sites/reports/custom",
      label: "Custom",
    });
  });

  it("Method ngOnInit SHOULD set currentPath from router url when initialized", () => {
    // given

    // when
    underTest.ngOnInit();

    // then
    expect(underTest.currentPath).toBe("/dashboard/sites/reports/conversion");
  });

  it("Method ngOnInit SHOULD update currentPath when NavigationEnd event occurs", () => {
    // given
    underTest.ngOnInit();

    // when
    mockRouter.events.next(
      new NavigationEnd(
        1,
        "/dashboard/sites/reports/daily",
        "/dashboard/sites/reports/daily",
      ),
    );

    // then
    expect(underTest.currentPath).toBe("/dashboard/sites/reports/daily");
  });

  it("Method ngOnInit SHOULD use urlAfterRedirects from NavigationEnd when event occurs", () => {
    // given
    underTest.ngOnInit();

    // when
    mockRouter.events.next(
      new NavigationEnd(
        1,
        "/dashboard/sites/reports/old",
        "/dashboard/sites/reports/monthly",
      ),
    );

    // then
    expect(underTest.currentPath).toBe("/dashboard/sites/reports/monthly");
  });

  it("Method ngOnInit SHOULD not update currentPath when non-NavigationEnd events occur", () => {
    // given
    underTest.ngOnInit();

    // when
    mockRouter.events.next({ id: 1, url: "/other" });

    // then
    expect(underTest.currentPath).toBe("/dashboard/sites/reports/conversion");
  });
});
