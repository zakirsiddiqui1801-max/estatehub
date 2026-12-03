
package Estatehub.dto;

import Estatehub.enums.EnquiryStatus;

public class EnquiryStatusRequest {

    private EnquiryStatus status;

    public EnquiryStatus getStatus() {
        return status;
    }

    public void setStatus(EnquiryStatus status) {
        this.status = status;
    }
}
