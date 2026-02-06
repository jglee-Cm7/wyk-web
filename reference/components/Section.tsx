import React from "react";

interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  dark?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  id,
  className = "",
  children,
  dark = false,
}) => {
  return (
    <section
      id={id}
      className={`flex min-h-screen flex-col justify-center px-6 py-20 md:px-12 lg:px-24 ${dark ? "bg-[#191f28] text-white" : "bg-white text-[#191f28]"} ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
};
