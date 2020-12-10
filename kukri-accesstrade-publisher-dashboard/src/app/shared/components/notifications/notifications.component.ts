import { Component, Input, Output, EventEmitter } from "@angular/core";

@Component({
    selector: "notifications",
    templateUrl: 'notifications.component.html',
    styleUrls: ['./notifications.component.css']
})

export class NotificationComponent {
    @Output() onCloseNotifications = new EventEmitter<any>();
    notifications: any[] =
        [{
            url: 'https://bit.ly/36humGu',
            imageUrl: 'https://s3-ap-southeast-1.amazonaws.com/images.accesstrade.co.id/c4015b7f368e6b4871809f49debe0579/112777_1280x720_20201109103305611.png'
        },{
            url: 'https://bit.ly/36humGu',
            imageUrl: 'https://s3-ap-southeast-1.amazonaws.com/images.accesstrade.co.id/c4015b7f368e6b4871809f49debe0579/112777_1280x720_20201109103305611.png'
        }]

    closeNotifications() {
        this.onCloseNotifications.emit(true);
    }
}