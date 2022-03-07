import { Injectable } from "@angular/core";

@Injectable()
export class MobileService{

     isMobile(): boolean {
      const userAgent = window.navigator.userAgent;
      console.log("Test choi")
      return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile/i.test(userAgent)
  }
}