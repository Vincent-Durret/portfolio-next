const Header = () => (
  <header className='gutter flex flex-wrap items-center justify-between gap-x-3 py-3 text-[15px] font-medium sm:text-[17px]'>
    <a
      href='#projets'
      className='sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-10 focus:bg-ink focus:px-5 focus:py-3 focus:text-white focus:outline-ink'
    >
      Aller aux projets
    </a>
    <span>Vincent Durret</span>
    <nav aria-label='Navigation principale' className='flex gap-3 sm:gap-5'>
      <a href='#projets' className='link py-3'>
        Projets
      </a>
      <a href='#a-propos' className='link py-3'>
        À propos
      </a>
      <a href='#contact' className='link py-3'>
        Contact
      </a>
    </nav>
  </header>
);

export default Header;
