import React from "react";

export default function PageHero({ title, subtitle, image, children }) {
  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Center content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#2EC4B6] mb-4">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-[#E0E0E0] mb-8">
          {subtitle}
        </p>

        {/* Optional buttons or content */}
        {children}
      </div>
    </section>
  );
}
