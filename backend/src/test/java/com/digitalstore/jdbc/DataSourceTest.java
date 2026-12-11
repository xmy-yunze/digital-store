package com.digitalstore.jdbc;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class DataSourceTest {

    @Autowired
    private DataSource dataSource;

    @Test
    void testDataSource() throws SQLException {

        System.out.println(dataSource.getClass().getName());

        String sql = "select id, message from public.connection_test";

        try (
                Connection connection = dataSource.getConnection();
                PreparedStatement ps = connection.prepareStatement(sql);
                ResultSet rs = ps.executeQuery()
        ) {
            assertTrue(rs.next());

            assertEquals(1, rs.getInt("id"));
            assertEquals("Digital Store Database Ready",
                    rs.getString("message"));

            System.out.println(rs.getString("message"));

            assertFalse(rs.next());
        }
    }
}