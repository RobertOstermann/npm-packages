import { formatName } from "@/utils/formatName.js";

interface GreetingProps {
  first: string;
  last: string;
}

export const Greeting = ({ first, last }: GreetingProps) => (
  <p className="p-4 text-lg">{formatName(first, last)}</p>
);
