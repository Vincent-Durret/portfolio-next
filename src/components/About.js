import Image from "next/image";
import { skills } from "@/data/skills";
import portrait from "../../public/images/vincent-durret.webp";

const About = () => (
  <section
    id='a-propos'
    className='gutter section grid items-center gap-[5vw] md:grid-cols-[1fr_1.6fr]'
  >
    <Image
      src={portrait}
      alt='Vincent Durret'
      sizes='(min-width: 768px) 35vw, 90vw'
      className='w-full rounded-[10px]'
    />
    <div>
      <h2 className='mb-5 text-[clamp(30px,3.6vw,50px)]'>
        J&apos;ai appris seul, puis j&apos;en ai fait mon métier
      </h2>
      <p className='mb-4 max-w-[56ch]'>
        J&apos;ai débuté avec des projets concrets : une application de stock
        pour une entreprise de terrasses, puis des boutiques en ligne dont je
        faisais tout, du design jusqu&apos;aux photos des produits.
      </p>
      <p className='max-w-[56ch]'>
        Aujourd&apos;hui, je travaille sur le CMS d&apos;Apimo. Son interface
        était entièrement en Symfony. En équipe, nous l&apos;avons passée en
        React.
      </p>
      <dl className='mt-8 grid grid-cols-[110px_1fr] gap-x-5 gap-y-2.5'>
        {skills.map(({ category, items }) => (
          <div key={category} className='contents'>
            <dt className='font-bold'>{category}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
