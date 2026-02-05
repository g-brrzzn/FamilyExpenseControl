import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:5123/api', 
});

export const getTotais = async () => {
  const response = await api.get('/pessoas/totais');
  return response.data; 
};

export const createPessoa = async (data: { nome: string; idade: number }) => {
  return await api.post('/pessoas', data);
};

export const deletePessoa = async (id: number) => {
  return await api.delete(`/pessoas/${id}`);
};

export const getCategorias = async () => {
  const response = await api.get('/categorias');
  return response.data;
};

export const createCategoria = async (data: { descricao: string; finalidade: number }) => {
  return await api.post('/categorias', data);
};

export const getTransacoes = async () => {
  const response = await api.get('/transacoes');
  return response.data;
};

export const createTransacao = async (data: { 
  descricao: string; 
  valor: number; 
  tipo: number; 
  pessoaId: number; 
  categoriaId: number 
}) => {
  return await api.post('/transacoes', data);
};