using Microsoft.AspNetCore.Mvc;

namespace Agencia.Controllers
{
    public class FuncionarioController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
