package com.example.assignment;

import com.example.assignment.config.TestAsyncConfig;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@Import(TestAsyncConfig.class)
@TestPropertySource(properties = {
    "spring.test.mockmvc.print=false",
    "logging.level.root=WARN",
    "logging.level.com.example.assignment=INFO"
})
class AssignmentApplicationTests {

	@Test
	void contextLoads() {
	}

}
