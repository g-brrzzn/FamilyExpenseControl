using Microsoft.AspNetCore.Mvc;
using ExpenseControl.API.DTOs;
using ExpenseControl.API.Services;

namespace ExpenseControl.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriasController : ControllerBase
    {
        private readonly ICategoriaService _service;

        public CategoriasController(ICategoriaService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var categorias = await _service.GetAllAsync();
            return Ok(categorias);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateCategoriaDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var categoria = await _service.CreateAsync(dto);
            return Ok(categoria);
        }

        [HttpGet("totais")]
        public async Task<IActionResult> GetTotais()
        {
            var totais = await _service.GetTotaisAsync();
            var resultado = new
            {
                Categorias = totais,
                ResumoGeral = new
                {
                    TotalReceitas = totais.Sum(c => c.TotalReceitas),
                    TotalDespesas = totais.Sum(c => c.TotalDespesas),
                    SaldoLiquido = totais.Sum(c => c.Saldo)
                }
            };
            return Ok(resultado);
        }
    }
}