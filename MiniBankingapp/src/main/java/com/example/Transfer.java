package com.example;
public record Transfer(
        double amount,
        String description,
        String fromAccount,
        String toAccount
) implements Transaction {

    public Transfer {
        if (amount <= 0) {
            throw new IllegalArgumentException(
                    "Transfer amount must be greater than zero"
            );
        }
    }
}