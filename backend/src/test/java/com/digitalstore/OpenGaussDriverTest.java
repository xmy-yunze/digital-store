package com.digitalstore;

import java.sql.Driver;
import java.sql.DriverManager;
import java.util.Collections;
import ch.qos.logback.classic.LoggerContext;
import org.junit.jupiter.api.Test;
import org.slf4j.LoggerFactory;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;

class OpenGaussDriverTest {

    @Test
    void discoversDriverAndUsesBootLoggingWithoutConnecting() throws Exception {
        Driver driver = DriverManager.getDriver("jdbc:opengauss://localhost:5432/digital_store");
        assertEquals("org.opengauss.Driver", driver.getClass().getName());

        ClassLoader loader = driver.getClass().getClassLoader();
        assertEquals(1, Collections.list(loader.getResources("org/slf4j/LoggerFactory.class")).size());
        assertInstanceOf(LoggerContext.class, LoggerFactory.getILoggerFactory());

        // Exercise the JDBC driver's SLF4J adapter using the runtime-provided SLF4J API.
        Class<?> loggerType = loader.loadClass("org.opengauss.log.Slf4JLogger");
        Object logger = loggerType.getConstructor(String.class).newInstance(getClass().getName());
        loggerType.getMethod("isDebugEnabled").invoke(logger);
        loggerType.getMethod("debug", Object.class).invoke(logger, "openGauss JDBC logging probe");
    }
}
