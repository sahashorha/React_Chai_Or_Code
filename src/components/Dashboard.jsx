import { useAuth } from "../auth/useAuth";

const Dashboard = () => {
    const auth = useAuth();
    return (
        <div>
            <h1>Welcome {auth.user?.email}</h1>
            <button onClick={auth.logout}>Logout</button>
        </div>
    );
};
export default Dashboard;