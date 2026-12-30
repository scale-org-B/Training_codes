package com.example;

public class TransactionProcessor {

    private final BankService bankService;

    public TransactionProcessor(BankService bankService) {
        this.bankService = bankService;
    }

    public void process(String accountNumber, Transaction transaction) {

        switch (transaction) {

            case Credit credit -> {
                bankService.deposit(
                        accountNumber,
                        credit.amount()
                );

                System.out.println(
                        "Credit successful: ₹" + credit.amount()
                );
            }

            case Debit debit -> {
                bankService.withdraw(
                        accountNumber,
                        debit.amount()
                );

                System.out.println(
                        "Debit successful: ₹" + debit.amount()
                );
            }

            case Transfer transfer -> {

                bankService.transfer(
                        transfer.fromAccount(),
                        transfer.toAccount(),
                        transfer.amount()
                );

                System.out.println(
                        "Transfer successful: ₹"
                                + transfer.amount()
                );
            }
        }
    }
}