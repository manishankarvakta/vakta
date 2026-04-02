import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import AuthModal from "@/components/AuthModal";

const Login = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) navigate("/dashboard");
    });
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    navigate("/");
  };

  const handleSuccess = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      <AuthModal isOpen={isOpen} onClose={handleClose} onSuccess={handleSuccess} />
    </div>
  );
};

export default Login;
