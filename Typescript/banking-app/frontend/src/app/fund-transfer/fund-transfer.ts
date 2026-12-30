import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../services/transaction.service';

@Component({
  selector: 'app-fund-transfer',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './fund-transfer.html',
  styleUrls: ['./fund-transfer.css']
})
export class FundTransferComponent {

  fromAccountId = 101;
  toAccountId = 102;
  amount = 0;
  message = '';

  constructor(
    private transactionService: TransactionService
  ) {}

  async transfer() {

    if (this.amount < 100) {

      this.message = 'Minimum transfer amount is ₹100';
      return;

    }

    const success =
      await this.transactionService.transferFunds(
        this.fromAccountId,
        this.toAccountId,
        this.amount
      );

    if (success) {

      this.message = 'Fund transferred successfully!';

    } else {

      this.message = 'Transfer failed. Check account IDs and balance.';

    }

  }

}