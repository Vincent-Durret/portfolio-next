import { otherProjects } from "@/data/projects";

const OtherProjects = () => (
  <section className='gutter section grid gap-8 bg-[#e9e9e6] md:grid-cols-[1fr_1.7fr]'>
    <h2 className='text-[clamp(30px,3.6vw,50px)]'>
      J&apos;ai aussi travaillé sur
    </h2>
    <dl className='grid gap-8 sm:grid-cols-2'>
      {otherProjects.map(({ name, description }) => (
        <div key={name}>
          <dt className='mb-1 text-[28px] font-bold leading-tight tracking-[-0.03em]'>
            {name}
          </dt>
          <dd className='max-w-[36ch]'>{description}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default OtherProjects;
