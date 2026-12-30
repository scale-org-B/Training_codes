package com.example;

public sealed interface Transaction
        permits Credit, Debit, Transfer {

    double amount();

    String description();
}