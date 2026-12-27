export type SectionMoodId =
  | "hero"
  | "about"
  | "philosophy"
  | "capabilities"
  | "ecosystem"
  | "projects"
  | "case-study"
  | "journey"
  | "delivery"
  | "contact";

export interface MoodPalette {
  dark: {
    base: string;
    glowA: string;
    glowB: string;
    accent: string;
    intensity: number;
  };
  light: {
    base: string;
    glowA: string;
    glowB: string;
    accent: string;
    intensity: number;
  };
}

export const SECTION_MOODS: Record<SectionMoodId, MoodPalette> = {
  hero: {
    dark: {
      base: "#040507",
      glowA: "#c8ff00",
      glowB: "#1b2436",
      accent: "#c8ff00",
      intensity: 1.0,
    },
    light: {
      base: "#eef0ea",
      glowA: "#b8eb26",
      glowB: "#ffffff",
      accent: "#6aa800",
      intensity: 0.9,
    },
  },
  about: {
    dark: {
      base: "#050608",
      glowA: "#b4f72e",
      glowB: "#182924",
      accent: "#b8ff29",
      intensity: 0.85,
    },
    light: {
      base: "#edf0e9",
      glowA: "#a8df24",
      glowB: "#f8faf5",
      accent: "#588f00",
      intensity: 0.85,
    },
  },
  philosophy: {
    dark: {
      base: "#040507",
      glowA: "#9be600",
      glowB: "#1b2230",
      accent: "#c8ff00",
      intensity: 0.82,
    },
    light: {
      base: "#ecefe7",
      glowA: "#9cd618",
      glowB: "#ffffff",
      accent: "#4c7a00",
      intensity: 0.82,
    },
  },
  capabilities: {
    dark: {
      base: "#05070a",
      glowA: "#8eff47",
      glowB: "#14262b",
      accent: "#a8ff3e",
      intensity: 0.92,
    },
    light: {
      base: "#edf1ea",
      glowA: "#96e02b",
      glowB: "#f4f7f1",
      accent: "#4c7a00",
      intensity: 0.88,
    },
  },
  ecosystem: {
    dark: {
      base: "#040608",
      glowA: "#d2ff1a",
      glowB: "#1e2438",
      accent: "#d2ff1a",
      intensity: 0.95,
    },
    light: {
      base: "#eef1eb",
      glowA: "#b5eb1e",
      glowB: "#ffffff",
      accent: "#558b00",
      intensity: 0.88,
    },
  },
  projects: {
    dark: {
      base: "#050507",
      glowA: "#b7f516",
      glowB: "#202330",
      accent: "#c8ff00",
      intensity: 0.9,
    },
    light: {
      base: "#ecefe8",
      glowA: "#a3dc1e",
      glowB: "#f9fbf6",
      accent: "#4c7a00",
      intensity: 0.85,
    },
  },
  "case-study": {
    dark: {
      base: "#040507",
      glowA: "#c8ff00",
      glowB: "#1c2638",
      accent: "#dcff5c",
      intensity: 0.95,
    },
    light: {
      base: "#eef0ea",
      glowA: "#b5eb24",
      glowB: "#ffffff",
      accent: "#4c7a00",
      intensity: 0.9,
    },
  },
  journey: {
    dark: {
      base: "#050608",
      glowA: "#98ea23",
      glowB: "#1a2520",
      accent: "#b5ff2e",
      intensity: 0.86,
    },
    light: {
      base: "#edf0e9",
      glowA: "#a0d926",
      glowB: "#f7faf2",
      accent: "#4c7a00",
      intensity: 0.84,
    },
  },
  delivery: {
    dark: {
      base: "#040609",
      glowA: "#86ff52",
      glowB: "#152532",
      accent: "#c8ff00",
      intensity: 0.96,
    },
    light: {
      base: "#ecf0e9",
      glowA: "#98e02d",
      glowB: "#ffffff",
      accent: "#4c7a00",
      intensity: 0.9,
    },
  },
  contact: {
    dark: {
      base: "#040507",
      glowA: "#c8ff00",
      glowB: "#1a2230",
      accent: "#c8ff00",
      intensity: 0.88,
    },
    light: {
      base: "#eef0ea",
      glowA: "#b0e624",
      glowB: "#ffffff",
      accent: "#4c7a00",
      intensity: 0.86,
    },
  },
};
