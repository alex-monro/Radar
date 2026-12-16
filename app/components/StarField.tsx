"use client";

// Star field using tsparticles — https://github.com/tsparticles/react
import {
  Particles,
  ParticlesProvider,
  useParticlesProvider,
} from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

// Each star field on a page needs its own id. tsparticles gives every one
// the id "tsparticles" by default, and two with the same id means only one
// of them draws.
const StarParticles = ({ id }: { id: string }) => {
  const { loaded } = useParticlesProvider();

  if (!loaded) return null;

  return (
    <Particles
      id={id}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      options={{
        fullScreen: { enable: false },
        background: { color: "transparent" },
        particles: {
          number: { value: 100 },
          color: { value: "#FAF9F6" },
          opacity: { value: { min: 0.2, max: 0.65 } },
          size: { value: { min: 0.3, max: 1.4 } },
          move: { enable: false },
        },
      }}
    />
  );
};

const StarField = ({ id = "footer-stars" }: { id?: string }) => {
  return (
    <ParticlesProvider init={loadSlim}>
      <StarParticles id={id} />
    </ParticlesProvider>
  );
};

export default StarField;
