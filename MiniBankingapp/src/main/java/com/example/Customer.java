package com.example;

public record Customer(
        int id,
        String name,
        String accountNumber,
        double balance
) {
}
