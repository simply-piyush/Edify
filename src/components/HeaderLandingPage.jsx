import edifylogo from '@/assets/logo-w.png';
export function HeaderLandingPage() {
  return (
    <header className="bg-neutral-900 shadow-md sticky top-0 z-10 ">
      <div className="container mx-auto min-w-screen px-4 py-4 flex justify-between items-center">
        <div className='flex gap-5  '> <img className='w-10  ' src={edifylogo} alt="" />
        <h1 className="text-2xl font-bold text-white">Edify</h1></div>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <a href="#features" className="text-white hover:text-white/80">
                Features
              </a>
            </li>
          
            <li>
              <a href="#contact" className="text-white hover:text-white/80">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}   