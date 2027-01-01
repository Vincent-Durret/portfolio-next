const Header = () => (
  <header className='gutter flex items-center justify-between gap-5 py-3 font-medium'>
    <span>Vincent Durret</span>
    <nav aria-label='Navigation principale' className='flex gap-5'>
      <a href='#projets' className='link hidden py-3 sm:block'>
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
