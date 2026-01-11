// ============================================================================
// USE LTI SESSION HOOK
// ============================================================================

import { useState, useEffect } from 'react';
import axios from 'axios';

interface LTISessionData {
  user_id: string;
  user_name: string;
  course_id: string;
  role: 'Instructor' | 'Learner';
}

export function useLTISession() {
  const [session, setSession] = useState<LTISessionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function validateSession() {
      try {
        // Get token from URL
        const params = new URLSearchParams(window.location.search);
        const token = params.get('token');

        if (!token) {
          throw new Error('No session token found');
        }

        // Validate token with backend
        const response = await axios.post('/lti/validate', { token });

        if (response.data.ok) {
          setSession(response.data.data);
          // Store token for future requests
          localStorage.setItem('lti_token', token);
        } else {
          throw new Error(response.data.error || 'Invalid session');
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    validateSession();
  }, []);

  return { session, loading, error };
}

export default useLTISession;
