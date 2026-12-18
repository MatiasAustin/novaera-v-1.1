import React from "react";
import { Navigation } from "@/components/Navigation";
import { NovaeraWorld3D } from "@/components/NovaeraWorld3D";

export const metadata = {
  title: "3D Studio",
  description:
    "Explore NOVAERA's interactive Three.js 3D starburst monolith and orbiting brand system artifacts.",
};

export default function WorldPage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-ground)", color: "var(--nv-ink)" }}
    >
      <Navigation transparent />
      <main className="grow">
        <NovaeraWorld3D />
      </main>
    </div>
  );
}
