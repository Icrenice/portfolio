"use client";

import React from "react";

import RelationshipCompass from "../../components/RelationshipCompass";

export default function CompassPage() {
  return (
    <main className="bg-zinc-950 min-h-screen text-zinc-100">
      {/* Hier laden we je geresette frontend kompas in */}
      <RelationshipCompass />
    </main>
  );
}
