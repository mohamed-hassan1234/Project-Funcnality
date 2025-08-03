import visa from "./images/visa.jpg"
import visa1 from "./images/visa1.png"
import visa2 from "./images/visa2.jpg"
import visa3 from "./images/visa3.png"
function Footer()
{

    function Send()
    {
        alert("We are happy to become your customer and use your services")
    }

    return <>
     <div className="bg-gray-900 text-white pt-10 pb-6 px-4">
      {/* Newsletter */}
      <div className="flex flex-col md:flex-row items-center justify-between border-b border-gray-700 pb-6 mb-8">
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-semibold">Join our newsletter and get offers</h2>
          <p className="text-sm text-gray-400">Sign up our newsletter</p>
        </div>
        <div className="flex">
          <input
            type="email"
            placeholder="Enter The Advice you want to suggest"
            className="px-4 py-2 rounded-l-md outline-none text-gray-900 w-64 bg-white"
          />
          <button onClick={Send} className="bg-red-500 text-white px-5 py-2 rounded-r-md hover:bg-red-600 transition">
            Send
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 text-sm mb-10">
       
        <div>
          <h3 className="font-semibold text-white mb-3">ABOUT US</h3>
          <p className="text-gray-400 mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris aliquet lacinia nulla ut laoreet.
          </p>
          <div className="flex gap-3 text-xl text-gray-400">
           
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">INFORMATION</h3>
          <ul className="space-y-2 text-gray-400">
            <li>About</li>
            <li>Delivery information</li>
            <li>Privacy Policy</li>
            <li>Sales</li>
            <li>Terms & Conditions</li>
            <li>EMI Payment</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">ACCOUNT</h3>
          <ul className="space-y-2 text-gray-400">
            <li>My Account</li>
            <li>My Orders</li>
            <li>Returns</li>
            <li>Shipping</li>
            <li>Wishlist</li>
            <li>Account Details</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">STORE</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Affiliate</li>
            <li>Discounts</li>
            <li>Sale</li>
            <li>Contact</li>
            <li>All Collections</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">CONTACT US</h3>
          <p className="text-gray-400 mb-2">
            If you have any query, please contact us<br />
            <span className="text-red-400">needus@gmail.com</span>
          </p>
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            
            <span>California, USA</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
       
            <span>+251612560774</span>
          </div>
        </div>
      </div>

    
      <div className="border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-around items-center text-xs text-gray-500">
        <div>© Copyright 2022. All Right Reserved</div>
        <div className="mt-2 md:mt-0 flex gap-2">
          <img src={visa} alt="Visa" className="h-5" />
          <img src={visa1} alt="MasterCard" className="h-5" />
          <img src={visa2} alt="Amex" className="h-5" />
          <img src={visa3} alt="Paypal" className="h-5" />
        </div>
      </div>
    </div>
    </>
}

export default Footer