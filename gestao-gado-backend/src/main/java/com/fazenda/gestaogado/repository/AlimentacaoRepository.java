package com.fazenda.gestaogado.repository;

import com.fazenda.gestaogado.model.Alimentacao;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AlimentacaoRepository extends JpaRepository<Alimentacao, Long> {
}
