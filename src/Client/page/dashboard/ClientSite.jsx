// client-side/ClientSite.jsx

import React from 'react';
import Hero from "../../component/Hero";
import { useUserRole } from '../../../hooks/userRole'; // Import the new hook
// You likely won't need the direct supabase import here anymore:
// import supabase from './src/helper/supabaseClient'; 

const ClientSite = () => {
    // 1. Use the custom hook to get the state
    const { userRole, loading, error } = useUserRole();

    // --- Rendering Logic ---

    if (loading) {
        return <div className="text-center py-10">Loading site content...</div>;
    }

    if (error) {
        return <div className="text-center py-10 text-red-600">Failed to load user data: {error}</div>;
    }

    // 2. Conditional Rendering based on the fetched userRole
    if (userRole === 'user' || userRole === null) {
        // User has the role 'user', display the desired content
        return (
            <div className="container mx-auto">
                <h1 className="text-3xl font-bold mb-4">Hello, Standard User!</h1>
                {/* Your desired content for 'user' role */}
                <Hero/>
            </div>
        );
    } 
    
    // Fallback for non-user roles (e.g., 'admin', 'guest', or null)
    return (
        <div className="container mx-auto text-center py-20">
            <h1 className="text-3xl font-bold">Access Denied or Different Role</h1>
            <p>Your current role is **{userRole || 'Guest'}**. Content for this role is not defined yet.</p>
        </div>
    );
};

export default ClientSite;