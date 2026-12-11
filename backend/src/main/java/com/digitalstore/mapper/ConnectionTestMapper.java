package com.digitalstore.mapper;

import com.digitalstore.entity.ConnectionTest;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface ConnectionTestMapper {

    @Select("select id, message, created_at from public.connection_test")
    List<ConnectionTest> findAll();

}