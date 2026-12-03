
package Estatehub.controller;

import Estatehub.dto.EnquiryRequest;
import Estatehub.dto.EnquiryResponse;
import Estatehub.dto.EnquiryStatusRequest;
import Estatehub.service.EnquiryService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private final EnquiryService enquiryService;

    public EnquiryController(EnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    // User creates enquiry
    @PostMapping
    public EnquiryResponse createEnquiry(
            @RequestBody EnquiryRequest request,
            Authentication authentication) {

        return enquiryService.createEnquiry(
                authentication.getName(), request);
    }

    // User views their own enquiries
    @GetMapping("/my")
    public List<EnquiryResponse> getMyEnquiries(
            Authentication authentication) {

        return enquiryService.getMyEnquiries(
                authentication.getName());
    }

    // Admin views all enquiries
    @GetMapping
    public List<EnquiryResponse> getAllEnquiries() {

        return enquiryService.getAllEnquiries();
    }

    // Admin updates enquiry status
    @PutMapping("/{id}/status")
    public EnquiryResponse updateEnquiryStatus(
            @PathVariable Long id,
            @RequestBody EnquiryStatusRequest request) {

        return enquiryService.updateEnquiryStatus(
                id, request.getStatus());
    }
}
