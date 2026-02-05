using System.ComponentModel.DataAnnotations;
using ExpenseControl.API.Domain;

namespace ExpenseControl.API.DTOs
{
    public class CreateTransacaoDto
    {
        [Required]
        [StringLength(400)]
        public string Descricao { get; set; } = string.Empty;

        [Required]
        [Range(0.01, double.MaxValue, ErrorMessage = "O valor deve ser positivo.")]
        public decimal Valor { get; set; }

        [Required]
        public TipoTransacao Tipo { get; set; } // 0=Despesa, 1=Receita

        [Required]
        public int PessoaId { get; set; }

        [Required]
        public int CategoriaId { get; set; }
    }

    public class TransacaoResultDto
    {
        public int Id { get; set; }
        public string Descricao { get; set; } = string.Empty;
        public decimal Valor { get; set; }
        public string Tipo { get; set; } = string.Empty;
        public string NomePessoa { get; set; } = string.Empty;
        public string NomeCategoria { get; set; } = string.Empty;
    }
}