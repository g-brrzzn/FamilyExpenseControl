using Microsoft.AspNetCore.Mvc;
using ExpenseControl.API.DTOs;
using ExpenseControl.API.Services;

namespace ExpenseControl.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TransacoesController : ControllerBase
    {
        private readonly ITransacaoService _service;

        public TransacoesController(ITransacaoService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var transacoes = await _service.GetAllAsync();
            return Ok(transacoes);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateTransacaoDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            try
            {
                var transacao = await _service.CreateAsync(dto);
                return Ok(transacao);
            }
            catch (ArgumentException ex)
            {
                return NotFound(ex.Message);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { error = ex.Message });
            }
            catch (Exception)
            {
                return StatusCode(500, "Erro interno ao processar a transação.");
            }
        }
    }
}