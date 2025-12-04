// src/App.jsx
import { useState, useEffect, useCallback } from 'react';
import './App.css';
import PokemonCard from './components/PokemonCard.jsx';

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // buscarPokemon encapsulada em useCallback para estabilidade de referência
  const buscarPokemon = useCallback(async (nome) => {
    if (!nome || !nome.trim()) {
      setError('Por favor, digite um nome de Pokémon.');
      setPokemon(null);
      return;
    }

    const nomeTrim = nome.trim().toLowerCase();

    setLoading(true);
    setError(null);

    try {
      // Tenta buscar pelo nome exato
      let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nomeTrim)}`);

      // Se não encontrou pelo nome exato, busca por correspondência parcial na lista
      if (!response.ok) {
        const listResponse = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=1000`);
        if (!listResponse.ok) {
          throw new Error('Erro ao buscar lista de pokémons.');
        }

        const listData = await listResponse.json();
        // usa includes para busca mais leniente
        const pokemonEncontrado = listData.results.find((p) =>
          p.name.toLowerCase().includes(nomeTrim)
        );

        if (!pokemonEncontrado) {
          throw new Error('Pokémon não encontrado!');
        }

        response = await fetch(pokemonEncontrado.url);
        if (!response.ok) {
          throw new Error('Erro ao buscar dados do pokémon.');
        }
      }

      const data = await response.json();
      setPokemon(data);
      console.log('Dados do Pokémon:', data);
    } catch (err) {
      setError(err.message || 'Erro ao buscar pokémon');
      setPokemon(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounce: busca automática 600ms após o usuário parar de digitar.
  // Mantém também a busca por submit (handleSubmit).
  useEffect(() => {
    if (!searchTerm) return;

    const timer = setTimeout(() => {
      buscarPokemon(searchTerm);
    }, 600);

    return () => clearTimeout(timer);
  }, [searchTerm, buscarPokemon]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // busca imediata no submit
    buscarPokemon(searchTerm);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="titulo-principal">🔍 Buscador de Pokémon</h1>
        <p className="subtitulo">Encontre seu Pokémon favorito!</p>
      </header>

      <div className="search-section">
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            className="search-input"
            placeholder="Digite o nome ou iniciais do Pokémon (ex: pika ou pikachu)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </form>
      </div>

      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
        </div>
      )}

      {loading && (
        <div className="loading">
          <p>Carregando pokémon...</p>
        </div>
      )}

      {pokemon && !loading && (
        <PokemonCard pokemon={pokemon} />
      )}

      {!pokemon && !loading && !error && (
        <div className="welcome-message">
          <p>👋 Bem-vindo! Digite o nome de um Pokémon para começar.</p>
        </div>
      )}
    </div>
  );
}

export default App;
