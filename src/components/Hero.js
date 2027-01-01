import ProjectWall from "./ProjectWall";

const Hero = () => (
  <section>
    <div className='gutter grid items-end gap-8 pb-[clamp(28px,4vw,54px)] pt-[clamp(28px,5vw,70px)] md:grid-cols-[1.5fr_1fr]'>
      <h1 className='text-[clamp(36px,5vw,72px)]'>
        Vincent Durret, développeur front&#8209;end
      </h1>
      <p className='max-w-[36ch] text-[19px]'>
        Chez Apimo, je travaille en React sur le CMS qui sert à créer les sites
        des agences immobilières. Ici, vous trouverez des boutiques, une
        application Shopify et même un jeu d&apos;aventure.
      </p>
    </div>
    <ProjectWall />
  </section>
);

export default Hero;
