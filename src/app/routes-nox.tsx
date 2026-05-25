import { createBrowserRouter } from "react-router";
import { NoxGallery } from "./components/NoxGallery";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: NoxGallery,
  },
]);
