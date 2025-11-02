// src/hooks/useUserRole.js

import { useState, useEffect } from 'react';
// Import your Supabase client
import supabase from '../helper/supabaseClient'; 

export function useUserRole() {
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 💡 Eita asynchronous function hishebe define kora holo
    async function getRoleFromUser(user) {
      if (!user) {
        // User is not logged in/session is null
        return null; 
      }
      
      try {
        // Fetch the user's profile from the 'user_profiles' table
        const { data: profile, error: dbError } = await supabase
          .from('user_profiles')
          .select('role') 
          .eq('id', user.id) 
          .single(); 
          
        if (dbError) throw dbError;
        
        return profile ? profile.role : null;

      } catch (e) {
        console.error('Error fetching user profile from DB:', e);
        // Ekhane error throw na kore, shudhu log kora bhalo
        setError(e.message);
        return null;
      }
    }

    // --- Core Logic: Listen to Auth State Changes ---
    setLoading(true);
    
    // 1. Shurute current session check kora
    supabase.auth.getSession().then(async ({ data: { session } }) => {
        if (session) {
            const role = await getRoleFromUser(session.user);
            setUserRole(role);
        } else {
            setUserRole(null); // Anonymous user
        }
        setLoading(false);
    });

    // 2. Auth State Change Listener set kora
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setLoading(true);
        setError(null);

        // Session change hole, user object pete pari ba null
        const user = session?.user || null; 

        if (user) {
          // Logged in/Session refresh. Role fetch kora dorkar.
          const role = await getRoleFromUser(user);
          setUserRole(role);
        } else {
          // Logged out obostha (event 'SIGNED_OUT' hobe). Role null set kora holo.
          setUserRole(null);
        }
        setLoading(false);
      }
    );

    // 3. Cleanup function: Component unmount hole listener remove kora
    return () => {
      // Listener ke unsubscribe kora hocche
      if (authListener && typeof authListener.unsubscribe === 'function') {
        authListener.unsubscribe();
      }
    };
  }, []); // Ekhon-o shudhu ekbar mount-er shomoy run hobe, kintu listener sob somoy sunte pabe

  return { userRole, loading, error };
}