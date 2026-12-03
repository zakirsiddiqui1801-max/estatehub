
package Estatehub.repository;

import Estatehub.entity.Enquiry;
import Estatehub.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EnquiryRepository extends JpaRepository<Enquiry, Long> {

    // Logged-in user's enquiries
    List<Enquiry> findByUserOrderByCreatedAtDesc(User user);

    // All enquiries for Admin, newest first
    List<Enquiry> findAllByOrderByCreatedAtDesc();
}
