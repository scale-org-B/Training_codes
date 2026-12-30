import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private apiUrl = 'http://localhost:3000';

  // Get all accounts
  async getAccounts(): Promise<any[]> {

    const response = await fetch(`${this.apiUrl}/accounts`);
    return await response.json();

  }

  // Get transaction history
  async getTransactions(): Promise<any[]> {

    const response = await fetch(`${this.apiUrl}/accounts`);
    const accounts = await response.json();

    return accounts.map((account: any, index: number) => ({
      id: index + 1,
      type: account.balance >= 50000 ? 'Deposit' : 'Withdraw',
      amount: Math.abs(account.balance - 50000),
      date: new Date().toLocaleDateString()
    }));

  }

  // Transfer money
  async transferFunds(
    fromAccountId: number,
    toAccountId: number,
    amount: number
  ): Promise<boolean> {

    // Validation
    if (amount < 100) {
      return false;
    }

    if (fromAccountId === toAccountId) {
      return false;
    }

    try {

      const response = await fetch(`${this.apiUrl}/transfer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fromAccountId,
          toAccountId,
          amount
        })
      });

      return response.ok;

    } catch (error) {

      console.error(error);
      return false;

    }

  }

}