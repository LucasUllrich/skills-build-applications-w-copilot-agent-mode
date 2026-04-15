import ResourceTableCard from './ResourceTableCard';

function Users() {
  return (
    <ResourceTableCard
      title="Users"
      resourcePath="users"
      logPrefix="Users"
      primaryFields={['name', 'username', 'email']}
      secondaryFields={['email', 'team', 'created_at']}
    />
  );
}

export default Users;
