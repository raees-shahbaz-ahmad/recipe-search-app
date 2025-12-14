import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import RecipeDetail from './pages/RecipeDetail'
import FavouriteRecipes from "./pages/FavouriteRecipes";
import "./index.css";

const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />
    },

    {
      path: "/:mealid",
      element: <RecipeDetail />
    },

    {
      path: "/favourite",
      element: <FavouriteRecipes />
    },
  ])

  return <RouterProvider router={router}></RouterProvider>
}

export default App;