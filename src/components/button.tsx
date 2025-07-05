import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
}

export function Button({ children }: ButtonProps) {
  return (
    <button className="flex justify-between items-center bg-gray-500 text-blue w-full h-12 px-5 rounded-xl font-semibold cursor-pointer hover:bg-blue hover:text-gray-900 transition-colors duration-300">
      {children}
    </button>
  );
}
