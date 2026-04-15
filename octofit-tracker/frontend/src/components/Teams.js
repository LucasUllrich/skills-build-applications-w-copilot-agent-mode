import ResourceTableCard from './ResourceTableCard';

function Teams() {
  return (
    <ResourceTableCard
      title="Teams"
      resourcePath="teams"
      logPrefix="Teams"
      primaryFields={['name', 'team_name']}
      secondaryFields={['description', 'captain', 'member_count']}
    />
  );
}

export default Teams;
