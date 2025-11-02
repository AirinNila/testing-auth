import React, { useState } from 'react';
import supabase from '../../../helper/supabaseClient';
// Lucide Icons (Used as placeholders for the user's specific React Icons)
import {
    Mail,
    Lock,
    User,
    Eye,
    EyeOff,
    ArrowLeft,
    Loader2
} from 'lucide-react';

// Placeholder Icon Components (to match the design structure)
const RxPerson = (props) => <User {...props} size={20} />;
const IoMailOutline = (props) => <Mail {...props} size={20} />;
const CiLock = (props) => <Lock {...props} size={20} />;
const IoIosArrowBack = (props) => <ArrowLeft {...props} size={20} />;
const IoEyeOutline = (props) => <Eye {...props} size={20} />;
const IoEyeOff = (props) => <EyeOff {...props} size={20} />;

// Social Icons (Inline SVG to avoid external dependency issues)
const FaGoogle = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M22.5 12.58c0-.62-.06-1.22-.17-1.78H12v3.68h5.92c-.26 1.37-1.04 2.53-2.18 3.3l2.84 2.2c1.77-1.63 2.82-3.9 2.82-6.4z" /><path fill="currentColor" d="M12 23c3.31 0 6.1-1.09 8.13-2.93l-2.84-2.2c-1.07.72-2.45 1.15-3.89 1.15-2.86 0-5.29-1.92-6.17-4.5h-2.9V14h2.9v-2H12v2.15H6.12v2.33h2.9c.77 2.1 2.8 3.63 5.28 3.63 1.44 0 2.76-.38 3.89-1.04l2.84 2.2C18.1 21.91 15.31 23 12 23z" /><path fill="currentColor" d="M5.83 14H3v2h2.83zM5.83 8H3v2h2.83z" /></svg>;
const FaFacebook = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M14.07 4.04H17v-4h-2.93c-4.49 0-5.18 3.56-5.18 5.17v2.83H6v3.74h3.9c0 5.43 5.09 9.38 5.1 9.39V12.78h3.33L19 9.04h-4.93V4.04z" /></svg>;



const ClientRegister = () => {
    // 1. State Management
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // 2. Registration Submission Handler
    const handleSignUp = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        // Simple email validation check (since Supabase expects an email for signUp)
        if (!email.includes('@') || !email.includes('.')) {
            setError("Please enter a valid email address.");
            return;
        }

        setLoading(true);

        try {
            // Supabase Auth Call (Triggers your SQL function on success)
            const { data, error: authError } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    // Storing the name as user metadata
                    data: { full_name: name }
                }
            });

            if (authError) {
                let message = "Registration failed. Please check your details.";
                if (authError.message.includes('already registered')) {
                    message = "This email is already registered. Please login.";
                }
                setError(message);
                return;
            }

            // Success: User is registered. Confirmation email sent.
            setSuccessMessage(`Registration successful! A confirmation link has been sent to: ${email}.`);

            // Clear the form
            setName('');
            setEmail('');
            setPassword('');

        } catch (e) {
            console.error("Supabase Sign Up Error:", e);
            setError("Network or Server error occurred.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-5 md:py-10 bg-gray-50 min-h-screen flex items-center justify-center font-sans">
            {/* Custom Styles Injection */}
         

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-stretch w-full">

                {/* 1. Decorative Image (Desktop Only) - Placeholder for regiImg */}
                <div className="relative w-full md:w-1/2 hidden md:block rounded-3xl overflow-hidden shadow-2xl">
                    <img
                        src="https://placehold.co/720x900/007AFF/ffffff?text=E-Commerce+Registration+Hero"
                        alt="A person signing up for an account"
                        className="w-full h-full object-cover aspect-[4/5]"
                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/720x900/007AFF/ffffff?text=Registration+Image"; }}
                    />
                </div>

                {/* 2. Registration Form Container */}
                <div className="w-full md:w-1/2 mx-auto gap-8 flex flex-col h-fit max-w-lg p-8 sm:p-12 bg-white md:rounded-3xl shadow-lg border border-gray-100">

                    {/* Go Back Link (Mobile Only) */}
                    <div className="flex w-full justify-start md:hidden">
                        <a
                            href={"/"}
                            className="bg-blue-50 text-blue-600 p-2 rounded-full flex w-fit justify-center items-center font-medium gap-2 hover:bg-blue-100 transition"
                        >
                            <IoIosArrowBack className="text-xl" />
                            Go Back
                        </a>
                    </div>

                    {/* Header and Logo (Placeholder for logo.png) */}
                    <div className="flex flex-col gap-6 items-center">
                        <a href="/">
                            <div className="w-[72px] h-[72px] bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-700 drop-shadow-sm">
                                Logo
                            </div>
                        </a>
                        <div className="grid text-center">
                            <h1 className="my-1 text-3xl md:text-4xl font-bold primary-text">
                                Create Your Account
                            </h1>
                            <p className="text-md secondary-text">
                                Please fill in the details below
                            </p>
                        </div>
                    </div>

                    {/* Display Messages (Error/Success) */}
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative text-sm" role="alert">
                            <span className="block sm:inline">⚠️ {error}</span>
                        </div>
                    )}
                    {successMessage && (
                        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl relative text-sm" role="alert">
                            <span className="block sm:inline">✅ {successMessage}</span>
                            <a href={"/login"} className="ml-2 font-semibold underline blue-text">Login now!</a>
                        </div>
                    )}

                    {/* Registration Form */}
                    <form onSubmit={handleSignUp} className="space-y-6">
                        <div className="space-y-4">

                            {/* Name Field */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block mb-2 text-sm font-medium secondary-text"
                                >
                                    Name
                                </label>
                                <div
                                    className="relative flex items-center bg-white border border-gray-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#007AFF] transition"
                                >
                                    <RxPerson className="text-lg text-gray-400 mr-3" />
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter Your Name"
                                        className="w-full relative primary-text placeholder-[#636366] focus:outline-none bg-transparent"
                                    />
                                </div>
                            </div>

                            {/* Email/Phone Field (Supabase requires Email for sign-up by default) */}
                            <div>
                                <label
                                    htmlFor="emailphone"
                                    className="block mb-2 text-sm font-medium secondary-text"
                                >
                                    Email/Phone
                                </label>
                                <div
                                    className="relative flex items-center bg-white border border-gray-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#007AFF] transition"
                                >
                                    <IoMailOutline className="text-lg text-gray-400 mr-3" />
                                    <input
                                        required
                                        type="email"
                                        name="emailphone"
                                        id="emailphone"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter Your Email"
                                        className="w-full relative primary-text placeholder-[#636366] focus:outline-none bg-transparent"
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="block mb-2 text-sm font-medium secondary-text"
                                >
                                    Password
                                </label>
                                <div
                                    className="relative flex items-center bg-white border border-gray-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#007AFF] transition"
                                >
                                    <CiLock className="text-xl text-gray-400 mr-3" />
                                    <input
                                        required
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="********"
                                        className="w-full relative primary-text placeholder-[#636366] focus:outline-none bg-transparent"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="text-xl text-gray-500 cursor-pointer hover:blue-text transition"
                                    >
                                        {showPassword ? <IoEyeOff /> : <IoEyeOutline />}
                                    </button>
                                </div>
                                {/* 'Forgot Password' link kept for structural consistency from your original template */}
                                <a href={"#"} className="flex w-full text-sm justify-end mt-2 blue-text hover:opacity-80 font-medium transition">
                                    Forgot Password?
                                </a>
                            </div>
                        </div>

                        {/* Create Account Button */}
                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="transition-all duration-300 w-full flex justify-center items-center cursor-pointer px-8 py-3 font-semibold text-lg text-white primary-bg hover:opacity-90 rounded-xl shadow-lg shadow-[#007AFF]/50 disabled:bg-gray-400 disabled:shadow-none"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin mr-2" size={20} />
                                        Creating Account...
                                    </>
                                ) : (
                                    'Create Account'
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Or Divider */}
                    <div className="relative flex items-center py-5">
                        <div className="flex-grow border-t border-gray-200"></div>
                        <span className="flex-shrink mx-4 secondary-text">
                            Or continue with
                        </span>
                        <div className="flex-grow border-t border-gray-200"></div>
                    </div>

                    {/* Social Login Buttons (Using Icons) */}
                    <div className="flex w-full justify-center gap-4">

                        {/* Google Login Button */}
                        <a
                            href={"#"}
                            className="flex items-center justify-center p-3 w-full border border-gray-200 rounded-xl secondary-text font-medium hover:bg-gray-50 transition shadow-sm"
                        >
                            <FaGoogle className="text-xl mr-2 red-text" />
                            Google
                        </a>

                        {/* Facebook Login Button */}
                        <a
                            href={"#"}
                            className="flex items-center justify-center p-3 w-full border border-gray-200 rounded-xl secondary-text font-medium hover:bg-gray-50 transition shadow-sm"
                        >
                            <FaFacebook className="text-xl mr-2 blue-text" />
                            Facebook
                        </a>
                    </div>

                    {/* Already have an account? Link */}
                    <p className="px-6 text-sm md:text-md text-center secondary-text mt-4">
                        Already have an account?
                        <a
                            href={"/login"}
                            className="ml-1 font-semibold blue-text hover:opacity-80 hover:underline cursor-pointer transition"
                        >
                            Login
                        </a>
                    </p>

                </div>
            </div>
        </section>
    );
};

export default ClientRegister;
