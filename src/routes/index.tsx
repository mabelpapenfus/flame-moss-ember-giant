import { createFileRoute } from "@tanstack/react-router";
import { HouseApp } from "@/components/house/house-app";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <HouseApp />;
}
