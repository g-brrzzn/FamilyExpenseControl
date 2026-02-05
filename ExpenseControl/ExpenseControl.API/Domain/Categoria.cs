using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace ExpenseControl.API.Domain
{
    public class Categoria
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(400)]
        public string Descricao { get; set; } = string.Empty;

        [Required]
        public FinalidadeCategoria Finalidade { get; set; }

        [JsonIgnore] 
        public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
    }
}