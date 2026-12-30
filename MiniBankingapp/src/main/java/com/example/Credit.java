package com.example;

public record Credit(
        double amount,
        String description
) implements Transaction {

    public Credit {
        if (amount <= 0) {
            throw new IllegalArgumentException(
                    "Credit amount must be greater than zero"
            );
        }
    }
}