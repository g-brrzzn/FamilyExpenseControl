using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExpenseControl.API.Domain
{
    public class Transacao
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(400)]
        public string Descricao { get; set; } = string.Empty;

        [Required]
        [Column(TypeName = "decimal(18,2)")] 
        public decimal Valor { get; set; }

        [Required]
        public TipoTransacao Tipo { get; set; }

        
        [Required]
        public int PessoaId { get; set; }
        public Pessoa? Pessoa { get; set; } 

        [Required]
        public int CategoriaId { get; set; }
        public Categoria? Categoria { get; set; }
}