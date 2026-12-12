import type { Project } from "./types.js";

const projects: Project[] = [
  {
    title: "Chip8",
    desc:
      "A Chip8 emulator I made in Zig (because I awesome), and ported onto my stm32 and " +
      "displayed on a OLED screen. I wanted to get into some electronics " +
      "tinkering and learn some communication protocols",
    githubUrl: "https://github.com/daylyn-n/chip8",
    tags: ["Zig", "Embedded C", "C"],
  },
  {
    title: "Lightning Visualizer",
    desc:
      "Collected realtime lightning data using websockets in C++ and rendered the points " +
      "onto a 2D map using OpenGL (over engineering because im awesome)",
    githubUrl: "https://github.com/daylyn-n/real-time-lightning-visualization",
    tags: ["C++, OpenGL"],
  },
];

function formatProject(project: Project): string {
  const tags = project.tags.join(", ");
  return `${project.title} [${tags}]\n  ${project.desc}\n  ${project.githubUrl}`;
}

for (const project of projects) {
  console.log(formatProject(project));
  console.log();
}
