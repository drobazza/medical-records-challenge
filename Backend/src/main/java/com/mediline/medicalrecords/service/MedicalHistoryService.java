package com.mediline.medicalrecords.service;

import com.mediline.medicalrecords.entity.MedicalHistory;
import com.mediline.medicalrecords.entity.User;
import com.mediline.medicalrecords.repository.MedicalHistoryRepository;
import com.mediline.medicalrecords.repository.UserRepository;
import com.mediline.medicalrecords.service.dto.MedicalHistoryDTO;
import com.mediline.medicalrecords.service.mapper.MedicalHistoryMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class MedicalHistoryService {

    private final MedicalHistoryRepository repository;
    private final UserRepository userRepository;

    public MedicalHistoryService(MedicalHistoryRepository repository, UserRepository userRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
    }

    public List<MedicalHistoryDTO> findAll() {
        return repository.findAll()
                .stream()
                .map(MedicalHistoryMapper::toDTO)
                .toList();
    }

    public MedicalHistoryDTO findById(Long id) {
        return repository.findById(id)
                .map(MedicalHistoryMapper::toDTO)
                .orElseThrow(() -> new RuntimeException("MedicalHistory not found"));
    }

    public List<MedicalHistoryDTO> findByUserId(Long userId) {
        List<MedicalHistory> histories = repository.findByUserId(userId);


        return histories.stream()
                .map(MedicalHistoryMapper::toDTO)
                .collect(Collectors.toList());
    }

    public MedicalHistoryDTO create(MedicalHistoryDTO dto) {
        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        MedicalHistory entity = MedicalHistoryMapper.toEntity(dto, user);
        return MedicalHistoryMapper.toDTO(repository.save(entity));
    }

    public MedicalHistoryDTO update(Long id, MedicalHistoryDTO dto) {
        MedicalHistory existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("MedicalHistory not found"));

        existing.setChronicConditions(dto.getChronicConditions());
        existing.setAllergies(dto.getAllergies());
        existing.setPastSurgeries(dto.getPastSurgeries());
        existing.setFamilyHistory(dto.getFamilyHistory());
        existing.setNotes(dto.getNotes());

        return MedicalHistoryMapper.toDTO(repository.save(existing));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
