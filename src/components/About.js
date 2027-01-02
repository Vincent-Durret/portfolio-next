import Image from "next/image";
import Words from "./Words";
import { skills } from "@/data/skills";
import portrait from "../../public/images/vincent-durret.webp";

const About = () => (
  <section
    id='a-propos'
    data-reveal
    className='gutter section grid items-center gap-[5vw] md:grid-cols-[1fr_1.6fr]'
  >
    <Image
      src={portrait}
      alt='Vincent Durret'
      sizes='(min-width: 768px) 35vw, 90vw'
      className='enter-screen w-full rounded-[10px]'
    />
    <div>
      <h2 className='mb-5 text-[clamp(30px,3.6vw,50px)]'>
        <Words>{"J'ai appris seul, puis j'en ai fait mon métier"}</Words>
      </h2>
      <div className='enter' style={{ "--i": 4 }}>
        <p className='max-w-[56ch]'>
          J&apos;ai commencé par un petit jeu en Python, puis une application de
          stock pour une entreprise de terrasses. Ensuite, j&apos;ai créé des
          boutiques en ligne dont je faisais tout, du design jusqu&apos;aux
          photos des produits. Depuis mars 2024, je travaille chez Apimo.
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
    </div>
  </section>
);

export default About;
