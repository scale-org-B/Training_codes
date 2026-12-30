package com.example.gateway.config;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.cloud.gateway.filter.ratelimit.KeyResolver;
import org.springframework.cloud.gateway.filter.ratelimit.RedisRateLimiter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

@Configuration
public class RouteConfig {

        @Bean
        @Primary
        public RedisRateLimiter accountRateLimiter() {
                return new RedisRateLimiter(5, 10);
        }

        @Bean
        public RedisRateLimiter transactionRateLimiter() {
                return new RedisRateLimiter(3, 6);
        }

        @Bean
        public RedisRateLimiter dashboardRateLimiter() {
                return new RedisRateLimiter(1, 1);
        }

    @Bean
        public RouteLocator routes(
                        RouteLocatorBuilder builder,
                    @org.springframework.beans.factory.annotation.Qualifier("accountRateLimiter")
                    RedisRateLimiter accountRateLimiter,
                    @org.springframework.beans.factory.annotation.Qualifier("transactionRateLimiter")
                    RedisRateLimiter transactionRateLimiter,
                    @org.springframework.beans.factory.annotation.Qualifier("dashboardRateLimiter")
                    RedisRateLimiter dashboardRateLimiter,
                        KeyResolver userKeyResolver) {
        return builder.routes()

                // Auth service - login/register, no JWT check
                .route("auth_route", r -> r.path("/auth/**")
                        .uri("http://localhost:8081"))

                // Account collection endpoint (create and list)
                .route("account_collection_route", r -> r.path("/account")
                        .filters(f -> f.requestRateLimiter(config -> config
                                .setRateLimiter(accountRateLimiter)
                                .setKeyResolver(userKeyResolver)))
                        .uri("http://localhost:8082"))

                // Account service
                .route("account_route", r -> r.path("/account/**")
                        .filters(f -> f
                                .stripPrefix(1)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(accountRateLimiter)
                                        .setKeyResolver(userKeyResolver)))
                        .uri("http://localhost:8082"))

                // Transaction service
                .route("transaction_route", r -> r.path("/transaction/**")
                        .filters(f -> f.requestRateLimiter(config -> config
                                .setRateLimiter(transactionRateLimiter)
                                .setKeyResolver(userKeyResolver)))
                        .uri("http://localhost:8083"))

                // Short aliases for clients using /deposit and /withdraw
                .route("deposit_route", r -> r.path("/deposit")
                        .filters(f -> f
                                .setPath("/transaction/deposit")
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(transactionRateLimiter)
                                        .setKeyResolver(userKeyResolver)))
                        .uri("http://localhost:8083"))

                .route("withdraw_route", r -> r.path("/withdraw")
                        .filters(f -> f
                                .setPath("/transaction/withdraw")
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(transactionRateLimiter)
                                        .setKeyResolver(userKeyResolver)))
                        .uri("http://localhost:8083"))

                // Dashboard is handled locally and limited to 1 request per second.
                .route("dashboard_route", r -> r.path("/dashboard/**")
                        .filters(f -> f.requestRateLimiter(config -> config
                                .setRateLimiter(dashboardRateLimiter)
                                .setKeyResolver(userKeyResolver)))
                        .uri("forward:/dashboard"))

                .build();
    }
}