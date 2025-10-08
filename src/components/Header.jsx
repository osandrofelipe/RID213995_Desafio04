export function Header() {
return (
      <header className="flex justify-end items-center pt-6 pr-24 text-[20px] max-sm:pr-6">
        <nav className="space-x-6">
          <a href="#projetos" className="hover:text-blue-600">
            Projetos
          </a>
          <a href="#blog" className="hover:text-blue-600">
            Blog
          </a>
          <a href="#contato" className="hover:text-blue-600">
            Contato
          </a>
        </nav>
      </header>
);
}