import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { TransactionService } from '../services/transaction.service';
import { Transaction } from '../models/transaction';
import { Account } from '../models/account';
import { MaskAccountPipe } from '../pipes/mask.account-pipe';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MaskAccountPipe,
    CurrencyPipe
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  // Account details
  accounts: Account[] = [];

  // Transaction details
  transactions: Transaction[] = [];

  // Transfer form
  fromAccountId: number = 101;
  toAccountId: number = 102;
  amount: number = 100;

  isTransferring: boolean = false;
  statusMessage: string = '';

  constructor(private transactionService: TransactionService) {}

  async ngOnInit(): Promise<void> {
    await this.loadAccounts();
    await this.loadTransactions();
  }

  async loadAccounts(): Promise<void> {
    this.accounts = await this.transactionService.getAccounts();
  }

  async loadTransactions(): Promise<void> {
    this.transactions = await this.transactionService.getTransactions();
  }

  async transferFunds(): Promise<void> {

    if (this.amount < 100) {
      this.statusMessage = 'Minimum transfer amount is ₹100.';
      return;
    }

    if (this.fromAccountId === this.toAccountId) {
      this.statusMessage = 'Sender and receiver account cannot be the same.';
      return;
    }

    this.isTransferring = true;
    this.statusMessage = 'Processing transfer...';

    try {

      const success = await this.transactionService.transferFunds(
        this.fromAccountId,
        this.toAccountId,
        this.amount
      );

      if (success) {
        this.statusMessage = `Transfer of ₹${this.amount} completed successfully.`;

        await this.loadAccounts();
        await this.loadTransactions();

      } else {

        this.statusMessage =
          'Transfer failed. Check account details and balance.';

      }

    } catch (error) {

      this.statusMessage =
        'Something went wrong. Please try again later.';

    } finally {

      this.isTransferring = false;

    }
  }

}