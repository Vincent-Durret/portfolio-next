import ProjectWall from "./ProjectWall";

const Hero = () => (
  <section>
    <div className='gutter grid items-end gap-8 pb-[clamp(28px,4vw,54px)] pt-[clamp(28px,5vw,70px)] md:grid-cols-[1.5fr_1fr]'>
      <h1 className='intro text-[clamp(36px,5vw,72px)]'>
        Vincent Durret, développeur front&#8209;end
      </h1>
      <p className='intro-text max-w-[36ch] text-[19px]'>
        Je travaille chez Apimo, un éditeur de logiciels pour les agences
        immobilières. Je développe en React l&apos;outil qui sert à créer leurs
        sites. Plus bas, vous trouverez aussi des boutiques en ligne, une
        application Shopify et un jeu d&apos;aventure.
      </p>
    </div>
    <ProjectWall />
  </section>
);

export default Hero;
