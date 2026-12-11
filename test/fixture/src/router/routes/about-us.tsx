import { createFileRoute } from "@tanstack/react-router";

const AboutUs = () => <main>About</main>;

export const Route = createFileRoute("/about-us")({
  component: AboutUs,
});
