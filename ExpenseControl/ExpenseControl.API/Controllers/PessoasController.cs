using Microsoft.AspNetCore.Mvc;
using ExpenseControl.API.DTOs;
using ExpenseControl.API.Services;

namespace ExpenseControl.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PessoasController : ControllerBase
    {
        private readonly IPessoaService _service;

        public PessoasController(IPessoaService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreatePessoaDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var pessoa = await _service.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = pessoa.Id }, pessoa);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] CreatePessoaDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var pessoaAtualizada = await _service.UpdateAsync(id, dto);
            
            if (pessoaAtualizada == null) return NotFound("Pessoa não encontrada.");

            return Ok(pessoaAtualizada);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _service.DeleteAsync(id);
            if (!deleted) return NotFound("Pessoa não encontrada.");
            
            return NoContent();
        }

        [HttpGet("totais")]
        public async Task<IActionResult> GetTotais()
        {
            var totais = await _service.GetTotaisAsync();
            
            var totalGeral = new 
            {
                Pessoas = totais,
                ResumoGeral = new 
                {
                    TotalReceitas = totais.Sum(t => t.TotalReceitas),
                    TotalDespesas = totais.Sum(t => t.TotalDespesas),
                    SaldoLiquido = totais.Sum(t => t.Saldo)
                }
            };

            return Ok(totalGeral);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var pessoa = await _service.GetByIdAsync(id);
            if (pessoa == null) return NotFound();
            return Ok(pessoa);
        }
    }
}