
package Estatehub.controller;

import Estatehub.enums.UserRole;
import Estatehub.repository.UserRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    private final UserRepository userRepository;

    public AdminController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/user-stats")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, Long> getUserStats() {

        long totalUsers =
                userRepository.countByRole(UserRole.USER);

        long totalAdmins =
                userRepository.countByRole(UserRole.ADMIN);

        LocalDateTime monthStart =
                YearMonth.now().atDay(1).atStartOfDay();

        long newUsersThisMonth =
                userRepository.countByRoleAndCreatedAtAfter(
                        UserRole.USER,
                        monthStart
                );

        return Map.of(
                "totalUsers", totalUsers,
                "totalAdmins", totalAdmins,
                "newUsersThisMonth", newUsersThisMonth
        );
    }
}
