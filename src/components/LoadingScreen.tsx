import { motion } from "framer-motion";

const loaderCSS = `
  .ld-inner {
    position: absolute;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    border-radius: 50%;
  }
  .ld-one {
    left: 0%; top: 0%;
    border-bottom: 3px solid #5c5edc;
    animation: ld-rot1 1.15s linear infinite;
  }
  .ld-two {
    right: 0%; top: 0%;
    border-right: 3px solid #9147ff;
    animation: ld-rot2 1.15s 0.1s linear infinite;
  }
  .ld-three {
    right: 0%; bottom: 0%;
    border-top: 3px solid #3b82f6;
    animation: ld-rot3 1.15s 0.15s linear infinite;
  }
  @keyframes ld-rot1 {
    0%   { transform: rotateX(45deg) rotateY(-45deg) rotateZ(0deg); }
    100% { transform: rotateX(45deg) rotateY(-45deg) rotateZ(360deg); }
  }
  @keyframes ld-rot2 {
    0%   { transform: rotateX(45deg) rotateY(45deg) rotateZ(0deg); }
    100% { transform: rotateX(45deg) rotateY(45deg) rotateZ(360deg); }
  }
  @keyframes ld-rot3 {
    0%   { transform: rotateX(-60deg) rotateY(0deg) rotateZ(0deg); }
    100% { transform: rotateX(-60deg) rotateY(0deg) rotateZ(360deg); }
  }
`;

const LoadingScreen = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.35, ease: "easeInOut" }}
    style={{
      position: "fixed", inset: 0, zIndex: 100,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      backgroundColor: "#E8E4DC",
    }}
  >
    <style>{loaderCSS}</style>

    {/* 3D spinner */}
    <div style={{
      position: "relative", display: "flex",
      alignItems: "center", justifyContent: "center",
      width: 100, height: 100,
      perspective: "780px",
    }}>
      <div className="ld-inner ld-one" />
      <div className="ld-inner ld-two" />
      <div className="ld-inner ld-three" />
      <span style={{
        fontSize: 10, fontWeight: 700,
        color: "rgba(31,31,29,0.45)",
        fontFamily: "'Bebas Neue', sans-serif",
        letterSpacing: "0.12em",
        zIndex: 10,
      }}>MANISHANKAR</span>
    </div>
  </motion.div>
);

export default LoadingScreen;
