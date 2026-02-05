using Microsoft.EntityFrameworkCore;
using ExpenseControl.API.Data;
using ExpenseControl.API.Domain;
using ExpenseControl.API.DTOs;

namespace ExpenseControl.API.Services
{
    public class TransacaoService : ITransacaoService
    {
        private readonly AppDbContext _context;

        public TransacaoService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<TransacaoResultDto>> GetAllAsync()
        {
            return await _context.Transacoes
                .Include(t => t.Pessoa)
                .Include(t => t.Categoria)
                .Select(t => new TransacaoResultDto
                {
                    Id = t.Id,
                    Descricao = t.Descricao,
                    Valor = t.Valor,
                    Tipo = t.Tipo == TipoTransacao.Receita ? "Receita" : "Despesa",
                    NomePessoa = t.Pessoa != null ? t.Pessoa.Nome : "Desconhecido",
                    NomeCategoria = t.Categoria != null ? t.Categoria.Descricao : "Sem Categoria"
                })
                .ToListAsync();
        }

        public async Task<Transacao> CreateAsync(CreateTransacaoDto dto)
        {
            // 1. Validar Existência (Fail Fast)
            var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId);
            if (pessoa == null) 
                throw new ArgumentException("Pessoa não encontrada.");

            var categoria = await _context.Categorias.FindAsync(dto.CategoriaId);
            if (categoria == null) 
                throw new ArgumentException("Categoria não encontrada.");

            // 2. REGRA DE NEGÓCIO: Menor de Idade
            if (pessoa.Idade < 18 && dto.Tipo == TipoTransacao.Receita)
            {
                throw new InvalidOperationException("Menores de idade não podem registrar Receitas, apenas Despesas.");
            }

            // 3. REGRA DE NEGÓCIO: Tipo da Categoria vs Tipo da Transação
            // Se Transação é Despesa, Categoria deve ser Despesa ou Ambas.
            // Se Transação é Receita, Categoria deve ser Receita ou Ambas.
            
            bool matchInvalido = false;

            if (dto.Tipo == TipoTransacao.Despesa && categoria.Finalidade == FinalidadeCategoria.Receita)
                matchInvalido = true;

            if (dto.Tipo == TipoTransacao.Receita && categoria.Finalidade == FinalidadeCategoria.Despesa)
                matchInvalido = true;

            if (matchInvalido)
            {
                throw new InvalidOperationException($"A categoria '{categoria.Descricao}' não aceita transações do tipo {dto.Tipo}.");
            }

            // 4. Tudo certo? Salva.
            var transacao = new Transacao
            {
                Descricao = dto.Descricao,
                Valor = dto.Valor,
                Tipo = dto.Tipo,
                PessoaId = dto.PessoaId,
                CategoriaId = dto.CategoriaId
            };

            _context.Transacoes.Add(transacao);
            await _context.SaveChangesAsync();

            return transacao;
        }
    }
}