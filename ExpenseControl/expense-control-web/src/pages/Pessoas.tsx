import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { api } from '../services/api';
import { Trash2, Plus, User, Pencil, Save, X } from 'lucide-react';
import { toast } from 'sonner';

interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

interface CreatePessoaForm {
  nome: string;
  idade: number;
}

export function Pessoas() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null); 
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<CreatePessoaForm>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPessoas();
  }, []);

  const loadPessoas = async () => {
    try {
      const response = await api.get('/pessoas/totais');
      setPessoas(response.data.pessoas);
    } catch (error) {
      toast.error("Erro ao carregar lista de pessoas.");
    }
  };

  const onSubmit = async (data: CreatePessoaForm) => {
    setLoading(true);
    try {
      if (editingId) {
        await api.put(`/pessoas/${editingId}`, data);
        toast.success("Pessoa atualizada com sucesso!");
        setEditingId(null);
      } else {
        await api.post('/pessoas', data);
        toast.success("Pessoa cadastrada com sucesso!");
      }
      reset();
      await loadPessoas();
    } catch (error) {
      toast.error("Erro ao salvar dados.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (pessoa: Pessoa) => {
    setEditingId(pessoa.id);
    setValue('nome', pessoa.nome);
    setValue('idade', pessoa.idade);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    reset();
  };

  const handleDelete = async (id: number) => {

    if (!confirm("Tem certeza? Isso apagará todas as transações desta pessoa.")) return;
    
    try {
      await api.delete(`/pessoas/${id}`);
      setPessoas(prev => prev.filter(p => p.id !== id));
      toast.success("Pessoa removida.");
    } catch (error) {
      toast.error("Erro ao deletar.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      { }
      <div className={`p-6 rounded-xl shadow-sm border h-fit transition-colors ${editingId ? 'bg-yellow-50 border-yellow-200' : 'bg-white border-gray-200'}`}>
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          {editingId ? (
            <><Pencil size={20} className="text-yellow-600" /> Editar Pessoa</>
          ) : (
            <><Plus size={20} className="text-blue-600" /> Nova Pessoa</>
          )}
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
            <input 
              {...register('nome', { required: "Nome é obrigatório", maxLength: 200 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              placeholder="Ex: João Silva"
            />
            {errors.nome && <span className="text-red-500 text-xs">{errors.nome.message}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Idade</label>
            <input 
              type="number"
              {...register('idade', { required: "Idade obrigatória", min: 0, max: 150 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              placeholder="Ex: 25"
            />
            {errors.idade && <span className="text-red-500 text-xs">{errors.idade.message}</span>}
          </div>

          <div className="flex gap-2">
            <button 
              type="submit" 
              disabled={loading}
              className={`flex-1 py-2 px-4 rounded-md text-white font-medium transition-colors flex items-center justify-center gap-2
                ${editingId ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-blue-600 hover:bg-blue-700'} 
                disabled:opacity-50`}
            >
              {loading ? 'Salvando...' : (editingId ? <><Save size={18}/> Salvar</> : 'Cadastrar')}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                title="Cancelar Edição"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </form>
      </div>

      { }
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-lg font-bold text-gray-800">Pessoas Cadastradas</h2>
        
        <div className="grid gap-4">
          {pessoas.map(pessoa => (
            <div key={pessoa.id} className={`bg-white p-4 rounded-lg border flex justify-between items-center shadow-sm hover:shadow-md transition-all ${editingId === pessoa.id ? 'border-yellow-400 ring-1 ring-yellow-400' : 'border-gray-200'}`}>
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                  <User size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{pessoa.nome}</h3>
                  <p className="text-sm text-gray-500">{pessoa.idade} anos</p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={() => handleEdit(pessoa)}
                  className="text-blue-500 hover:text-blue-700 p-2 hover:bg-blue-50 rounded-md transition-colors"
                  title="Editar"
                >
                  <Pencil size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(pessoa.id)}
                  className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-md transition-colors"
                  title="Excluir"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}