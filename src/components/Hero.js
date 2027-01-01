import ProjectWall from "./ProjectWall";

const Hero = () => (
  <section>
    <div className='gutter grid items-end gap-8 pb-[clamp(28px,4vw,54px)] pt-[clamp(28px,5vw,70px)] md:grid-cols-[1.5fr_1fr]'>
      <h1 className='text-[clamp(36px,5vw,72px)]'>
        Développeur front&#8209;end, sites, applications et jeux
      </h1>
      <p className='max-w-[36ch] text-[19px]'>
        Chez Apimo, je développe en React l&apos;outil qui sert à créer les
        sites des agences immobilières. À côté, je crée des sites, une
        application Shopify et un jeu.
      </p>
    </div>
    <ProjectWall />
  </section>
);

export default Hero;
