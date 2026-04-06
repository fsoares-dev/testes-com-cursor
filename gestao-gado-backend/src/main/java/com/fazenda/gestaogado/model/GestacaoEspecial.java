package com.fazenda.gestaogado.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

@Entity
@Table(name = "gestacao_especial")
public class GestacaoEspecial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Brinco, nome ou identificação do animal */
    @NotBlank
    private String identificacaoAnimal;

    @NotNull
    private LocalDate dataInicioGestacao;

    private LocalDate dataPrevistaParto;

    @Column(length = 2000)
    private String cuidadosEspeciais;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getIdentificacaoAnimal() {
        return identificacaoAnimal;
    }

    public void setIdentificacaoAnimal(String identificacaoAnimal) {
        this.identificacaoAnimal = identificacaoAnimal;
    }

    public LocalDate getDataInicioGestacao() {
        return dataInicioGestacao;
    }

    public void setDataInicioGestacao(LocalDate dataInicioGestacao) {
        this.dataInicioGestacao = dataInicioGestacao;
    }

    public LocalDate getDataPrevistaParto() {
        return dataPrevistaParto;
    }

    public void setDataPrevistaParto(LocalDate dataPrevistaParto) {
        this.dataPrevistaParto = dataPrevistaParto;
    }

    public String getCuidadosEspeciais() {
        return cuidadosEspeciais;
    }

    public void setCuidadosEspeciais(String cuidadosEspeciais) {
        this.cuidadosEspeciais = cuidadosEspeciais;
    }
}
