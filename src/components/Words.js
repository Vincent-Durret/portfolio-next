// Découpe un titre en mots qui montent chacun derrière un masque.
// `start` décale le départ par rapport aux autres éléments du bloc.
const Words = ({ children, start = 0 }) =>
  children.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className='mask'>
        <span className='word' style={{ "--i": start + i }}>
          {word}
        </span>
      </span>
    </span>
  ));

export default Words;
