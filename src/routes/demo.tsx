import { createFileRoute } from "@tanstack/react-router";
import { HouseApp } from "@/components/house/house-app";

export const Route = createFileRoute("/demo")({
  component: DemoPage,
});

function DemoPage() {
  return <HouseApp demo />;
}
