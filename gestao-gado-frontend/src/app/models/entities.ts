export interface Alimentacao {
  id?: number;
  data: string;
  tipoAlimento: string;
  quantidadeKg: number;
  observacoes?: string | null;
}

export interface Vacina {
  id?: number;
  nome: string;
  dataAplicacao: string;
  fabricante?: string | null;
  lote?: string | null;
  observacoes?: string | null;
}

export interface GestacaoEspecial {
  id?: number;
  identificacaoAnimal: string;
  dataInicioGestacao: string;
  dataPrevistaParto?: string | null;
  cuidadosEspeciais?: string | null;
}

export interface ContagemRebanho {
  id?: number;
  dataReferencia: string;
  quantidadeCabecas: number;
  observacoes?: string | null;
}
