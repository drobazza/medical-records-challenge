package com.mediline.medicalrecords.repository;

import com.mediline.medicalrecords.entity.MedicalHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MedicalHistoryRepository extends JpaRepository<MedicalHistory, Long> {

    Optional<MedicalHistory> findByUserId(Long userId);
}
