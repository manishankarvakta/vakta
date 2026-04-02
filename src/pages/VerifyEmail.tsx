import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const VerifyEmail = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-3">
          Verification Successful
        </h1>
        <p className="text-muted-foreground text-lg">
          Your email has been verified. You can now close this tab and log in.
        </p>
      </motion.div>
    </div>
  );
};

export default VerifyEmail;
