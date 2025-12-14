import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom';
import { FaRegHeart, FaHeart } from "react-icons/fa6";

const MealCard = ({ data }) => {

    const [likedItems, setLikedItems] = useState([]);
    const handleLikedItem = (idMeal) => {
        if (!data) return;
        const likedItem = data.find(value => value.idMeal === idMeal);
        if (!likedItem) return;

        setLikedItems((prev) => {
            const alreadyLiked = prev.find(item => item.idMeal === idMeal);
            const updated = alreadyLiked ?
                prev.filter(item => item.idMeal !== idMeal)
                : [...prev, likedItem]
            localStorage.setItem("likedItems", JSON.stringify(updated));
            return updated;
        })
    }

    useEffect(() => {
        const storedItems = localStorage.getItem("likedItems");
        if (storedItems) {
            setLikedItems(JSON.parse(storedItems));
        }
    }, [])

    return (
        <>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold my-5 text-center">
                {data ? "Your Search Recipe's" : "Search and Get Recipe's"}
            </h1>

            {!data ? (
                <p className="text-center mt-2.5 text-sm sm:text-base">Sorry No Recipes Found</p>
            ) : (
                <div className="w-full max-w-[1200px] mx-auto px-4 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {data && data.map((value) => {
                        const isLiked = likedItems.some(item => item.idMeal === value.idMeal);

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

                                {
                                    isLiked ? (
                                        <FaHeart onClick={() => handleLikedItem(value.idMeal)}
                                            className='absolute right-[-20px] top-4 text-xl text-red-500 transition-all duration-300 transform group-hover:translate-x-[-25px] cursor-pointer'>
                                        </FaHeart>) : (<FaRegHeart onClick={() => handleLikedItem(value.idMeal)}
                                            className='absolute right-[-20px] top-4 text-xl text-red-500 transition-all duration-300 transform group-hover:translate-x-[-25px] cursor-pointer'>
                                        </FaRegHeart>
                                    )
                                }
                            </div>
                        );
                    })}
                </div>
            )}
        </>
    )
}

export default MealCard