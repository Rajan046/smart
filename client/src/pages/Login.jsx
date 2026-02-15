import { FaGoogle } from "react-icons/fa";

const Login = () => {
  const handleLogin = () => {
    window.open("http://localhost:5000/auth/google", "_self");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 px-4">
      
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-10 text-center text-white">
        
        {/* Logo / Title */}
        <h1 className="text-3xl font-bold mb-2 tracking-wide">
          Smart<span className="text-indigo-400">Bookmark</span>
        </h1>
        <p className="text-gray-300 text-sm mb-8">
          Sign in to manage and sync your bookmarks securely.
        </p>

        {/* Divider */}
        <div className="flex items-center mb-8">
          <div className="flex-1 h-px bg-white/20"></div>
          <span className="px-4 text-sm text-gray-400">Continue</span>
          <div className="flex-1 h-px bg-white/20"></div>
        </div>

        {/* Google Login Button */}
        <button
          onClick={handleLogin}
          className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 transition duration-300 py-3 rounded-lg font-semibold shadow-lg"
        >
          <FaGoogle />
          Sign in with Google
        </button>

        {/* Small Text */}
        <p className="text-xs text-gray-400 mt-6">
          By signing in, you agree to our Terms & Privacy Policy.
        </p>

      </div>
    </div>
  );
};

export default Login;
