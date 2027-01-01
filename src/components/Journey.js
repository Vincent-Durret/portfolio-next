import { journey } from "@/data/journey";
import Words from "./Words";

const Journey = () => (
  <section data-reveal className='gutter section bg-[#e9e9e6]'>
    <h2 className='mb-10 text-[clamp(30px,3.6vw,50px)]'>
      <Words>Mon parcours</Words>
    </h2>
    <ol className='grid lg:grid-cols-6'>
      {journey.map(({ date, title, text }, i) => (
        <li
          key={title}
          className='step relative pb-9 pl-6 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-5 lg:pt-7'
          style={{ "--i": i * 2 }}
        >
          <div className='enter'>
            <p className='text-[26px] font-bold leading-tight tracking-[-0.03em]'>
              {date}
            </p>
            <h3 className='mt-2 font-bold'>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Journey;
