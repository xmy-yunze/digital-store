package com.digitalstore.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ConnectionTest {

    private Integer id;

    private String message;

    private LocalDateTime createdAt;
}