package com.fazenda.gestaogado.controller;

import com.fazenda.gestaogado.model.GestacaoEspecial;
import com.fazenda.gestaogado.repository.GestacaoEspecialRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/gestacoes-especiais")
public class GestacaoEspecialController {

    private final GestacaoEspecialRepository repository;

    public GestacaoEspecialController(GestacaoEspecialRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<GestacaoEspecial> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<GestacaoEspecial> buscar(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<GestacaoEspecial> criar(@Valid @RequestBody GestacaoEspecial body) {
        body.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(body));
    }

    @PutMapping("/{id}")
    public ResponseEntity<GestacaoEspecial> atualizar(@PathVariable Long id, @Valid @RequestBody GestacaoEspecial body) {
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
