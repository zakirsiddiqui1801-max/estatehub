
package Estatehub.dto;

import Estatehub.enums.EnquiryStatus;
import java.time.LocalDateTime;

public class EnquiryResponse {

    private Long enquiryId;
    private Long propertyId;
    private String propertyTitle;
    private String customerName;
    private String customerEmail;
    private String message;
    private String phone;
    private LocalDateTime createdAt;
    private EnquiryStatus status;

    public EnquiryResponse(
            Long enquiryId,
            Long propertyId,
            String propertyTitle,
            String customerName,
            String customerEmail,
            String message,
            String phone,
            LocalDateTime createdAt,
            EnquiryStatus status) {

        this.enquiryId = enquiryId;
        this.propertyId = propertyId;
        this.propertyTitle = propertyTitle;
        this.customerName = customerName;
        this.customerEmail = customerEmail;
        this.message = message;
        this.phone = phone;
        this.createdAt = createdAt;
        this.status = status;
    }

    public Long getEnquiryId() {
        return enquiryId;
    }

    public Long getPropertyId() {
        return propertyId;
    }

    public String getPropertyTitle() {
        return propertyTitle;
    }

    public String getCustomerName() {
        return customerName;
    }

    public String getCustomerEmail() {
        return customerEmail;
    }

    public String getMessage() {
        return message;
    }

    public String getPhone() {
        return phone;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public EnquiryStatus getStatus() {
        return status;
    }
}
