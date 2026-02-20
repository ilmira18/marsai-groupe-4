import React from "react";
import { useParams } from "react-router";
import { Link } from "react-router";

export default function Film() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <a href="/gallerie" className="text-white/70 hover:text-white">
        ← Retour à la galerie
      </a>

      <h1 className="text-4xl font-black mt-6">Film #{id}</h1>
      <p className="mt-4 text-white/70">Film page</p>
    </div>
  );
}
