import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useUserRole } from '../hooks/userRole'; // আপনার Supabase/API থেকে ডেটা লোড করার হুক

const AdminLayout = () => {
    // Custom Hook থেকে userRole, loading, এবং error স্টেটগুলো নিন
    const { userRole, loading, error } = useUserRole();

    // 1. Loading State (প্রথমেই চেক করুন)
    if (loading) {
        // লোডিং শেষ না হওয়া পর্যন্ত একটি লোডিং স্পিনার বা টেক্সট দেখান
        return (
            <div className="text-center py-10 text-xl font-medium text-blue-500">
                Loading Admin Access...
            </div>
        );
    }

    // 2. Error State
    if (error) {
        // ডেটা লোড করতে ব্যর্থ হলে এরর দেখান
        return (
            <div className="text-center py-10 text-red-600">
                Failed to load user data: {error.message || String(error)}
            </div>
        );
    }
    
    // 3. Access Control (আপনার মূল শর্ত)
    // userRole যদি 'admin' না হয় (অর্থাৎ 'user', 'guest', বা null হয়), তবে রিডাইরেক্ট করুন
    if (userRole !== 'admin') {
        console.warn(`Access Denied for role: ${userRole || 'Guest'}. Redirecting.`);
        // **গুরুত্বপূর্ণ:** Access Denied-এর জন্য অন্য কোথাও (যেমন '/' বা '/login') রিডাইরেক্ট করুন।
        return <Navigate to="/" replace />; 
        
        // যদি আপনি রিডাইরেক্ট না করে একটি মেসেজ দেখাতে চান, তবে এটি ব্যবহার করুন:
        /*
        return (
            <div className="container mx-auto text-center py-20">
                <h1 className="text-3xl font-bold">Access Denied</h1>
                <p>You must be an admin to view this page. Your role: {userRole || 'Guest'}</p>
            </div>
        );
        */
    }

    // 4. Authorized Render (userRole === 'admin')
    // সব চেক পাস হলে, অ্যাডমিন কন্টেন্ট রেন্ডার করুন
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Welcome, Standard Admin!</h1>
            {/* নেস্টেড রুট কন্টেন্ট দেখানোর জন্য Outlet ব্যবহার করুন */}
            <Outlet /> 
        </div>
    );
};

export default AdminLayout;