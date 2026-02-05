export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface PessoaTotais extends Pessoa {
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface ResumoGeral {
  pessoas: PessoaTotais[];
  resumoGeral: {
    totalReceitas: number;
    totalDespesas: number;
    saldoLiquido: number;
  }
}

export interface Categoria {
  id: number;
  descricao: string;
  finalidade: 0 | 1 | 2; // 0: Despesa, 1: Receita, 2: Ambas
  finalidadeDescricao?: string;
}

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: string; // "Receita" | "Despesa"
  nomePessoa: string;
  nomeCategoria: string;
}