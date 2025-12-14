import React, { useEffect, useState, useTransition } from 'react'
import { useParams } from 'react-router-dom'
import Loader from '../Components/Loader';
import { IoIosArrowRoundBack } from "react-icons/io";
import { NavLink } from 'react-router-dom';

const RecipeDetail = () => {

  const params = useParams();
  const id = params.mealid;

  const [recipeDetails, setRecipeDetails] = useState(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const fetchData = async (id) => {
      const url = (`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);

      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        console.log(data.meals[0]);

        startTransition(() => {
          setRecipeDetails(data.meals[0]);
        })

      } catch (error) {
        console.error("Fetch error:", error);
      }
    }

    fetchData(id);
  }, [])

  if (isPending) {
    return <Loader />
  }

  return (
    <div className='recipe-details-container w-full min-h-screen bg-[#feb52b] flex justify-center items-center px-4 py-10'>
      {recipeDetails && (
        <div className='container flex flex-col lg:flex-row justify-center items-center gap-8 bg-[beige] p-6 rounded-lg shadow-xl transition-transform duration-300 w-full max-w-6xl'>

          <img
            className='w-full max-w-xs md:max-w-sm lg:max-w-md rounded-[10px] shadow-lg transition-transform duration-300 hover:scale-105 border-[1px] border-gray-50'
            src={recipeDetails.strMealThumb}
            alt={recipeDetails.strMeal}
          />

          <div className='content flex flex-col gap-4 text-center lg:text-left'>
            <h1 className='text-3xl md:text-4xl font-bold text-[#333]'>🍽️ Recipe Detail</h1>

            <h2 className='text-lg md:text-xl font-semibold text-white bg-[#ff4300] w-fit mx-auto lg:mx-0 py-1 px-3 rounded shadow'>
              {recipeDetails.strMeal}
            </h2>

            <h3 className='text-xl md:text-2xl font-bold text-[#444]'>Instructions:</h3>
            <p className='text-sm md:text-base text-[#555] text-justify max-h-[300px] overflow-y-auto px-1'>
              {recipeDetails.strInstructions}
            </p>

            <NavLink to={"/"}>
              <button className='mt-4 ml-auto bg-[#ff4300] text-white font-medium text-[16px] md:text-[18px] border-0 py-2 px-4 rounded cursor-pointer flex items-center gap-2 transition-all duration-300 hover:bg-[#e63c00] hover:scale-105'>
                <IoIosArrowRoundBack className='text-2xl' />
                Go Back
              </button>
            </NavLink>
          </div>
        </div>
      )}
    </div>
  )
}

export default RecipeDetail