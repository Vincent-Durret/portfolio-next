import { journey } from "@/data/journey";

const Journey = () => (
  <section className='gutter section bg-[#e9e9e6]'>
    <h2 className='mb-10 text-[clamp(30px,3.6vw,50px)]'>Mon parcours</h2>
    <ol className='grid lg:grid-cols-6'>
      {journey.map(({ date, title, text }) => (
        <li
          key={title}
          className='relative border-l-2 border-ink pb-9 pl-6 before:absolute before:-left-[8px] before:top-1.5 before:h-3.5 before:w-3.5 before:rounded-full before:bg-ink last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-5 lg:pt-7 lg:before:-top-[8px] lg:before:left-0'
        >
          <p className='text-[26px] font-bold leading-tight tracking-[-0.03em]'>
            {date}
          </p>
          <h3 className='mt-2 font-bold'>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default Journey;
