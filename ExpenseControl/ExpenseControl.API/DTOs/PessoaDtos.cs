using System.ComponentModel.DataAnnotations;

namespace ExpenseControl.API.DTOs
{
    public class CreatePessoaDto
    {
        [Required(ErrorMessage = "O nome é obrigatório.")]
        [StringLength(200, ErrorMessage = "O nome deve ter no máximo 200 caracteres.")]
        public string Nome { get; set; } = string.Empty;

        [Required(ErrorMessage = "A idade é obrigatória.")]
        [Range(0, 150, ErrorMessage = "Insira uma idade válida.")]
        public int Idade { get; set; }
    }

    public class PessoaResultDto
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public int Idade { get; set; }
    }
    
    public class PessoaTotaisDto : PessoaResultDto 
    {
        public decimal TotalReceitas { get; set; }
        public decimal TotalDespesas { get; set; }
        public decimal Saldo { get; set; }
    }
}