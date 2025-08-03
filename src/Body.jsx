import imageone from './images/one.png';
import imagetwo from './images/two.png';
import imagethree from './images/three.png';
import imagefour from './images/four.png';
import myVideo from './images/vi.mp4';
import nav from './images/nav.gif';
import des from './images/des.gif';
import { useState } from 'react';

function Body() {
    const [count,setCount] = useState(0)
    const [x,setX] = useState(0)

    
   function handleAdd()
   {
   setX(x+1)
    setCount(count + 600)
    
   }
   function handleminus()
   {
    if(count >0 && x>0)
    {
setX(x-1)
    setCount(count-600)
    }
    
   }
  //  Show the Form
   function Clickit()
   {
    const tv= document.querySelector("#tv")
    const dalab=document.querySelector("#dalab")
    tv.classList.remove("hidden")
    dalab.classList.add("hidden")
   }
  //  hide the form
  function Back()
  {
 const tv= document.querySelector("#tv")
    const dalab=document.querySelector("#dalab")
    tv.classList.add("hidden")
    dalab.classList.remove("hidden")
  }

  const [tvName, setTvName] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
if (!tvName.trim() || !email.trim() || !quantity) {
  alert("Please enter what you want");
} else {
  alert(`TV Name: ${tvName}\nEmail: ${email}\nQuantity: ${quantity}\nThe message we received. We will send a message to your email.`);
}


  };

  // Buy it
  function Buy()
  {
    alert("We're checking if the payment was received. Please be patient")
  }


  return (
    <div className="flex flex-col lg:flex-row p-6 gap-10 bg-white">
     

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10">

  <div className="grid grid-cols-2 md:flex md:flex-col gap-4">
    <img src={imageone} alt="Side view" className="border rounded border-red-500 w-[150px] h-[115px] object-contain cursor-pointer" />
    <img src={imagethree} alt="Side view" className="w-[150px] h-[115px] object-contain rounded cursor-pointer" />
    <img src={imagetwo} alt="Side view" className="w-[150px] h-[115px] object-contain rounded cursor-pointer" />
    <img src={imagefour} alt="Side view" className="w-[150px] h-[115px] object-contain rounded cursor-pointer" />
  </div>


  <div className="w-full max-w-[500px]">
    <img src={nav} alt="Main product" className="w-[400px] object-contain rounded-lg shadow-md" />
  </div>
</div>


       
      <div id='dalab' className="lg:w-1/2 space-y-4">
      
        <div className="flex justify-between items-start">
          <span className="text-gray-600">Brand: LG</span>
          
        </div>

        <h1 className="text-2xl font-bold text-gray-900">LG C2 42 (106CM) 4K SMART OLED EVO TV | WEBOS | CINEMA HDR</h1>
        
        
        <div className="flex text-yellow-500 text-xl">
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
        </div>
        
     
        <ul className="list-disc pl-5 text-gray-700 space-y-1">
          <li>α9 Gen5 AI Processor with AI Picture Pro & AI 4K Upscaling</li>
          <li>Pixel Dimming, Perfect Black, 100% Color Fidelity & Color Volume</li>
          <li>Hands-free Voice Control, Always Ready</li>
          <li>Dolby Vision IQ with Precision Detail, Dolby Atmos, Filmmaker Mode</li>
          <li>Eye Comfort Display: Low Blue Light, Flicker-Free</li>
        </ul>

       
        <div className="space-y-2">
          <div className="flex gap-3">
            <button className="border px-3 py-1 rounded bg-red-500 text-white font-semibold">106 cm (42)</button>
            <button className="border px-3 py-1 rounded hover:bg-gray-100">121 cm (48)</button>
            <button className="border px-3 py-1 rounded hover:bg-gray-100">139 cm (55)</button>
          </div>
          <div className="flex gap-3">
            <button className="border px-3 py-1 rounded hover:bg-gray-100">164 cm (65)</button>
            <button className="border px-3 py-1 rounded hover:bg-gray-100">196 cm (77)</button>
            <button className="border px-3 py-1 rounded hover:bg-gray-100">210 cm (83)</button>
          </div>
        </div>

        
        <div className="flex items-center gap-4 text-lg">
          <span   className="text-red-600 font-bold text-2xl">${count}</span>
          
        </div>
        <div className="flex items-center gap-4">
          <div className="border rounded flex items-center">
            <button onClick={handleminus} className="px-3 py-1">-</button>
            <span className="px-3 py-1 border-x">{x}</span>
            <button onClick={handleAdd} className="px-3 py-1">+</button>
          </div>
          <button onClick={Buy} className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700">Buy Now</button>
          <button onClick={Clickit} className="border border-red-600 px-6 py-2 rounded text-red-600 hover:bg-red-50">Add to Cart</button>
        </div>

       
        <p className="text-xs text-gray-500 mt-4">USDirect of all issues!</p>
      </div>
{/* form xogta */}

     <div
      id="tv"
      className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md hidden"
    >
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-700">
        Order Your TV
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
     
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            TV Name
          </label>
          <input
            type="text"
            placeholder="Enter TV Name"
            value={tvName}
            onChange={(e) => setTvName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

     
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

      
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Quantity
          </label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

      
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Order Now
        </button>
        <button
          type="button"
          onClick={Back}
          className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition"
        >
          Back
        </button>
      </form>
    </div>
    </div>
  );
}

export default Body;