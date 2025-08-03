import Body from "./Body"
import Des from "./Des"
import Header from "./Header"
import Products from "./Products"
import Related from "./Related"
import Section from "./Section"
import imageone1 from './images/one.png'
import imageone2 from './images/two.png'
import imageone3 from './images/three.png'
import imageone4 from './images/four.png'
import imageone5 from './images/image11.png'
import Footer from "./Footer"
import TvOrderForm from "./TvOrderForm"

function App()
{
  return <>
  <Header/>
  <Section/>
  <Body/>
  
  <Des/>
  <Related/>
<div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 max-w-7xl mx-auto justify-items-center">

  <Products id="1" name="NEW" img={imageone1} add="Add to Cart" type="Classic OLED TV" price="$705" />
  <Products id="2" name="HOT" img={imageone2} add="Buy Now" type="Smart LED 4K" price="$820" />
  <Products id="3" name="SALE" img={imageone3} add="Add to Basket" type="Gaming Monitor" price="$599" />
  <Products id="4" name="LIMITED" img={imageone4} add="Pre Order" type="Frameless Display" price="$950" />
  <Products id="5" name="TRENDING" img={imageone5} add="Add to Wishlist" type="Mini-LED Pro" price="$1,100" />
  <Products id="6" name="NEW" img={imageone1} add="Add to Cart" type="Classic OLED TV" price="$705" />
</div>

<Footer/>
<TvOrderForm/>
  </>

}
export default App