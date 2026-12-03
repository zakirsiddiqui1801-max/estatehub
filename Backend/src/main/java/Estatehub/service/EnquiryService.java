
package Estatehub.service;

import Estatehub.dto.EnquiryRequest;
import Estatehub.dto.EnquiryResponse;
import Estatehub.entity.Enquiry;
import Estatehub.entity.Property;
import Estatehub.entity.User;
import Estatehub.enums.EnquiryStatus;
import Estatehub.repository.EnquiryRepository;
import Estatehub.repository.PropertyRepository;
import Estatehub.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EnquiryService {

    private final EnquiryRepository enquiryRepository;
    private final UserRepository userRepository;
    private final PropertyRepository propertyRepository;

    public EnquiryService(
            EnquiryRepository enquiryRepository,
            UserRepository userRepository,
            PropertyRepository propertyRepository) {

        this.enquiryRepository = enquiryRepository;
        this.userRepository = userRepository;
        this.propertyRepository = propertyRepository;
    }

    // User creates enquiry
    @Transactional
    public EnquiryResponse createEnquiry(
            String email, EnquiryRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Property property = propertyRepository.findById(
                        request.getPropertyId())
                .orElseThrow(() ->
                        new RuntimeException("Property not found"));

        if (request.getMessage() == null ||
                request.getMessage().isBlank()) {
            throw new IllegalArgumentException(
                    "Enquiry message is required");
        }

        Enquiry enquiry = new Enquiry();
        enquiry.setUser(user);
        enquiry.setProperty(property);
        enquiry.setMessage(request.getMessage());
        enquiry.setPhone(request.getPhone());

        Enquiry saved = enquiryRepository.save(enquiry);

        return convertToResponse(saved);
    }

    // User views their own enquiries
    @Transactional(readOnly = true)
    public List<EnquiryResponse> getMyEnquiries(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return enquiryRepository
                .findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Admin views all enquiries
    @Transactional(readOnly = true)
    public List<EnquiryResponse> getAllEnquiries() {

        return enquiryRepository
                .findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Admin updates enquiry status
    @Transactional
    public EnquiryResponse updateEnquiryStatus(
            Long enquiryId, EnquiryStatus status) {

        if (status == null) {
            throw new IllegalArgumentException(
                    "Enquiry status is required");
        }

        Enquiry enquiry = enquiryRepository.findById(enquiryId)
                .orElseThrow(() ->
                        new RuntimeException("Enquiry not found"));

        enquiry.setStatus(status);

        Enquiry updated = enquiryRepository.save(enquiry);

        return convertToResponse(updated);
    }

    // Convert Entity into Response DTO
    private EnquiryResponse convertToResponse(Enquiry enquiry) {

        return new EnquiryResponse(
                enquiry.getId(),
                enquiry.getProperty().getId(),
                enquiry.getProperty().getTitle(),
                enquiry.getUser().getFullName(),
                enquiry.getUser().getEmail(),
                enquiry.getMessage(),
                enquiry.getPhone(),
                enquiry.getCreatedAt(),
                enquiry.getStatus()
        );
    }
}
