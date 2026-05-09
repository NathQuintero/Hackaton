import { Hero } from "@/components/sections/Hero";
import { Problema } from "@/components/sections/Problema";
import { Datos } from "@/components/sections/Datos";
import { Senales } from "@/components/sections/Senales";
import { Flujo } from "@/components/sections/Flujo";
import { Manifesto } from "@/components/sections/Manifesto";
import { Personas } from "@/components/sections/Personas";
import { CtaCierre } from "@/components/sections/CtaCierre";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problema />
      <Datos />
      <Senales />
      <Flujo />
      <Manifesto />
      <Personas />
      <CtaCierre />
    </>
  );
}
