using System.ComponentModel.DataAnnotations;
using ExpenseControl.API.Domain;

namespace ExpenseControl.API.DTOs
{
    public class CreateCategoriaDto
    {
        [Required]
        [StringLength(400)]
        public string Descricao { get; set; } = string.Empty;

        [Required]
        public FinalidadeCategoria Finalidade { get; set; } // 0=Despesa, 1=Receita, 2=Ambas
    }

    public class CategoriaResultDto
    {
        public int Id { get; set; }
        public string Descricao { get; set; } = string.Empty;
        public string FinalidadeDescricao { get; set; } = string.Empty; 
    }

    public class CategoriaTotaisDto
    {
    public int Id { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public string Finalidade { get; set; } = string.Empty;
    public decimal TotalReceitas { get; set; }
    public decimal TotalDespesas { get; set; }
    public decimal Saldo { get; set; }
    }
}