package com.mediline.medicalrecords.service.mapper;

import com.mediline.medicalrecords.entity.MedicalHistory;
import com.mediline.medicalrecords.entity.User;
import com.mediline.medicalrecords.service.dto.MedicalHistoryDTO;

public class MedicalHistoryMapper {
    public static MedicalHistoryDTO toDTO(MedicalHistory entity) {
        MedicalHistoryDTO dto = new MedicalHistoryDTO();
        dto.setId(entity.getId());
        dto.setUserId(entity.getUser().getId());
        dto.setChronicConditions(entity.getChronicConditions());
        dto.setAllergies(entity.getAllergies());
        dto.setPastSurgeries(entity.getPastSurgeries());
        dto.setFamilyHistory(entity.getFamilyHistory());
        dto.setNotes(entity.getNotes());
        return dto;
    }

    public static MedicalHistory toEntity(MedicalHistoryDTO dto, User user) {
        MedicalHistory entity = new MedicalHistory();
        entity.setId(dto.getId());
        entity.setUser(user);
        entity.setChronicConditions(dto.getChronicConditions());
        entity.setAllergies(dto.getAllergies());
        entity.setPastSurgeries(dto.getPastSurgeries());
        entity.setFamilyHistory(dto.getFamilyHistory());
        entity.setNotes(dto.getNotes());
        return entity;
    }
}
