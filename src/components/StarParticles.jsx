"use client";
import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

// Async registrar expected by ParticlesProvider (v4)
const initParticles = async (engine) => {
  await loadSlim(engine);
};

const StarParticles = () => {
  const options = useMemo(
    () => ({
      background: {
        color: "#000",
      },
      detectRetina: false,
      fpsLimit: 30,
      interactivity: {
        detectsOn: "canvas",
        events: {
          resize: true,
        },
      },
      particles: {
        color: {
          value: "#fff",
        },
        number: {
          density: {
            enable: true,
            area: 1080,
          },
          limit: 0,
          value: 400,
        },
        opacity: {
          value: {
            min: 0.1,
            max: 1,
          },
          animation: {
            enable: true,
            speed: 2,
            minimumValue: 0.1,
            sync: false,
            startValue: "random",
            destroy: "none",
          },
        },
        shape: {
          type: "circle",
        },
        size: {
          random: {
            enable: true,
            minimumValue: 0.5,
          },
          value: 1,
        },
      },
    }),
    []
  );

  return (
    <ParticlesProvider init={initParticles}>
      <Particles
        id="tsparticles"
        className="-z-1"
        options={options}
      />
    </ParticlesProvider>
  );
};

export default StarParticles;
