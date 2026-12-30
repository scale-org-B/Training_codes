package com.example.gateway.controller;

import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;
import reactor.core.publisher.Mono;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    private static final ParameterizedTypeReference<List<Map<String, Object>>> TRANSACTIONS_TYPE =
            new ParameterizedTypeReference<>() {
            };

    private final WebClient webClient;

    public DashboardController(WebClient webClient) {
        this.webClient = webClient;
    }

    @GetMapping("/{id}")
    public Mono<ResponseEntity<Map<String, Object>>> getDashboard(@PathVariable Long id) {
        Mono<BigDecimal> balance = webClient.get()
                .uri("http://localhost:8082/{id}/balance", id)
                .retrieve()
                .bodyToMono(BigDecimal.class);

        Mono<List<Map<String, Object>>> transactions = webClient.get()
                .uri("http://localhost:8083/transaction/{id}", id)
                .retrieve()
                .bodyToMono(TRANSACTIONS_TYPE);

        return Mono.zip(balance, transactions)
                .map(result -> ResponseEntity.ok(Map.of(
                        "accountId", id,
                        "balance", result.getT1(),
                        "transactions", result.getT2()
                )))
                .onErrorResume(WebClientResponseException.class, error -> Mono.just(ResponseEntity
                        .status(error.getStatusCode())
                        .body(Map.of(
                                "status", "error",
                                "message", "Dashboard request failed",
                                "downstreamStatus", error.getStatusCode().value()
                        ))))
                .onErrorResume(error -> Mono.just(ResponseEntity
                        .status(HttpStatus.SERVICE_UNAVAILABLE)
                        .body(Map.of(
                                "status", "error",
                                "message", "Dashboard data is temporarily unavailable",
                                "details", "Check that account-service and transaction-service are running"
                        ))));
    }
}