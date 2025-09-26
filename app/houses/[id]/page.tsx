"use client";

import { housesData } from "@/app/data";
import HouseDetails from "@/app/components/HouseDetails";
import { use } from "react";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); 
  const house = housesData.find((h) => h.id === Number(id));

  return <HouseDetails house={house} />;
}