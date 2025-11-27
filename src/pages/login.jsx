import { useState, useContext } from "react";
import { AuthContext } from "../context/authContext"
import { useNavigate } from "react-router-dom";
import {Eye,EyeOff} from "lucide-react"
export default function Login (){
  const { login } = useContext(AuthContext);
  const navigate=useNavigate()
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword,setShowPassword]=useState(false)
  
  const handleClick=()=>{
    setShowPassword((prev)=>!prev);
  }
  const handleLogin =async (e) => {
    e.preventDefault();
    const result=await login(username, password);

    if (result.success) {
    navigate("/");
  } else {
    alert(result.message);
  }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <form
        onSubmit={handleLogin}
        className="
          bg-white w-full 
          max-w-md 
          p-6 sm:p-8 
          shadow-lg 
          rounded-2xl 
          border border-[var(--c3)]
        "
      >
        <h2
          className="text-xl sm:text-2xl font-semibold text-center mb-6"
          style={{ color: "var(--c1)" }}
        >
          Login
        </h2>

        {/* Username */}
        <label
          className="block font-medium mb-1 text-sm sm:text-base"
          style={{ color: "var(--c1)" }}
        >
          Username
        </label>
        <input
          className="
            w-full p-2.5 sm:p-3 
            border-2 border-[var(--c3)] 
            rounded-xl 
            focus:outline-none 
            focus:border-[var(--c1)]
            focus:ring-2 focus:ring-[var(--c1)]
            transition mb-4 text-sm sm:text-base
          "
          name="username"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password */}
        <label
          className="block font-medium mb-1 text-sm sm:text-base"
          style={{ color: "var(--c1)" }}
        >
          Password
        </label>

        <div className="relative">
          <input
            className="
              w-full p-2.5 sm:p-3 
              border-2 border-[var(--c3)] 
              rounded-xl 
              focus:outline-none 
              focus:border-[var(--c1)]
              focus:ring-2 focus:ring-[var(--c1)]
              transition text-sm sm:text-base
            "
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="
              absolute right-3 
              top-1/2 transform -translate-y-1/2 
              text-gray-600 
              hover:text-[var(--c1)]
            "
          >
            {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="
            w-full mt-6 
            bg-[var(--c1)] hover:bg-[var(--c2)] 
            text-white font-semibold 
            py-2.5 sm:py-3 
            rounded-xl transition
            text-sm sm:text-base
          "
        >
          Login
        </button>
      </form>
    </div>
  );
}