package com.example.transaction.service;

import com.example.transaction.client.AccountClient;
import com.example.transaction.model.Transaction;
import com.example.transaction.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final AccountClient accountClient;

    public TransactionService(TransactionRepository transactionRepository, AccountClient accountClient) {
        this.transactionRepository = transactionRepository;
        this.accountClient = accountClient;
    }

    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    public List<Transaction> getTransactionsForAccount(Long accountId) {
        return transactionRepository.findByAccountId(accountId);
    }

    public Optional<Transaction> deposit(Long accountId, BigDecimal amount) {
        if (amount == null || amount.signum() <= 0) {
            return Optional.empty();
        }

        AccountClient.AccountDto account = accountClient.getAccount(accountId);
        if (account == null) {
            return Optional.empty();
        }

        BigDecimal newBalance = account.balance().add(amount);
        if (!accountClient.updateBalance(accountId, newBalance)) {
            return Optional.empty();
        }

        Transaction txn = new Transaction(accountId, "DEPOSIT", amount, LocalDateTime.now());
        return Optional.of(transactionRepository.save(txn));
    }

    public Optional<Transaction> withdraw(Long accountId, BigDecimal amount) {
        if (amount == null || amount.signum() <= 0) {
            return Optional.empty();
        }

        AccountClient.AccountDto account = accountClient.getAccount(accountId);
        if (account == null || account.balance().compareTo(amount) < 0) {
            return Optional.empty(); // account missing or insufficient funds
        }

        BigDecimal newBalance = account.balance().subtract(amount);
        if (!accountClient.updateBalance(accountId, newBalance)) {
            return Optional.empty();
        }

        Transaction txn = new Transaction(accountId, "WITHDRAWAL", amount, LocalDateTime.now());
        return Optional.of(transactionRepository.save(txn));
    }
}
