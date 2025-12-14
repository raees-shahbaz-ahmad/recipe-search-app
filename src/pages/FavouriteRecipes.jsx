import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom';
import { FaHeart } from "react-icons/fa6";
import { IoIosArrowRoundBack } from "react-icons/io";

const FavouriteRecipes = () => {

    const [likedItem, setLikedItem] = useState([]);

    useEffect(() => {
        const likedItem = JSON.parse(localStorage.getItem("likedItems") || "[]");
        setLikedItem(likedItem);
    }, [])

    const handleLikedItem = (idMeal) => {
        const updatedItem = likedItem.filter((item) => {
            return item.idMeal !== idMeal;
        })

        localStorage.setItem("likedItems", JSON.stringify(updatedItem));

        setLikedItem(updatedItem);
    }

    return (
        <>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold my-5 text-center">
                Your Favourite Recipe's
            </h1>

            {likedItem.length === 0 ? (
                <p className="text-center mt-2.5 text-sm sm:text-base">Sorry No Favourite Recipes Found</p>
            ) : (
                <div className="w-full max-w-[1200px] mx-auto px-4 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {likedItem.map((value) => {
                        return (
                            <div
                                className="group flex flex-col justify-between items-center bg-white rounded-[10px] overflow-hidden shadow-md transform transition duration-300 hover:shadow-xl hover:scale-105 relative"
                                key={value.idMeal}
                            >
                                <img
                                    className="w-full h-[200px] object-cover"
                                    src={value.strMealThumb}
                                    alt={value.strMeal}
                                />
                                <div className="p-4 text-center flex flex-col gap-3">
                                    <p className="text-[16px] font-semibold">
                                        {value.strMeal.length > 20
                                            ? value.strMeal.substring(0, 20) + "..."
                                            : value.strMeal}
                                    </p>
                                    <NavLink to={`/${value.idMeal}`}>
                                        <button className="bg-[#ffa401] text-white font-medium text-sm py-1.5 px-4 rounded-full transition duration-300 hover:bg-[#ff8c00] cursor-pointer">
                                            See Recipe
                                        </button>
                                    </NavLink>
                                </div>

                                <FaHeart onClick={() => handleLikedItem(value.idMeal)}
                                    className='absolute right-[-20px] top-4 text-xl text-red-500 transition-all duration-300 transform group-hover:translate-x-[-25px] cursor-pointer'>
                                </FaHeart>
                            </div>
                        );
                    })}
                </div>
            )}

            <NavLink to={"/"}>
                <button className='my-4 m-auto bg-[#ff4300] text-white font-medium text-[16px] md:text-[18px] border-0 py-2 px-4 rounded cursor-pointer flex items-center gap-2 transition-all duration-300 hover:bg-[#e63c00] hover:scale-105'>
                    <IoIosArrowRoundBack className='text-2xl' />
                    Go Back
                </button>
            </NavLink>
        </>
    )
}

export default FavouriteRecipes