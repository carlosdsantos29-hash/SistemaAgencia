using Microsoft.AspNetCore.Mvc;

namespace Agencia.Controllers
{
    public class AgenciaController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
