import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Transaction } from '../models/transaction';

@Component({
  selector: 'app-transaction',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transaction.html',
  styleUrls: ['./transaction.css']
})
export class TransactionComponent {

  transactions: Transaction[] = [
    {
      id: 1,
      type: 'Deposit',
      amount: 1000,
      date: '2026-08-05'
    },
    {
      id: 2,
      type: 'Withdraw',
      amount: 500,
      date: '2026-08-05'
    },
    {
      id: 3,
      type: 'Deposit',
      amount: 10000,
      date: '2026-08-05'
    },
    {
      id: 4,
      type: 'Withdraw',
      amount: 50,
      date: '2026-08-05'
    }
  ];

}