import { useState } from "react";

function Header() {
    

    function Open()
    {
        const open=document.querySelector("#open")
        open.classList.toggle("hidden")
    }

    return (
        <>
           
            <div className="flex justify-between bg-black text-white text-[12px] mt-[1px] p-2 px-4">
                <p>Welcome to Needus & Get the test product</p>
                <div className="flex gap-4">
                    <p>Eng</p>
                    <p>USD</p>
                </div>
            </div>

           
            <div className="flex flex-col md:flex-row justify-between items-center mt-3 px-4 gap-4">
               
                <h1 className="font-bold text-2xl">
                    Needus <span className="text-red-500">.</span>
                </h1>

                
                <div className="flex items-center  md:w-auto">
                    <input
                        className="flex-1 border-[0.5px] outline-none px-3 py-1 font-bold"
                        type="text"
                        placeholder="Search Product"
                    />
                    <h1 className="border-[1px] p-1 font-bold whitespace-nowrap">All Categories</h1>
                    <i className="border-[1px] text-[26px] cursor-pointer p-1 bg-black text-white fa-solid fa-magnifying-glass"></i>
                </div>

               
                <div className="hidden md:flex items-center gap-5">
                    <button className="cursor-pointer">Login</button>
                    <button className="cursor-pointer">Sign Up</button>
                    <i className="fa-regular fa-heart mt-[5px]"></i>
                    <div className="relative">
                        <i className="fa-solid fa-cart-shopping mt-[7px]"></i>
                        <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center">6</span>
                    </div>
                </div>

               
                <div className="md:hidden">
                    <button onClick={Open} className="bg-red-500 text-white p-2">
                        <i className="fa-solid fa-bars"></i>
                    </button>
                </div>
            </div>

          
            <div className="mt-5 md:flex justify-around items-center bg-black py-5 px-4 hidden">
                <div className="flex gap-2 bg-red-500 px-2 py-1 text-white cursor-pointer">
                    <i className="fa-solid fa-list mt-[5px]"></i>
                    <a>All Categories</a>
                </div>
                <div className="flex gap-7 text-white text-sm">
                    <a href="#" className="hover:text-red-500">Home</a>
                    <a href="#" className="hover:text-red-500">About</a>
                    <a href="#" className="text-red-500">Product</a>
                    <a href="#" className="hover:text-red-500">Pages</a>
                    <a href="#" className="hover:text-red-500">Contact</a>
                </div>
                <div className="flex items-center gap-2 text-white">
                    <i className="fa-solid fa-headphones text-red-500 text-3xl"></i>
                    <div className="text-[10px]">
                        <p>Contact Us</p>
                        <p>+252612560774</p>
                    </div>
                </div>
            </div>

                {/* middka mobilka la furaayo  */}
                <div id="open" className="md:hidden bg-black text-white px-4 py-4 flex flex-col gap-3">
                    <a href="#" className="hover:text-red-500">Home</a>
                    <a href="#" className="hover:text-red-500">About</a>
                    <a href="#" className="text-red-500">Product</a>
                    <a href="#" className="hover:text-red-500">Pages</a>
                    <a href="#" className="hover:text-red-500">Contact</a>
                    <div className="flex items-center gap-2 mt-4">
                        <i className="fa-solid fa-headphones text-red-500 text-2xl"></i>
                        <div className="text-xs">
                            <p>Contact Us</p>
                            <p>+252612560774</p>
                        </div>
                    </div>
                </div>
            
        </>
    );
}

export default Header;
