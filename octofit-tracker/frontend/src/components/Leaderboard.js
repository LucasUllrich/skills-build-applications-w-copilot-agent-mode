import ResourceTableCard from './ResourceTableCard';

function Leaderboard() {
  return (
    <ResourceTableCard
      title="Leaderboard"
      resourcePath="leaderboard"
      logPrefix="Leaderboard"
      primaryFields={['user_name', 'name', 'user']}
      secondaryFields={['score', 'rank', 'team_name']}
    />
  );
}

export default Leaderboard;
