import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary dark:bg-slate-900 text-primary-foreground dark:text-gray-300 py-12 border-t border-gray-200 dark:border-slate-700">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">OfertaClick</h3>
            <p className="text-sm opacity-90">
              A plataforma mais confiável para encontrar as melhores ofertas e produtos afiliados.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categorias</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Eletrônicos</a></li>
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Informática</a></li>
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Casa</a></li>
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Moda</a></li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Links Úteis</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Sobre Nós</a></li>
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Contato</a></li>
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Política de Privacidade</a></li>
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Termos de Uso</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Redes Sociais</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Facebook</a></li>
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Instagram</a></li>
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">Twitter</a></li>
              <li><a href="#" className="opacity-90 hover:opacity-100 transition-opacity">WhatsApp</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-90">
            <p>&copy; {currentYear} OfertaClick. Todos os direitos reservados.</p>
            <p>Desenvolvido com ❤️ para afiliados</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
