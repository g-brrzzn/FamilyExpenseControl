import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { api, createCategoria } from '../services/api';
import { Plus, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { toast } from 'sonner';
import clsx from 'clsx';

interface CategoriaTotais {
  id: number;
  descricao: string;
  finalidade: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

interface ResumoCategorias {
  categorias: CategoriaTotais[];
  resumoGeral: {
    totalReceitas: number;
    totalDespesas: number;
    saldoLiquido: number;
  }
}

interface CreateCategoriaForm {
  descricao: string;
  finalidade: string;
}

export function Categorias() {
  const [data, setData] = useState<ResumoCategorias | null>(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateCategoriaForm>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await api.get('/categorias/totais');
      setData(response.data);
    } catch (error) {
      toast.error("Erro ao carregar categorias.");
    }
  };

  const onSubmit = async (formData: CreateCategoriaForm) => {
    setLoading(true);
    try {
      await createCategoria({
        descricao: formData.descricao,
        finalidade: parseInt(formData.finalidade)
      });
      toast.success("Categoria criada com sucesso!");
      reset();
      await loadData();
    } catch (error) {
      toast.error("Erro ao criar categoria.");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const getFinalidadeBadge = (finalidade: string) => {
    if (finalidade === 'Despesa') return <span className="text-red-600 bg-red-50 px-2 py-1 rounded text-xs border border-red-100">Despesa</span>;
    if (finalidade === 'Receita') return <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs border border-green-100">Receita</span>;
    return <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs border border-blue-100">Ambas</span>;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Formulário */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Plus size={20} className="text-blue-600" /> Nova Categoria
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
            <input 
              {...register('descricao', { required: "Descrição obrigatória", maxLength: 400 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ex: Alimentação"
            />
            {errors.descricao && <span className="text-red-500 text-xs">{errors.descricao.message}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Finalidade</label>
            <select 
              {...register('finalidade', { required: true })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="0">Despesa</option>
              <option value="1">Receita</option>
              <option value="2">Ambas</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-300 font-medium"
          >
            {loading ? 'Salvando...' : 'Cadastrar'}
          </button>
        </form>
      </div>

      { }
      <div className="lg:col-span-2 space-y-6">
        { }
        {data && (
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="text-xs text-gray-500 font-medium uppercase mb-1">Receitas</div>
                    <div className="text-lg font-bold text-green-600 flex items-center gap-1">
                        <TrendingUp size={16} /> {formatCurrency(data.resumoGeral.totalReceitas)}
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="text-xs text-gray-500 font-medium uppercase mb-1">Despesas</div>
                    <div className="text-lg font-bold text-red-600 flex items-center gap-1">
                        <TrendingDown size={16} /> {formatCurrency(data.resumoGeral.totalDespesas)}
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="text-xs text-gray-500 font-medium uppercase mb-1">Líquido</div>
                    <div className={clsx("text-lg font-bold flex items-center gap-1", data.resumoGeral.saldoLiquido >= 0 ? "text-blue-600" : "text-orange-600")}>
                        <DollarSign size={16} /> {formatCurrency(data.resumoGeral.saldoLiquido)}
                    </div>
                </div>
            </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-800">Relatório por Categoria</h2>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
                    <tr>
                    <th className="px-6 py-3 font-medium">Categoria</th>
                    <th className="px-6 py-3 font-medium text-right text-green-600">Entradas</th>
                    <th className="px-6 py-3 font-medium text-right text-red-600">Saídas</th>
                    <th className="px-6 py-3 font-medium text-right">Saldo</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data?.categorias.map((cat) => (
                    <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                            <div className="font-medium text-gray-800">{cat.descricao}</div>
                            <div className="mt-1">{getFinalidadeBadge(cat.finalidade)}</div>
                        </td>
                        <td className="px-6 py-4 text-right text-green-600 font-medium text-sm">
                            {cat.totalReceitas > 0 ? `+ ${formatCurrency(cat.totalReceitas)}` : '-'}
                        </td>
                        <td className="px-6 py-4 text-right text-red-600 font-medium text-sm">
                            {cat.totalDespesas > 0 ? `- ${formatCurrency(cat.totalDespesas)}` : '-'}
                        </td>
                        <td className={clsx("px-6 py-4 text-right font-bold text-sm", cat.saldo >= 0 ? "text-blue-600" : "text-red-500")}>
                            {formatCurrency(cat.saldo)}
                        </td>
                    </tr>
                    ))}
                    {data?.categorias.length === 0 && (
                    <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-gray-400">Nenhuma categoria encontrada.</td>
                    </tr>
                    )}
                </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
}