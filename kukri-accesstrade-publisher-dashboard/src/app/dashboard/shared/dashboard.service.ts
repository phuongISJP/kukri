import { Injectable } from '@angular/core';
import { DASHBOARDS } from './mock-dashboard';
@Injectable()
export class DashboardService {
  getHeroes() {
    return Promise.resolve(DASHBOARDS);
  }
}
