using ExpenseControl.API.DTOs;
using ExpenseControl.API.Domain;

namespace ExpenseControl.API.Services
{
    public interface IPessoaService
    {
        Task<IEnumerable<PessoaTotaisDto>> GetTotaisAsync();
        Task<Pessoa> CreateAsync(CreatePessoaDto dto);
        Task<Pessoa?> UpdateAsync(int id, CreatePessoaDto dto); 
        Task<bool> DeleteAsync(int id);
        Task<Pessoa?> GetByIdAsync(int id);
    }

    public interface ITransacaoService
    {
        Task<IEnumerable<TransacaoResultDto>> GetAllAsync();
        Task<Transacao> CreateAsync(CreateTransacaoDto dto);
    }

    public interface ICategoriaService
    {
        Task<IEnumerable<Categoria>> GetAllAsync();
        Task<IEnumerable<CategoriaTotaisDto>> GetTotaisAsync(); 
        Task<Categoria> CreateAsync(CreateCategoriaDto dto);
    }
}