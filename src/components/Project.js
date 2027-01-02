import ProjectScreen from "./ProjectScreen";
import Words from "./Words";

const Project = ({ project }) => {
  const {
    id,
    name,
    type,
    tools,
    role,
    description,
    image,
    site,
    siteLabel,
    code,
  } = project;

  return (
    <article
      id={id}
      data-reveal
      className='gutter grid items-center gap-[5vw] py-[clamp(44px,7vw,100px)] md:grid-cols-[1fr_1.7fr]'
      style={{ background: project.background, color: project.color }}
    >
      <div>
        <h2 className='mb-4 text-[clamp(34px,4.4vw,62px)]'>
          <Words>{name}</Words>
        </h2>
        <div className='enter' style={{ "--i": 2 }}>
          <p className='mb-3'>
            <strong>{type}</strong>, {tools}
          </p>
          <p className='mb-3 max-w-[42ch]'>{description}</p>
          {role && (
            <p className='mb-3 max-w-[42ch]'>
              <strong>Mon rôle :</strong> {role}
            </p>
          )}
          {site && (
            <a href={site} className='link inline-block py-2'>
              {siteLabel || "Visiter le site"}
              <span className='sr-only'> {name}</span>
            </a>
          )}
          {code && (
            <a href={code} className='link inline-block py-2'>
              Voir le code<span className='sr-only'> de {name}</span>
            </a>
          )}
        </div>
      </div>
      <ProjectScreen image={image} name={name} />
    </article>
  );
};

export default Project;
