import Words from "./Words";
import { work } from "@/data/work";

const Work = () => (
  <section
    data-reveal
    className='gutter section grid gap-10 md:grid-cols-[1fr_1.7fr] md:gap-[5vw]'
  >
    <div>
      <h2 className='mb-5 text-[clamp(30px,3.6vw,50px)]'>
        <Words>Mon travail chez Apimo</Words>
      </h2>
      <p className='enter max-w-[34ch]' style={{ "--i": 3 }}>
        <a href='https://www.apimo.com/' className='link'>
          Apimo
        </a>{" "}
        édite des logiciels pour les agences immobilières. J&apos;y suis
        développeur front&#8209;end.
      </p>
    </div>
    <dl className='grid content-start gap-7'>
      {work.map(({ title, text }, i) => (
        <div
          key={title}
          className='enter grid gap-x-8 gap-y-1 lg:grid-cols-[11rem_1fr]'
          style={{ "--i": 3 + i * 2 }}
        >
          <dt className='text-[20px] font-bold leading-snug'>{title}</dt>
          <dd className='max-w-[50ch]'>{text}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Work;
