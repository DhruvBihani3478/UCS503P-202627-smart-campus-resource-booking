package com.smartcampus.util;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class DBconnectionTest {

    public static void main(String[] args) {

        String sql = "SELECT table_name FROM user_tables ORDER BY table_name";

        try (Connection connection = DBconnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet resultSet = statement.executeQuery()) {

            System.out.println("=================================");
            System.out.println("DATABASE CONNECTION SUCCESSFUL");
            System.out.println("YOUR DATABASE TABLES");
            System.out.println("=================================");

            boolean found = false;

            while (resultSet.next()) {
                found = true;
                System.out.println("Table: " + resultSet.getString("table_name"));
            }

            if (!found) {
                System.out.println("No tables found in this schema.");
            }

        } catch (Exception e) {

            System.out.println("=================================");
            System.out.println("DATABASE QUERY FAILED");
            System.out.println("=================================");

            e.printStackTrace();
        }
    }
}