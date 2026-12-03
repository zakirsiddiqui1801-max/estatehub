
package Estatehub.service;

import Estatehub.entity.User;
import Estatehub.entity.Property;
import Estatehub.entity.Wishlist;
import Estatehub.dto.WishlistResponse;
import Estatehub.repository.UserRepository;
import Estatehub.repository.PropertyRepository;
import Estatehub.repository.WishlistRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.util.List;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final PropertyRepository propertyRepository;

    public WishlistService(
            WishlistRepository wishlistRepository,
            UserRepository userRepository,
            PropertyRepository propertyRepository) {

        this.wishlistRepository = wishlistRepository;
        this.userRepository = userRepository;
        this.propertyRepository = propertyRepository;
    }

    @Transactional
    public WishlistResponse addToWishlist(String email, Long propertyId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        Property property = propertyRepository.findById(propertyId)
                .orElseThrow(() ->
                        new RuntimeException("Property not found"));

        if (wishlistRepository.existsByUserAndProperty(user, property)) {
            throw new IllegalArgumentException(
                    "Property already exists in wishlist");
        }

        Wishlist wishlist = new Wishlist();
        wishlist.setUser(user);
        wishlist.setProperty(property);

        wishlistRepository.save(wishlist);

        return convertToResponse(property);
    }

    @Transactional(readOnly = true)
    public List<WishlistResponse> getWishlist(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        return wishlistRepository.findByUser(user)
                .stream()
                .map(item -> convertToResponse(item.getProperty()))
                .toList();
    }

    @Transactional
    public void removeFromWishlist(String email, Long propertyId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        Property property = propertyRepository.findById(propertyId)
                .orElseThrow(() ->
                        new RuntimeException("Property not found"));

        wishlistRepository.deleteByUserAndProperty(user, property);
    }

    private WishlistResponse convertToResponse(Property property) {

        return new WishlistResponse(
                property.getId(),
                property.getTitle(),
                property.getPrice(),
                property.getLocation(),
                property.getCity(),
                property.getImageUrl()
        );
    }
}
