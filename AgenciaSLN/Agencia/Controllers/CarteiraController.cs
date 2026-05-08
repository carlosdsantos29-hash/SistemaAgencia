using Microsoft.AspNetCore.Mvc;

namespace Agencia.Controllers
{
    public class CarteiraController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
