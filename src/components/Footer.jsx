export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contato" className="w-full bg-white py-10 max-sm:pt-0">
            <div className="max-w-[1224px] mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#21243D] text-[14px]">
      {/* Ícones Sociais */}
      <div className="flex justify-center items-center gap-[35px] mb-6">
        <a href="https://www.facebook.com/sandrokbca82" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
          <img src="../public/face.svg" alt="Facebook" className="w-[30px] h-[30px]" />
        </a>
        <a href="https://www.instagram.com/osandrofelipe/" target="_blank" className="hover:opacity-80 transition-opacity">
          <img src="../public/inst.svg" alt="Instagram" className="w-[30px] h-[30px]" />
        </a>
        <a href="https://x.com/osandrofelipe" target="_blank" className="hover:opacity-80 transition-opacity">
          <img src="../public/twt.svg" alt="Twitter" className="w-[30px] h-[30px]" />
        </a>
        <a href="https://www.linkedin.com/in/osandrofelipe/" target="_blank" className="hover:opacity-80 transition-opacity">
          <img src="../public/link.svg" alt="LinkedIn" className="w-[30px] h-[30px]" />
        </a>
      </div>

      {/* Texto de Copyright */}
      <p id="copyright" className="text-[#21243D]">Copyright ©{year} All rights reserved</p>
      </div>
    </footer>
  );
}
