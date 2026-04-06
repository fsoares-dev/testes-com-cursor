package com.fazenda.gestaogado.controller;

import com.fazenda.gestaogado.model.Alimentacao;
import com.fazenda.gestaogado.repository.AlimentacaoRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alimentacoes")
public class AlimentacaoController {

    private final AlimentacaoRepository repository;

    public AlimentacaoController(AlimentacaoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Alimentacao> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Alimentacao> buscar(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Alimentacao> criar(@Valid @RequestBody Alimentacao body) {
        body.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(body));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Alimentacao> atualizar(@PathVariable Long id, @Valid @RequestBody Alimentacao body) {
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
