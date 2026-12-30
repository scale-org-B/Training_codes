package com.example;

import java.util.HashMap;
import java.util.Map;

public class BankService {

    private final Map<String, Customer> customers = new HashMap<>();

    public void addCustomer(Customer customer) {
        customers.put(customer.accountNumber(), customer);
    }

    public Customer getCustomer(String accountNumber) {
        return customers.get(accountNumber);
    }

    public void deposit(String accountNumber, double amount) {

        Customer customer = customers.get(accountNumber);

        if (customer == null) {
            throw new IllegalArgumentException("Customer not found");
        }

        Customer updatedCustomer = new Customer(
                customer.id(),
                customer.name(),
                customer.accountNumber(),
                customer.balance() + amount
        );

        customers.put(accountNumber, updatedCustomer);
    }

    public void withdraw(String accountNumber, double amount) {

        Customer customer = customers.get(accountNumber);

        if (customer == null) {
            throw new IllegalArgumentException("Customer not found");
        }

        if (customer.balance() < amount) {
            throw new IllegalArgumentException("Insufficient balance");
        }

        Customer updatedCustomer = new Customer(
                customer.id(),
                customer.name(),
                customer.accountNumber(),
                customer.balance() - amount
        );

        customers.put(accountNumber, updatedCustomer);
    }

    public void transfer(
            String fromAccount,
            String toAccount,
            double amount
    ) {

        withdraw(fromAccount, amount);
        deposit(toAccount, amount);
    }

    public void displayAccount(String accountNumber) {

        var customer = customers.get(accountNumber);

        if (customer == null) {
            System.out.println("Customer not found");
            return;
        }

        System.out.println(customer);
    }
}