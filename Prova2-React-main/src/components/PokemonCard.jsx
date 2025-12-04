// src/components/PokemonCard.jsx
import './PokemonCard.css' // mantém somente o import correto

function PokemonCard({ pokemon }) {
  if (!pokemon) return null;

  // Proteção contra dados indefinidos da API
  const tipos = pokemon.types?.map(t => t.type.name) || [];
  const habilidades = pokemon.abilities?.map(h => h.ability.name) || [];
  const peso = pokemon.weight ? pokemon.weight / 10 : '---';
  const altura = pokemon.height ? pokemon.height / 10 : '---';

  const img =
    pokemon.sprites?.front_default ||
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    null;

  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <h2 className="pokemon-nome">{pokemon.name}</h2>
        <span className="pokemon-id">#{pokemon.id}</span>
      </div>

      <div className="pokemon-imagem-container">
        {img ? (
          <img
            src={img}
            alt={`Imagem do ${pokemon.name}`}
            className="pokemon-imagem"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        ) : (
          <p className="no-image">Imagem não disponível</p>
        )}
      </div>

      <div className="pokemon-info">

        {/* TIPOS */}
        <div className="info-section">
          <h3>Tipos</h3>
          <div className="tipos-container">
            {tipos.map(tipo => (
              <span key={tipo} className={`tipo-badge tipo-${tipo}`}>
                {tipo}
              </span>
            ))}
          </div>
        </div>

        {/* STATS */}
        <div className="info-section">
          <h3>Estatísticas</h3>
          <div className="stats-container">
            {pokemon.stats?.map(stat => (
              <div key={stat.stat.name} className="stat-item">
                <span className="stat-name">{stat.stat.name}:</span>
                <span className="stat-value">{stat.base_stat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* HABILIDADES */}
        <div className="info-section">
          <h3>Habilidades</h3>
          <div className="habilidades-container">
            {habilidades.map(hab => (
              <span key={hab} className="habilidade-badge">
                {hab}
              </span>
            ))}
          </div>
        </div>

        {/* ALTURA E PESO */}
        <div className="info-section">
          <h3>Peso e Altura</h3>
          <div className="peso-altura">
            <p>Peso: {peso} kg</p>
            <p>Altura: {altura} m</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default PokemonCard;
