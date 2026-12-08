import { Canvas } from "@react-three/fiber";
import StarField from "./StarField";

// Satu-satunya Canvas untuk seluruh halaman: tetap diam di belakang saat scroll.
const Background = () => (
  <div className="fixed inset-0 z-0 bg-gradient-to-b from-black via-galaxyDark to-galaxyLight">
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <StarField />
    </Canvas>
  </div>
);

export default Background;
