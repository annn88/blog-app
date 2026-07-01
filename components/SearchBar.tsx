"use client";

import { useState } from "react";

type Props = {
  onSearch: (value: string) => void;
};

export default function SearchBar({ onSearch }: Props) {
  const [search, setSearch] = useState("");

  return (
    <input
      type="text"
      placeholder="Search blog..."
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        onSearch(e.target.value);
      }}
      className="w-full rounded-xl border p-3 mb-8 outline-none focus:ring-2 focus:ring-black"
    />
  );
}