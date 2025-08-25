import { createBrowserRouter } from "react-router";
import Characters from "../pages/Characters/Characters.jsx";

export const router = createBrowserRouter(
  [
    { path: "/", Component: Characters } 
  ]
)