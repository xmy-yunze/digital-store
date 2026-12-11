package com.digitalstore.jdbc;

import org.junit.jupiter.api.Test;

import java.sql.*;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class JdbcConnectionTest {

    @Test
    void testConnection() throws SQLException {
        String url="jdbc:opengauss://127.0.0.1:5432/digital_store";
        String username = "digital_store_app";
        String password = System.getenv("DB_PASSWORD");
        try (Connection connection = DriverManager.getConnection(
                url, username, password)) {
            assertTrue(connection.isValid(5));
            System.out.println("数据库连接成功");
            String sql = "select id, message from public.connection_test";

            try (PreparedStatement ps = connection.prepareStatement(sql)) {
                try (ResultSet rs = ps.executeQuery()) {
                    int count=0;
                    while(rs.next()){
                        int id=rs.getInt("id");
                        String message=rs.getString("message");
                        System.out.println("id: "+id);
                        System.out.println("message: "+message);
                        assertEquals(1,id);
                        assertEquals("Digital Store Database Ready",message);
                        count++;
                    }
                    assertEquals(1,count);
                }
            }
        }
    }
}