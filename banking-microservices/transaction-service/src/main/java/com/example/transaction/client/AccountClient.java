package com.example.transaction.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.Map;

@Component
public class AccountClient {

    private final RestTemplate restTemplate;

    @Value("${account-service.url:http://localhost:8082}")
    private String accountServiceUrl;

    public AccountClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    // Get account details
    public AccountDto getAccount(Long accountId) {
        try {
            return restTemplate.getForObject(
                    accountServiceUrl + "/" + accountId,
                    AccountDto.class
            );
        } catch (RestClientException e) {
            return null;
        }
    }

    // Update account balance
    public boolean updateBalance(Long accountId, BigDecimal newBalance) {
        try {
            restTemplate.put(
                    accountServiceUrl + "/" + accountId + "/balance",
                    Map.of("balance", newBalance)
            );
            return true;
        } catch (RestClientException e) {
            return false;
        }
    }

    public record AccountDto(
            Long id,
            String ownerName,
            String accountType,
            BigDecimal balance
    ) {
    }
}