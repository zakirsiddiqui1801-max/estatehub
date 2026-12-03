
package Estatehub.repository;

import Estatehub.entity.User;
import Estatehub.enums.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.time.LocalDateTime;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    // Count users by role
    long countByRole(UserRole role);

    // Count users registered after a specific date
    long countByRoleAndCreatedAtAfter(UserRole role, LocalDateTime date);
}
