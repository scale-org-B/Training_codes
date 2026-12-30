import { Injectable } from '@angular/core';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn:'root'
})
export class FundTransferService{

  constructor(
      private notificationService:NotificationService
  ){}

  transferFunds(from:string,to:string,amount:number):string{

      if(amount<100){
          return 'Minimum transfer amount is ₹100';
      }

      const result=`₹${amount} transferred from ${from} to ${to}`;

      this.notificationService.notifyUser(result);

      return result;
  }

}