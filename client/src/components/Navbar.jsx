import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const location = useLocation();

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    const navLinkClass = (path) => {
        return location.pathname === path
            ? "font-semibold text-black"
            : "text-gray-500";
    };

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    return (
        <div className="bg-white border-b">
            <div className="max-w-7xl mx-auto px-10 py-5 flex items-center justify-between">
                <h1 className="text-2xl font-bold">
                    Task Manager
                </h1>

                <div className="text-center">
                    <h2 className="font-semibold">
                        {user?.name}
                    </h2>

                    <p className="text-sm text-gray-500">
                        {user?.role}
                    </p>
                </div>

                <div className="flex items-center gap-6">
                    <Link
                        to="/dashboard"
                        className={navLinkClass(
                            "/dashboard"
                        )}
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/tasks"
                        className={navLinkClass(
                            "/tasks"
                        )}
                    >
                        Tasks
                    </Link>

                    <Link
                        to="/teams"
                        className={navLinkClass(
                            "/teams"
                        )}
                    >
                        Teams
                    </Link>

                    <button
                        onClick={logout}
                        className="bg-black text-white px-4 py-2 rounded-xl hover:opacity-90 transition"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;