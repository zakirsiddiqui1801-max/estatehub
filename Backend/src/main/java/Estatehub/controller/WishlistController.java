
package Estatehub.controller;

import Estatehub.dto.WishlistResponse;
import Estatehub.service.WishlistService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    // Add property to wishlist
    @PostMapping("/{propertyId}")
    public WishlistResponse addToWishlist(
            Authentication authentication,
            @PathVariable Long propertyId) {

        String email = authentication.getName();

        return wishlistService.addToWishlist(email, propertyId);
    }

    // Get logged-in user's wishlist
    @GetMapping
    public List<WishlistResponse> getWishlist(
            Authentication authentication) {

        String email = authentication.getName();

        return wishlistService.getWishlist(email);
    }

    // Remove property from wishlist
    @DeleteMapping("/{propertyId}")
    public String removeFromWishlist(
            Authentication authentication,
            @PathVariable Long propertyId) {

        String email = authentication.getName();

        wishlistService.removeFromWishlist(email, propertyId);

        return "Property removed from wishlist successfully";
    }
}
