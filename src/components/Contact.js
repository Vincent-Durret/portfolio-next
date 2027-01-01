const Contact = () => (
  <footer id='contact' data-reveal className='gutter section bg-ink text-white'>
    <h2 className='text-[17px] font-normal tracking-normal'>Écrivez-moi</h2>
    <p className='enter mb-8 mt-3 text-[clamp(22px,5.4vw,78px)] font-bold leading-tight tracking-[-0.03em]'>
      <a href='mailto:vincent.durret@gmail.com' className='link'>
        vincent.durret@gmail.com
      </a>
    </p>
    <div className='flex gap-6'>
      <a
        href='https://www.linkedin.com/in/vincent-durret-5682a1220/'
        className='link py-2'
      >
        LinkedIn
      </a>
      <a href='https://github.com/Vincent-Durret' className='link py-2'>
        GitHub
      </a>
    </div>
  </footer>
);

export default Contact;
