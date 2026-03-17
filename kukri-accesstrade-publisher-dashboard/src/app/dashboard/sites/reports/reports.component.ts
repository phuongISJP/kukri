import { Component, OnDestroy } from "@angular/core";
import { NavigationEnd, Router } from "@angular/router";
import { Subscription } from "rxjs";
import { PagesService } from "../../../shared";

@Component({
  templateUrl: "reports.component.html",
  styleUrls: ["reports.component.scss"],
})
export class ReportsComponent implements OnDestroy {
  currentPath: string;
  navigateLinks: { url: string; label: string }[] = [];
  private routerSubscription: Subscription;
  constructor(
    private pageService: PagesService,
    private router: Router,
  ) {
    this.pageService.pageTitle.next("Reports");
    // this.currentPath = this.router.url;
    this.navigateLinks = [
      {
        label: "Conversion",
        url: "/dashboard/sites/reports/conversion",
      },
      { url: "/dashboard/sites/reports/daily", label: "Daily" },
      { url: "/dashboard/sites/reports/monthly", label: "Monthly" },
      { url: "/dashboard/sites/reports/campaign", label: "Campaign" },
      { url: "/dashboard/sites/reports/creative", label: "Creative" },
      { url: "/dashboard/sites/reports/sub-id", label: "Sub ID" },
      { url: "/dashboard/sites/reports/device/daily", label: "Daily Device" },
      {
        url: "/dashboard/sites/reports/device/monthly",
        label: "Monthly Device",
      },
      {
        url: "/dashboard/sites/reports/custom",
        label: "Custom",
      },
    ];
  }

  ngOnInit() {
    this.currentPath = this.router.url;
    this.routerSubscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.currentPath = event.urlAfterRedirects;
      }
    });
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
}
