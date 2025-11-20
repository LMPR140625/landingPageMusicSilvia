import AnchorLink from 'react-anchor-link-smooth-scroll';

const Navbar = () => {


    return(
        <nav class="bg-gray-300 fixed w-full z-20 top-0 start-0 border-b shadow-blue-100 shadow-2xl">
            <div class="max-w-7xl flex flex-wrap items-center md:justify-between ssm:justify-start ssm:px-5 mx-auto p-4">
                <a  class="flex items-center space-x-3 rtl:space-x-reverse">
                    <img src="src/assets/blackguitar.png" class="h-11" />
                    <span class="self-center text-xl text-violet-700  font-extrabold  whitespace-nowrap">Cuerdas Musicales</span>
                </a>
                <button data-collapse-toggle="navbar-default" type="button" class="inline-flex items-center 
                p-2 w-10 h-10 justify-center text-sm text-body rounded-base ssm:hiden md:hidden
                 hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2
                  focus:ring-neutral-tertiary " aria-controls="navbar-default" aria-expanded="false">
                    <span class="sr-only">Open main menu</span>
                    <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h14"/></svg>
                </button>
                <div class="hidden w-full ssm:bloc  md:block md:w-auto" id="navbar-default">
                <ul class="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-gray-300">
                    <li>
                    <AnchorLink href="#home" class="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary  md:border-0 md:hover:text-violet-700 md:p-0 md:dark:hover:bg-transparent"  aria-current="page">Inicio</AnchorLink>
                    </li>
                    <li>
                    <AnchorLink href="#about" class="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary  md:border-0 md:hover:text-violet-700 md:p-0 md:dark:hover:bg-transparent">Conocenos</AnchorLink>
                    </li>
                    <li>
                    <AnchorLink href="#services" class="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:border-0 md:hover:text-violet-700 md:p-0 md:dark:hover:bg-transparent">Productos</AnchorLink>
                    </li>
                    <li>
                    <AnchorLink href="#location" class="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary  md:border-0 md:hover:text-violet-700 md:p-0 md:dark:hover:bg-transparent">Contacto</AnchorLink>
                    </li>
                </ul>
                </div>
            </div>
            </nav>
    )
}

export default Navbar;