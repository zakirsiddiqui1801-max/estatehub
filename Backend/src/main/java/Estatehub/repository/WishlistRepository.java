
package Estatehub.repository;

import Estatehub.entity.Wishlist;
import Estatehub.entity.User;
import Estatehub.entity.Property;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WishlistRepository extends JpaRepository<Wishlist, Long> {

    List<Wishlist> findByUser(User user);

    Optional<Wishlist> findByUserAndProperty(User user, Property property);

    boolean existsByUserAndProperty(User user, Property property);

    void deleteByUserAndProperty(User user, Property property);
}
