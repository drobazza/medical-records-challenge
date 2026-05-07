package com.mediline.medicalrecords.controller;


import com.mediline.medicalrecords.service.MedicalHistoryService;
import com.mediline.medicalrecords.service.dto.MedicalHistoryDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/medical-history")
public class MedicalHistoryController {

    private final MedicalHistoryService service;

    public MedicalHistoryController(MedicalHistoryService service) {
        this.service = service;
    }

    @GetMapping
    public List<MedicalHistoryDTO> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public MedicalHistoryDTO getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @GetMapping("/users/{userId}")
    public List<MedicalHistoryDTO> getByUser(@PathVariable Long userId) {
        return service.findByUserId(userId);
    }

    @PostMapping
    public ResponseEntity<MedicalHistoryDTO> create(@RequestBody MedicalHistoryDTO dto) {
        return ResponseEntity.ok(service.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MedicalHistoryDTO> update(
            @PathVariable Long id,
            @RequestBody MedicalHistoryDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
