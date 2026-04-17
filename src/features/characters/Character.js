import React from 'react';
import Card from '../../components/Card';

function Character({ character }) {
  const statusClass = character.status === 'Alive' ? 'status-alive' : 'status-dead';

  return (
    <Card className="character-card">
      <div className="character-image">
        <img src={character.image} alt={character.name} />
      </div>
      <div className="character-body">
        <h2>{character.name}</h2>
        <p className={`character-status ${statusClass}`}>{character.status}</p>
      </div>
    </Card>
  );
}

export default React.memo(Character);
