
'use client';

import { useState, useEffect } from "react";

export function Wallpaper() {
  const [image, setImage] = useState("");

  useEffect(() => {
    const fetchWallpaper = async () => {
      try {
        const response = await fetch(
          "https://picsum.photos/600/400"
        );

        setImage(response.url);
      } catch (error) {
        console.error("Wallpaper loading failed:", error);
      }
    };

    fetchWallpaper();
  }, []);

  return (
    <img
      className="fixed inset-0 h-full w-full object-cover"
      src={image}
      alt="UselessOS wallpaper"
      style={{ zIndex: -1 }}
    />
  );
}
