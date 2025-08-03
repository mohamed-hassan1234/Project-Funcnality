import { useState } from 'react';

 function TvOrderForm() {
  const [tvName, setTvName] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`TV Name: ${tvName}, Email: ${email}, Quantity: ${quantity}`);
    alert('Your order has been placed!');
    // You can also clear the form after submission if needed
    setTvName('');
    setEmail('');
    setQuantity(1);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md hidden">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-700">Order Your TV</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
      
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">TV Name</label>
          <input
            type="text"
            placeholder="Enter TV Name"
            value={tvName}
            onChange={(e) => setTvName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

      
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Order Now
        </button>
      </form>
    </div>
  );
}

export default TvOrderForm
