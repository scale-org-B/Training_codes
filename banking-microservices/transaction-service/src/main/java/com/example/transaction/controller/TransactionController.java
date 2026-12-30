package com.example.transaction.controller;

import com.example.transaction.model.Transaction;
import com.example.transaction.service.TransactionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/transaction")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping("/")
    public List<Transaction> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    @GetMapping("/{accountId}")
    public List<Transaction> getTransactionsByAccountId(
            @PathVariable Long accountId) {
        return transactionService.getTransactionsForAccount(accountId);
    }

    @GetMapping("/account/{accountId}")
    public List<Transaction> getTransactionsForAccount(
            @PathVariable Long accountId) {
        return transactionService.getTransactionsForAccount(accountId);
    }

    @PostMapping("/deposit")
    public ResponseEntity<?> deposit(
            @RequestBody Map<String, Object> body) {

        try {
            Long accountId = Long.valueOf(
                    String.valueOf(body.get("accountId"))
            );

            BigDecimal amount = new BigDecimal(
                    String.valueOf(body.get("amount"))
            );

            return transactionService.deposit(accountId, amount)
                    .<ResponseEntity<?>>map(txn ->
                            ResponseEntity
                                    .status(HttpStatus.CREATED)
                                    .body(txn)
                    )
                    .orElse(
                            ResponseEntity
                                    .badRequest()
                                    .body(Map.of(
                                            "message",
                                            "Account not found"
                                    ))
                    );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of(
                            "message",
                            "accountId and amount are required and must be valid"
                    ));
        }
    }

    @PostMapping("/withdraw")
    public ResponseEntity<?> withdraw(
            @RequestBody Map<String, Object> body) {

        try {
            Long accountId = Long.valueOf(
                    String.valueOf(body.get("accountId"))
            );

            BigDecimal amount = new BigDecimal(
                    String.valueOf(body.get("amount"))
            );

            return transactionService.withdraw(accountId, amount)
                    .<ResponseEntity<?>>map(txn ->
                            ResponseEntity
                                    .status(HttpStatus.CREATED)
                                    .body(txn)
                    )
                    .orElse(
                            ResponseEntity
                                    .badRequest()
                                    .body(Map.of(
                                            "message",
                                            "Account not found or insufficient balance"
                                    ))
                    );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of(
                            "message",
                            "accountId and amount are required and must be valid"
                    ));
        }
    }
}