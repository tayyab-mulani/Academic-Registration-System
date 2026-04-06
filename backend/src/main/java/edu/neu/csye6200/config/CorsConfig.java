package edu.neu.csye6200.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();
//        config.addAllowedOrigin("http://localhost:3000"); // Allow frontend domain
        config.addAllowedOriginPattern("http://localhost:*"); // Allow frontend domain
        config.setAllowCredentials(true);                // Allow cookies or authentication tokens
        config.addAllowedMethod("*");                    // Allow all HTTP methods
        config.addAllowedHeader("*");                    // Allow all headers

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config); // Apply CORS rules to all endpoints
        return new CorsFilter(source);
    }
}
