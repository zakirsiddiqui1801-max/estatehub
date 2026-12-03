package Estatehub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class EstatehubApplication {

    public static void main(String[] args) {

        System.out.println("========== ENV CHECK ==========");

        System.out.println("DB_URL present: " +
                (System.getenv("DB_URL") != null));

        System.out.println("DB_USERNAME present: " +
                (System.getenv("DB_USERNAME") != null));

        String password = System.getenv("DB_PASSWORD");

        System.out.println("DB_PASSWORD present: " +
                (password != null && !password.isEmpty()));

        System.out.println("DB_PASSWORD length: " +
                (password == null ? 0 : password.length()));

        System.out.println("================================");

        SpringApplication.run(EstatehubApplication.class, args);
    }
}