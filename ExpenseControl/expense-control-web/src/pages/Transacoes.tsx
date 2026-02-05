import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { api, createTransacao, getCategorias, getTransacoes } from '../services/api';
import { Wallet, Plus, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import type { Categoria, Pessoa, Transacao } from '../types';
import clsx from 'clsx';

interface CreateTransacaoForm {
  descricao: string;
  valor: number;
  tipo: string; // "0" ou "1"
  pessoaId: string;
  categoriaId: string;
}

export function Transacoes() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<CreateTransacaoForm>();

  const selectedPessoaId = watch('pessoaId');
  const selectedTipo = watch('tipo');

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [transacoesData, categoriasData, pessoasResponse] = await Promise.all([
        getTransacoes(),
        getCategorias(),
        api.get('/pessoas/totais') 
      ]);
      
      setTransacoes(transacoesData);
      setCategorias(categoriasData);
      setPessoas(pessoasResponse.data.pessoas);
    } catch (error) {
      console.error(error);
    }
  };

  // REGRA 1: Validação de Menor de Idade
  const selectedPessoa = pessoas.find(p => p.id === Number(selectedPessoaId));
  const isMenorDeIdade = selectedPessoa ? selectedPessoa.idade < 18 : false;

  useEffect(() => {
    if (isMenorDeIdade) {
      // Se for menor, força Despesa (0)
      setValue('tipo', '0');
    }
  }, [isMenorDeIdade, setValue]);

  // REGRA 2: Filtro de Categorias baseado no Tipo
  const categoriasFiltradas = categorias.filter(cat => {
    if (!selectedTipo) return true;
    const tipoNum = Number(selectedTipo); // 0=Despesa, 1=Receita
    
    // Se Categoria é "Ambas" (2), aceita tudo.
    if (cat.finalidade === 2) return true;
    
    // Se não, tem que ser igual ao tipo selecionado
    return cat.finalidade === tipoNum;
  });

  const onSubmit = async (data: CreateTransacaoForm) => {
    setLoading(true);
    try {
      await createTransacao({
        descricao: data.descricao,
        valor: Number(data.valor),
        tipo: Number(data.tipo),
        pessoaId: Number(data.pessoaId),
        categoriaId: Number(data.categoriaId)
      });
      reset();
      const newData = await getTransacoes();
      setTransacoes(newData);
    } catch (error: any) {
      // Exibe erro vindo do backend (Ex: Regra de negócio violada)
      const msg = error.response?.data?.error || "Erro ao criar transação";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      { }
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Plus size={20} className="text-blue-600" /> Nova Transação
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pessoa</label>
            <select 
              {...register('pessoaId', { required: "Selecione uma pessoa" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="">Selecione...</option>
              {pessoas.map(p => (
                <option key={p.id} value={p.id}>{p.nome} ({p.idade} anos)</option>
              ))}
            </select>
            {isMenorDeIdade && <span className="text-xs text-orange-600 font-medium block mt-1">⚠️ Menor de idade: Apenas despesas permitidas.</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
            <div className="grid grid-cols-2 gap-2">
              <label className={clsx(
                "border rounded-md py-2 text-center cursor-pointer transition-colors",
                selectedTipo === '0' ? "bg-red-50 border-red-500 text-red-700" : "hover:bg-gray-50"
              )}>
                <input type="radio" value="0" {...register('tipo', { required: true })} className="hidden" />
                Despesa
              </label>
              
              <label className={clsx(
                "border rounded-md py-2 text-center cursor-pointer transition-colors",
                selectedTipo === '1' ? "bg-green-50 border-green-500 text-green-700" : "hover:bg-gray-50",
                isMenorDeIdade && "opacity-50 cursor-not-allowed bg-gray-100"
              )}>
                <input type="radio" value="1" {...register('tipo', { required: true })} disabled={isMenorDeIdade} className="hidden" />
                Receita
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
            <select 
              {...register('categoriaId', { required: "Selecione uma categoria" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="">Selecione...</option>
              {categoriasFiltradas.map(c => (
                <option key={c.id} value={c.id}>{c.descricao}</option>
              ))}
            </select>
            {categoriasFiltradas.length === 0 && selectedTipo && (
              <span className="text-xs text-red-500 mt-1">Nenhuma categoria compatível com o tipo selecionado.</span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
            <input 
              {...register('descricao', { required: true, maxLength: 400 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="Ex: Pagamento Aluguel"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Valor (R$)</label>
            <input 
              type="number" step="0.01"
              {...register('valor', { required: true, min: 0.01 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="0,00"
            />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
            {loading ? 'Processando...' : 'Registrar Transação'}
          </button>
        </form>
      </div>

      { }
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-lg font-bold text-gray-800">Histórico de Transações</h2>
        <div className="grid gap-3">
          {transacoes.map(t => (
            <div key={t.id} className="bg-white p-4 rounded-lg border border-gray-200 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className={clsx("p-3 rounded-full", t.tipo === "Receita" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600")}>
                  {t.tipo === "Receita" ? <ArrowUpCircle size={24} /> : <ArrowDownCircle size={24} />}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{t.descricao}</h3>
                  <div className="text-sm text-gray-500 flex gap-2">
                    <span>{t.nomePessoa}</span> • 
                    <span className="bg-gray-100 px-2 rounded text-xs py-0.5 flex items-center">{t.nomeCategoria}</span>
                  </div>
                </div>
              </div>
              <div className={clsx("font-bold text-lg", t.tipo === "Receita" ? "text-green-600" : "text-red-600")}>
                {t.tipo === "Receita" ? "+" : "-"} R$ {t.valor.toFixed(2)}
              </div>
            </div>
          ))}
          {transacoes.length === 0 && <div className="text-center py-10 text-gray-400">Nenhuma transação registrada.</div>}
        </div>
      </div>
    </div>
  );
}