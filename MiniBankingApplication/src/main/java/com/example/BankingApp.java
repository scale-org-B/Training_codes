package com.example;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class BankingApp {

    public static void main(String[] args) {

        System.out.println("===== MINI BANKING APPLICATION =====");

        // ---------------------------------------
        // 1. Transactions using Lambda + Streams
        // ---------------------------------------

        List<Transaction> transactions = Arrays.asList(
                new Transaction(500, LocalDate.now()),
                new Transaction(2500, LocalDate.now()),
                new Transaction(1200, LocalDate.now()),
                new Transaction(800, LocalDate.now()),
                new Transaction(5000, LocalDate.now())
        );

        System.out.println("\nAll Transactions:");

        transactions.forEach(
                transaction -> System.out.println(
                        "Amount: Rs." + transaction.getAmount()
                                + " | Date: " + transaction.getDate()
                )
        );

        // Find transactions greater than Rs.1000
        List<Transaction> highValueTransactions =
                transactions.stream()
                        .filter(transaction -> transaction.getAmount() > 1000)
                        .collect(Collectors.toList());

        System.out.println("\nHigh Value Transactions:");

        highValueTransactions.forEach(
                transaction -> System.out.println(
                        "Amount: Rs." + transaction.getAmount()
                )
        );


        // ---------------------------------------
        // 2. Optional for Customer PAN
        // ---------------------------------------

        Customer customer = new Customer("Ravi", null);

        System.out.println("\nCustomer Name: " + customer.getName());

        String pan = customer.getPanCard()
                .orElse("PAN not available");

        System.out.println("PAN: " + pan);


        // ---------------------------------------
        // 3. Java 8 Date-Time API
        // ---------------------------------------

        LocalDate today = LocalDate.now();
        LocalDate nextEmi = today.plusMonths(1);

        System.out.println("\nToday: " + today);
        System.out.println("Next EMI Due Date: " + nextEmi);


        // ---------------------------------------
        // 4. Default Method in Interface
        // ---------------------------------------

        Payment payment = new CreditCardPayment();

        System.out.println("\nPayment Processing:");

        payment.validate();


        // ---------------------------------------
        // 5. Static Method in Interface
        // ---------------------------------------

        Payment.log("Credit card payment processed successfully.");


        // ---------------------------------------
        // 6. Method Reference
        // ---------------------------------------

        List<String> logs = Arrays.asList(
                "Debit",
                "Credit",
                "Transfer"
        );

        System.out.println("\nTransaction Types:");

        logs.forEach(System.out::println);


        // ---------------------------------------
        // 7. Calculate Total Transaction Amount
        // ---------------------------------------

        int totalAmount = transactions.stream()
                .mapToInt(Transaction::getAmount)
                .sum();

        System.out.println("\nTotal Transaction Amount: Rs."
                + totalAmount);


        // ---------------------------------------
        // 8. Find Maximum Transaction
        // ---------------------------------------

        transactions.stream()
                .map(Transaction::getAmount)
                .max(Integer::compareTo)
                .ifPresent(max ->
                        System.out.println(
                                "Highest Transaction: Rs." + max
                        )
                );


        System.out.println("\n===== BANKING APPLICATION COMPLETED =====");
    }
}