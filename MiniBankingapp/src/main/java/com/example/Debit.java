package com.example;

public record Debit(
        double amount,
        String description
) implements Transaction{

    public Debit {
        if (amount <= 0) {
            throw new IllegalArgumentException(
                    "Debit amount must be greater than zero"
            );
        }
    }

}
