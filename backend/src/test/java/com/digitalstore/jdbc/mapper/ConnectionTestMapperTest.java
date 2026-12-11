package com.digitalstore.mapper;

import com.digitalstore.entity.ConnectionTest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ConnectionTestMapperTest {

    @Autowired
    private ConnectionTestMapper connectionTestMapper;

    @Test
    void testFindAll() {

        List<ConnectionTest> records =
                connectionTestMapper.findAll();

        assertEquals(1, records.size());

        ConnectionTest record = records.get(0);

        assertEquals(1, record.getId());
        assertEquals("Digital Store Database Ready",
                record.getMessage());
        assertNotNull(record.getCreatedAt());

        System.out.println(record);
    }
}