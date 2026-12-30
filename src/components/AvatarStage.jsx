import { useState } from "react";
import avatarDeveloper from "../assets/avatar-developer.webp";

// About-er developer animation. Transparent background; piche soft indigo glow (dui mood-e manay).
function AvatarStage() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="avatar-stage">
      {failed ? (
        <span className="avatar-fallback">👨‍💻</span>
      ) : (
        <img
          className="avatar-gif avatar-box"
          loading="lazy"
          decoding="async"
          src={avatarDeveloper}
          alt="Developer with headphones coding at a laptop"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default AvatarStage;
