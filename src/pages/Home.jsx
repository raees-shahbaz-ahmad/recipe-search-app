import React, { useState, useTransition } from 'react'
import MealCard from '../Components/MealCard';
import Loader from '../Components/Loader';
import { FaHeart } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

const Home = () => {

  const [inputMeal, setInputMeal] = useState("");
  const [searchedData, setSearchedData] = useState(null);
  const [isPending, startTransition] = useTransition();

  const handleInputValue = (e) => {
    setInputMeal(e.target.value);
  }

  const fetchData = async (inputMeal) => {
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputMeal}`
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      startTransition(() => {
        setSearchedData(data.meals);
      })
    }

    catch (error) {
      console.error("Fetch error:", error);
    }
  }

  if (isPending) {
    return <Loader />
  }

  return (
    <>
      <div className="px-4">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center w-full max-w-[89%] mx-auto mt-5">

          <h1 className="text-2xl font-bold text-center md:text-left whitespace-nowrap">
            FOOD RECIPE APP
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full md:w-[60%]">
            <input
              value={inputMeal}
              onChange={handleInputValue}
              className="w-full bg-[#e7e7e7] border-0 rounded py-2 px-4 font-medium text-base"
              type="text"
              placeholder="Search for Meals..."
            />
            <button
              onClick={() => fetchData(inputMeal)}
              className="bg-[#ffa401] hover:bg-[#ff8c00] transition duration-300 text-white font-medium text-base border-0 py-2 px-6 rounded cursor-pointer w-full sm:w-auto"
            >
              Search
            </button>
          </div>

          <NavLink
            to="/favourite"
            className="flex items-center justify-center gap-2 text-[#ff4300] font-semibold cursor-pointer mt-2 md:mt-0 hover:underline hover:text-[#ff8c00] transition duration-300"
          >
            <FaHeart className="text-xl" />
            Favourites
          </NavLink>
        </div>

        <MealCard data={searchedData} />
      </div>

    </>

  )
}
export default Home