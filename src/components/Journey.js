import { journey } from "@/data/journey";
import Words from "./Words";

const Journey = () => (
  <section className='gutter section grid gap-10 bg-[#e9e9e6] md:grid-cols-[1fr_1.7fr] md:gap-[5vw]'>
    <div data-reveal>
      <h2 className='text-[clamp(30px,3.6vw,50px)] md:sticky md:top-[12vh]'>
        <Words>Mon parcours</Words>
      </h2>
    </div>
    <ol>
      {journey.map(({ date, title, text }) => (
        <li
          key={title}
          data-reveal
          className='step relative pb-12 pl-8 last:pb-0 md:pb-16'
        >
          <div className='enter grid gap-x-8 gap-y-2 lg:grid-cols-[11rem_1fr]'>
            <p className='text-[26px] font-bold leading-tight tracking-[-0.03em]'>
              {date}
            </p>
            <div>
              <h3 className='text-[20px] font-bold leading-snug lg:pt-[3px]'>
                {title}
              </h3>
              <p className='mt-1 max-w-[46ch]'>{text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Journey;
