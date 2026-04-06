package com.fazenda.gestaogado.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

import java.time.LocalDate;

/**
 * Registro da quantidade de cabeças na fazenda em uma data (último registro = referência atual).
 */
@Entity
@Table(name = "contagem_rebanho")
public class ContagemRebanho {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    private LocalDate dataReferencia;

    @NotNull
    @PositiveOrZero
    private Integer quantidadeCabecas;

    private String observacoes;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getDataReferencia() {
        return dataReferencia;
    }

    public void setDataReferencia(LocalDate dataReferencia) {
        this.dataReferencia = dataReferencia;
    }

    public Integer getQuantidadeCabecas() {
        return quantidadeCabecas;
    }

    public void setQuantidadeCabecas(Integer quantidadeCabecas) {
        this.quantidadeCabecas = quantidadeCabecas;
    }

    public String getObservacoes() {
        return observacoes;
    }

    public void setObservacoes(String observacoes) {
        this.observacoes = observacoes;
    }
}
