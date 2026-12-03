
package Estatehub.dto;

import java.math.BigDecimal;

public class WishlistResponse {

    private Long propertyId;
    private String title;
    private BigDecimal price;
    private String location;
    private String city;
    private String imageUrl;

    public WishlistResponse() {
    }

    public WishlistResponse(
            Long propertyId,
            String title,
            BigDecimal price,
            String location,
            String city,
            String imageUrl) {

        this.propertyId = propertyId;
        this.title = title;
        this.price = price;
        this.location = location;
        this.city = city;
        this.imageUrl = imageUrl;
    }

    public Long getPropertyId() {
        return propertyId;
    }

    public String getTitle() {
        return title;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public String getLocation() {
        return location;
    }

    public String getCity() {
        return city;
    }

    public String getImageUrl() {
        return imageUrl;
    }
}
