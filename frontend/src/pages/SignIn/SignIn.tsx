import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useUserStore } from "../../hooks";
import toast from "react-hot-toast";
import {
  SplitLayout, LeftPane, RightPane, FormWrapper, Header,
  Form, InputGroup, InputField, Button, ToggleText, Divider,
  SocialLoginContainer, SocialButton,
} from "./Style";
import api from "../../services/api";
import { FiMail, FiLock, FiUser, FiGithub, FiZap, FiVideo, FiActivity } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { NeuralCanvas } from "../../components/NeuralCanvas/NeuralCanvas";

/** Sign In / Sign Up page with split layout. */
export default function SignIn() {
  const { currentUser, setCurrentUser } = useUserStore();
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isSignUp ? "/auth/signup" : "/auth/login";
      const payload = isSignUp ? { email, password, displayName } : { email, password };
      const response = await api.post(endpoint, payload);

      if (isSignUp) {
        toast.success("Account created! Please log in.");
        setIsSignUp(false);
      } else {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        setCurrentUser(response.data.user);
        toast.success("Signed In! ✅");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (currentUser) return <Navigate to="/" />;

  return (
    <SplitLayout>
      <LeftPane>
        {/* Neural network canvas background */}
        <NeuralCanvas />

        {/* Feature pills */}
        <div className="feature-pills">
          <span className="pill"><FiZap /> Real-time Messaging</span>
          <span className="pill"><FiVideo /> HD Video Calls</span>
          <span className="pill"><FiActivity /> AI Hand Gestures</span>
        </div>

        <div className="branding">
          <h1>ConnectNow</h1>
          <p>Real-time video chat with AI-powered hand gesture recognition. Experience the next generation of communication.</p>
        </div>
      </LeftPane>

      <RightPane>
        <FormWrapper>
          <Header>
            <h2>{isSignUp ? "Create an account" : "Welcome back"}</h2>
            <p>{isSignUp ? "Sign up to get started" : "Please enter your details to sign in"}</p>
          </Header>

          <Form onSubmit={handleAuth}>
            {isSignUp && (
              <InputGroup>
                <FiUser className="icon" />
                <InputField type="text" placeholder="Display Name" value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)} required />
              </InputGroup>
            )}
            <InputGroup>
              <FiMail className="icon" />
              <InputField type="email" placeholder="Email Address" value={email}
                onChange={(e) => setEmail(e.target.value)} required />
            </InputGroup>
            <InputGroup>
              <FiLock className="icon" />
              <InputField type="password" placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)} required />
            </InputGroup>

            {!isSignUp && (
              <div className="forgot-password">
                <span onClick={() => toast("Coming soon!")}>Forgot password?</span>
              </div>
            )}

            <Button disabled={loading} type="submit">
              {loading ? "Processing..." : isSignUp ? "Sign Up" : "Sign In"}
            </Button>
          </Form>

          <Divider><span>or continue with</span></Divider>

          <SocialLoginContainer>
            <SocialButton type="button" onClick={() => toast.error("Google login coming soon")}>
              <FcGoogle size={20} /> Google
            </SocialButton>
            <SocialButton type="button" onClick={() => toast.error("GitHub login coming soon")}>
              <FiGithub size={20} /> GitHub
            </SocialButton>
          </SocialLoginContainer>

          <ToggleText>
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <span onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? "Sign in" : "Sign up"}
            </span>
          </ToggleText>
        </FormWrapper>
      </RightPane>
    </SplitLayout>
  );
}
