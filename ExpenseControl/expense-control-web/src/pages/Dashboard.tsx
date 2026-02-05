import { useEffect, useState } from 'react';
import { api } from '../services/api'; 
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import clsx from 'clsx';

interface TotaisResponse {
  pessoas: {
    id: number;
    nome: string;
    totalReceitas: number;
    totalDespesas: number;
    saldo: number;
  }[];
  resumoGeral: {
    totalReceitas: number;
    totalDespesas: number;
    saldoLiquido: number;
  };
}

export function Dashboard() {
  const [data, setData] = useState<TotaisResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await api.get('/pessoas/totais');
      setData(response.data);
    } catch (error) {
      console.error("Erro ao carregar totais", error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  if (loading) return <div className="p-8 text-center">Carregando dados...</div>;
  if (!data) return <div className="p-8 text-center text-red-500">Erro ao carregar dados.</div>;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Visão Geral Financeira</h1>

      { }
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-full">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Receitas</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(data.resumoGeral.totalReceitas)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-full">
              <TrendingDown size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Despesas</p>
              <p className="text-2xl font-bold text-red-600">{formatCurrency(data.resumoGeral.totalDespesas)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className={clsx("p-3 rounded-full", data.resumoGeral.saldoLiquido >= 0 ? "bg-blue-100 text-blue-600" : "bg-orange-100 text-orange-600")}>
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Saldo Líquido</p>
              <p className={clsx("text-2xl font-bold", data.resumoGeral.saldoLiquido >= 0 ? "text-blue-600" : "text-orange-600")}>
                {formatCurrency(data.resumoGeral.saldoLiquido)}
              </p>
            </div>
          </div>
        </div>
      </div>

      { }
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-800">Detalhamento por Pessoa</h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
            <tr>
              <th className="px-6 py-3 font-medium">Nome</th>
              <th className="px-6 py-3 font-medium text-right text-green-600">Receitas</th>
              <th className="px-6 py-3 font-medium text-right text-red-600">Despesas</th>
              <th className="px-6 py-3 font-medium text-right">Saldo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.pessoas.map((pessoa) => (
              <tr key={pessoa.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-800">{pessoa.nome}</td>
                <td className="px-6 py-4 text-right text-green-600">{formatCurrency(pessoa.totalReceitas)}</td>
                <td className="px-6 py-4 text-right text-red-600">{formatCurrency(pessoa.totalDespesas)}</td>
                <td className={clsx("px-6 py-4 text-right font-bold", pessoa.saldo >= 0 ? "text-blue-600" : "text-red-500")}>
                  {formatCurrency(pessoa.saldo)}
                </td>
              </tr>
            ))}
            {data.pessoas.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                  Nenhuma pessoa cadastrada ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}