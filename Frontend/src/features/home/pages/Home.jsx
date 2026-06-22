import { useAuth } from "../../auth/hooks/useAuth";

const Home = () => {
  const { user, handleLogout } = useAuth();

  return (
    <main>
      <h1>Welcome{user?.username ? `, ${user.username}` : ""}!</h1>
      <button type="button" onClick={handleLogout}>Log out</button>
    </main>
  );
};

export default Home;
