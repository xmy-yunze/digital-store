-- digital-store 1.4 数据库初始化记录，供核对与新环境初始化参考。
-- 已初始化的环境只需执行下方的只读验证语句。

-- 第一段：以管理员身份连接 postgres 执行。
create database digital_store;

-- 仅在新环境执行前替换密码占位符，真实密码请勿写入仓库。
create user digital_store_app identified by '<digital_store_app_password>';

grant connect on database digital_store to digital_store_app;

-- 第二段：以管理员身份重新连接 digital_store 执行。
create table public.connection_test (
    id integer primary key,
    message varchar(100) not null,
    created_at timestamp default current_timestamp
);

comment on table public.connection_test is '数据库连通性测试表';
comment on column public.connection_test.id is '整数主键，手动赋值，非自增';
comment on column public.connection_test.message is '测试消息，类型为 varchar(100)，不允许为空';
comment on column public.connection_test.created_at is '创建时间，类型为 timestamp，默认当前时间';

insert into public.connection_test (id, message)
values (1, 'Digital Store Database Ready');

grant usage on schema public to digital_store_app;
grant select on table public.connection_test to digital_store_app;

-- 第三段：以管理员身份连接 digital_store 执行以下只读检查。
-- 查看列类型、长度、可空性、默认值以及表和列的注释。
select c.column_name,
       c.data_type,
       c.character_maximum_length,
       c.is_nullable,
       c.column_default,
       pg_catalog.obj_description('public.connection_test'::regclass, 'pg_class') as table_comment,
       pg_catalog.col_description('public.connection_test'::regclass, c.ordinal_position) as column_comment
from information_schema.columns as c
where c.table_schema = 'public'
  and c.table_name = 'connection_test'
order by c.ordinal_position;

-- 预期主键只包含 id。
select k.column_name
from information_schema.table_constraints as t
join information_schema.key_column_usage as k
  on k.constraint_catalog = t.constraint_catalog
 and k.constraint_schema = t.constraint_schema
 and k.constraint_name = t.constraint_name
 and k.table_schema = t.table_schema
 and k.table_name = t.table_name
where t.table_schema = 'public'
  and t.table_name = 'connection_test'
  and lower(t.constraint_type) = 'primary key'
order by k.ordinal_position;

-- 三项权限检查均预期返回 true。
select has_database_privilege('digital_store_app', 'digital_store', 'connect') as can_connect,
       has_schema_privilege('digital_store_app', 'public', 'usage') as can_use_public,
       has_table_privilege('digital_store_app', 'public.connection_test', 'select') as can_select;

-- 第四段：以 digital_store_app 身份连接 digital_store 执行，验证实际登录和读表。
select current_database() as database_name, current_user as login_user;

-- 预期返回 id 为 1、消息匹配且带创建时间的一行。
select id, message, created_at
from public.connection_test
where id = 1
  and message = 'Digital Store Database Ready';
