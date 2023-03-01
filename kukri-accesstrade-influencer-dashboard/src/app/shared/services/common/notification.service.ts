import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from './index';
import { Notification } from '../../models';

@Injectable()
export class NotificationService {
    constructor( private apiService: ApiService ) { }

    listNotifications(): Observable<Notification[]> {
        return this.apiService.getData( `/v1/publishers/me/influencer/notifications` );
    }

    insertViewedNotifications( notificationIds: number[] ): Observable<number> {
        const body = {
            notificationIds: notificationIds
        }
        return this.apiService.postDataAndGetResponseStatus( `/v1/publishers/me/viewed/notifications`, body );
    }
}
