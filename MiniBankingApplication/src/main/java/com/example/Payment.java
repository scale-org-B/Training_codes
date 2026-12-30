package com.example;
public interface Payment {

    // Java 8 default method
    default void validate() {
        System.out.println("Basic payment validation completed.");
    }

    // Java 8 static method
    static void log(String message) {
        System.out.println("LOG: " + message);
    }
}
