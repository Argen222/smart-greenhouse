import { createBrowserRouter } from "react-router";
import { Layout } from "@/app/components/Layout";
import { Dashboard } from "@/app/components/Dashboard";
import { Controls } from "@/app/components/Controls";
import { Monitoring } from "@/app/components/Monitoring";
import { Plants } from "@/app/components/Plants";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "controls", Component: Controls },
      { path: "monitoring", Component: Monitoring },
      { path: "plants", Component: Plants },
    ],
  },
], {
  // На GitHub Pages сайт открывается не с корня домена, а из папки с именем репозитория
  basename: import.meta.env.BASE_URL,
});
