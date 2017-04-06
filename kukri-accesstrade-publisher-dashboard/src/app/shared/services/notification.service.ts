import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from './common';
import { Notification } from '../models';

@Injectable()
export class NotificationService {
    constructor( private apiService: ApiService ) { }

    listNotifications(): Observable<Notification[]> {
        return this.apiService.getData( `/v1/publishers/me/notifications` );
    }
}