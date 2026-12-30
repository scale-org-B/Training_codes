package com.example;

import org.junit.jupiter.api.Test;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import static org.junit.jupiter.api.Assertions.assertEquals;

@Testcontainers
class BankingAppTestcontainersIT {

    @Container
    static PostgreSQLContainer<?> postgres =
            new PostgreSQLContainer<>("postgres:16-alpine");

    @Test
    void testSaveAndReadCustomer() throws Exception {

        // Connect to PostgreSQL container
        try (Connection connection = DriverManager.getConnection(
                postgres.getJdbcUrl(),
                postgres.getUsername(),
                postgres.getPassword()
        )) {

            // Create customer table
            String createTable = """
                    CREATE TABLE customers (
                        id INT PRIMARY KEY,
                        name VARCHAR(100),
                        account_number VARCHAR(50),
                        balance DOUBLE PRECISION
                    )
                    """;

            connection
                    .createStatement()
                    .execute(createTable);

            // Insert customer
            String insertCustomer = """
                    INSERT INTO customers
                    (id, name, account_number, balance)
                    VALUES (?, ?, ?, ?)
                    """;

            try (PreparedStatement statement =
                         connection.prepareStatement(insertCustomer)) {

                statement.setInt(1, 1);
                statement.setString(2, "Monika");
                statement.setString(3, "ACC1001");
                statement.setDouble(4, 10000);

                statement.executeUpdate();
            }

            // Read customer
            String selectCustomer = """
                    SELECT name, account_number, balance
                    FROM customers
                    WHERE id = ?
                    """;

            try (PreparedStatement statement =
                         connection.prepareStatement(selectCustomer)) {

                statement.setInt(1, 1);

                try (ResultSet resultSet =
                             statement.executeQuery()) {

                    if (resultSet.next()) {

                        assertEquals(
                                "Monika",
                                resultSet.getString("name")
                        );

                        assertEquals(
                                "ACC1001",
                                resultSet.getString("account_number")
                        );

                        assertEquals(
                                10000,
                                resultSet.getDouble("balance")
                        );
                    }
                }
            }
        }
    }
}