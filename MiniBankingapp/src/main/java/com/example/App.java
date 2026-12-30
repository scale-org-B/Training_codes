package com.example;

public class App {

    public static void main(String[] args) {

        System.out.println("""
                ==============================
                       MINI BANKING APP
                ==============================
                """);

        BankService bankService = new BankService();

        // Create customers
        var customer1 = new Customer(
                1,
                "Monika",
                "ACC1001",
                10000
        );

        var customer2 = new Customer(
                2,
                "Rahul",
                "ACC1002",
                5000
        );

        // Add customers
        bankService.addCustomer(customer1);
        bankService.addCustomer(customer2);

        System.out.println("Initial Accounts:");

        bankService.displayAccount("ACC1001");
        bankService.displayAccount("ACC1002");

        // Create transaction processor
        TransactionProcessor processor =
                new TransactionProcessor(bankService);

        // Credit
        System.out.println("\n--- Credit Transaction ---");

        processor.process(
                "ACC1001",
                new Credit(2000, "Salary Credit")
        );

        bankService.displayAccount("ACC1001");

        // Debit
        System.out.println("\n--- Debit Transaction ---");

        processor.process(
                "ACC1001",
                new Debit(1500, "Shopping")
        );

        bankService.displayAccount("ACC1001");

        // Transfer
        System.out.println("\n--- Transfer Transaction ---");

        processor.process(
                "ACC1001",
                new Transfer(3000, "Money Transfer", "ACC1001", "ACC1002")
        );

        // Final balances
        System.out.println("\n--- Final Account Details ---");

        bankService.displayAccount("ACC1001");
        bankService.displayAccount("ACC1002");

        System.out.println("""
                
                ==============================
                    TRANSACTIONS COMPLETED
                ==============================
                """);
    }
}