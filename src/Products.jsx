import { useState } from "react";

function Products(props)
{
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
  function Back()
  {
 const chart=document.querySelector(`#chart-${props.id}`)
    const tv=document.querySelector(`#tv1-${props.id}`)
    chart.classList.remove("hidden")
    tv.classList.add("hidden")
  }

  function Clickit()
  {
    const chart=document.querySelector(`#chart-${props.id}`)
    const tv=document.querySelector(`#tv1-${props.id}`)
    chart.classList.add("hidden")
    tv.classList.remove("hidden")
  }
    return <>
    <div  id={`chart-${props.id}`}>
  

  <div className="bg-gray-300 w-[320px]  mt-6 rounded-lg  ">
    <div className="flex justify-between px-3 pt-3">
      <button className="bg-green-500 text-white px-9 py-1 rounded-[11px]">{props.name}</button>
      <i className="fa-solid fa-heart text-red-500 text-xl  border border-red-500 rounded-full w-5 h-7 flex items-center justify-center shadow-sm hover:bg-red-100 transition"></i>

    </div>

    <img src={props.img} alt="" className="w-full h-48 object-cover mt-2" />

    <div className="text-center mt-2 mb-4">
      <button onClick={Clickit} className="bg-white px-12 p-2 rounded-2xl mb-4 mt-1">
        <i className="fa-solid fa-cart-shopping mr-2"></i>
        {props.add}
      </button>
    </div>
  </div>

  <p className=" ml-[95px] mt-4 text-lg font-medium">{props.type}</p>
  <h1 className="  text-xl font-bold text-green-700 ml-[120px]">{props.price}</h1>
</div>

            {/* form  xogta*/}
 <div
     id={`tv1-${props.id}`}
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


    
    </>
}

export default Products