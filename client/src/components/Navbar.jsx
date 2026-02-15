import { Link } from 'react-router-dom';

const Navbar = ({ user }) => {
    const logout = () => {
        window.open("http://localhost:5000/auth/logout", "_self");
    };

    return (
        <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
            <Link to="/" className="text-2xl font-bold">Bookmark App</Link>
            {user && (
                <ul className="flex items-center gap-6">
                    <li className="flex items-center gap-2">
                        <img src={user.profile_picture} alt="avatar" className="w-8 h-8 rounded-full border-2 border-white" />
                        <span className="font-medium hidden sm:block">{user.name}</span>
                    </li>
                    <li
                        className="cursor-pointer bg-indigo-700 hover:bg-indigo-800 px-4 py-2 rounded transition"
                        onClick={logout}
                    >
                        Logout
                    </li>
                </ul>
            )}
        </nav>
    );
};

export default Navbar;
