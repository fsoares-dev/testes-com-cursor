package com.fazenda.gestaogado.controller;

import com.fazenda.gestaogado.model.ContagemRebanho;
import com.fazenda.gestaogado.repository.ContagemRebanhoRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contagens-rebanho")
public class ContagemRebanhoController {

    private final ContagemRebanhoRepository repository;

    public ContagemRebanhoController(ContagemRebanhoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<ContagemRebanho> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ContagemRebanho> buscar(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ContagemRebanho> criar(@Valid @RequestBody ContagemRebanho body) {
        body.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(body));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ContagemRebanho> atualizar(@PathVariable Long id, @Valid @RequestBody ContagemRebanho body) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        body.setId(id);
        return ResponseEntity.ok(repository.save(body));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
