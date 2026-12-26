// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router";
// import { useAuth } from "../hooks/useAuth";

// const Register = () => {

//     const navigate = useNavigate();

//     const [username, setUsername] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [showPassword, setShowPassword] = useState(false);

//     const { loading, handleRegister } = useAuth();

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const success = await handleRegister(
//             username,
//             email,
//             password
//         );

//         if (success) {
//             navigate("/");
//         }
//     };

//     if (loading) {
//         return (
//             <main>
//                 <h1>Loading.....</h1>
//             </main>
//         );
//     }

//     return (
//         <main>
//             <div className="form-container">

//                 <h1>Register</h1>

//                 <form onSubmit={handleSubmit}>

//                     <div className="input-group">
//                         <label htmlFor="username">Username</label>
//                         <input
//                             type="text"
//                             id="username"
//                             name="username"
//                             placeholder="Enter username"
//                             value={username}
//                             onChange={(e) => setUsername(e.target.value)}
//                             required
//                         />
//                     </div>

//                     <div className="input-group">
//                         <label htmlFor="email">Email</label>
//                         <input
//                             type="email"
//                             id="email"
//                             name="email"
//                             placeholder="Enter email address"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             required
//                         />
//                     </div>

//                     <div className="input-group">
//                         <label htmlFor="password">Password</label>

//                         <input
//                             type={showPassword ? "text" : "password"}
//                             id="password"
//                             name="password"
//                             placeholder="Enter password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             required
//                         />

//                         <button
//                             type="button"
//                             onClick={() => setShowPassword(!showPassword)}
//                         >
//                             {showPassword ? "Hide" : "Show"}
//                         </button>
//                     </div>

//                     <button
//                         type="submit"
//                         className="button primary-button"
//                         disabled={loading}
//                     >
//                         {loading ? "Registering..." : "Register"}
//                     </button>

//                 </form>

//                 <p>
//                     Already have an account?{" "}
//                     <Link to="/login">Login</Link>
//                 </p>

//             </div>
//         </main>
//     );
// };

// export default Register;


import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Register = () => {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const { loading, handleRegister } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const success = await handleRegister(
            username,
            email,
            password
        );

        if (success) {
            navigate("/");
        }
    };

    if (loading) {
        return (
            <main>
                <h1>Loading.....</h1>
            </main>
        );
    }

    return (
        <main className="auth-page">
            <div className="form-container">

                <h1>Register</h1>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>

                        <div className="password-container">

                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    // Eye icon
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2"
                                        strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                ) : (
                                    // Eye-off icon
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2"
                                        strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 3l18 18" />
                                        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                        <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a15.5 15.5 0 0 1-3.2 4.2" />
                                        <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.3 0 2.5-.3 3.6-.8" />
                                    </svg>
                                )}
                            </button>

                        </div>
                    </div>

                    <button
                        type="submit"
                        className="button primary-button"
                        disabled={loading}
                    >
                        Register
                    </button>

                </form>

                <p>
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>

            </div>
        </main>
    );
};

export default Register;

