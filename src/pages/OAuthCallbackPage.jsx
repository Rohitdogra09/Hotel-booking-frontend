import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

/**
 * OAuthCallbackPage
 * Handles redirect from Google/GitHub after OAuth login
 * Extracts user info from URL and sends to backend
 */
function OAuthCallbackPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const handleOAuth = async () => {
      try {
        // Get state (google or github) from URL
        const state = searchParams.get("state");
        // Get access token from URL hash (Google)
        const hash = window.location.hash;
        const params = new URLSearchParams(hash.replace("#", "?"));
        const accessToken = params.get("access_token");

        if (!accessToken) {
          navigate("/login");
          return;
        }

        let userData = {};

        if (state === "google") {
          // Fetch Google user info
          const googleRes = await fetch(
            `https://www.googleapis.com/oauth2/v3/userinfo`,
            { headers: { Authorization: `Bearer ${accessToken}` } }
          );
          const googleUser = await googleRes.json();

          userData = {
            provider: "google",
            oauthId: googleUser.sub,
            email: googleUser.email,
            firstName: googleUser.given_name,
            lastName: googleUser.family_name || "",
          };
        }

        // Send to backend OAuth login endpoint
        const res = await API.post("/api/users/oauth-login", userData);
        const data = res.data;

        login({
          id: data.userId,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          role: data.role,
        }, data.token);

        navigate("/hotels");
      } catch (err) {
        console.error("OAuth login failed:", err);
        navigate("/login");
      }
    };

    handleOAuth();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4">⏳</div>
        <p className="text-gray-600">Completing login...</p>
      </div>
    </div>
  );
}

export default OAuthCallbackPage;