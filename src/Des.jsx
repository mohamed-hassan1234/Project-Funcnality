function Des()
{
// const lawo=document.querySelector("#lawo");
// const kowaad=document.querySelector("#kowaad");
// const sedexaad=document.querySelector("#sedexaad")
  function Specifation(){
    const lawo=document.querySelector("#lawo");
const kowaad=document.querySelector("#kowaad");
const sedexaad=document.querySelector("#sedexaad")
kowaad.classList.add("hidden")
lawo.classList.remove("hidden")
sedexaad.classList.add("hidden");
  }  

  function Description()
  {
    const lawo=document.querySelector("#lawo");
const kowaad=document.querySelector("#kowaad");
const sedexaad=document.querySelector("#sedexaad")
kowaad.classList.remove("hidden")
lawo.classList.add("hidden")
sedexaad.classList.add("hidden")
  }
  function Reviews()
  {
    const lawo=document.querySelector("#lawo");
const kowaad=document.querySelector("#kowaad");
const sedexaad=document.querySelector("#sedexaad")
     kowaad.classList.add("hidden")
lawo.classList.add("hidden")
sedexaad.classList.remove("hidden")
  }
    return <>
    <div>
        <div className="flex justify-center gap-20 mb-10 ">
            <button onClick={Description} className="cursor-pointer border-b-2 border-red-500">Description</button>
            <button onClick={Specifation} className="cursor-pointer border-b-2 border-red-500">Specifation</button>
            <button onClick={Reviews} className="cursor-pointer border-b-2 border-red-500">Reviews</button>
        </div>

        {/* descriptiom midda kowad */}
       <div id="kowaad" className="text-center px-6 py-8 bg-white rounded-lg shadow-md max-w-3xl mx-auto">
  <p className="text-lg text-gray-800 leading-relaxed mb-6">
    The LG C2 42 (106cm) 4K Smart OLED evo TV is the best all-around OLED TV we've tested. Although all OLEDs deliver <br />
    similar fantastic picture quality, this one stands out for its value because it has many gaming-oriented features that are <br />
    great for gamers.
  </p>

  <p className="text-sm text-gray-600 leading-relaxed">
    *Only 65G2 is shown in the image for example purposes. All 2022 LG OLED models feature eco-friendly packaging.<br />
    **65C2 Stand model is at a minimum 39% lighter than the C1 series.<br />
    ***The 'Reducing CO2' footprint label applies to 65C2 only. All other C2 models feature a 'CO2 Measured' label.<br />
    ****UL ECV certification based on TV frame and back cover. Percentage of recycled content varies by model and size.
    <a href="#" className="text-blue-600 hover:underline ml-1">More ...</a>
  </p>

</div>
{/* midka lawad */}
<div id="lawo" className="text-center px-6 py-8 bg-white rounded-lg shadow-md max-w-3xl mx-auto hidden">
  <p className="text-lg text-gray-800 leading-relaxed mb-6">
    The Samsung QN90C Neo QLED 55" TV is a premium choice for those seeking top-tier brightness and contrast. With advanced <br />
    Mini LED technology and AI-driven processing, it delivers outstanding image quality in both bright and dark environments. <br />
    Ideal for movie lovers and sports fans alike.
  </p>

  <p className="text-sm text-gray-600 leading-relaxed">
    *QN90C model includes a solar-powered remote control to reduce battery waste.<br />
    **Model weight is approximately 35% less compared to the previous QN90B series.<br />
    ***Certified for low blue light emissions, ensuring eye comfort during long viewing sessions.<br />
    ****Packaging made with up to 50% recycled materials and printed with soy ink.
    <a href="#" className="text-blue-600 hover:underline ml-1">Learn more</a>
  </p>
</div>

{/* Sedexaas */}
<div id="sedexaad" className="text-center px-6 py-8 bg-white rounded-lg shadow-md max-w-3xl mx-auto hidden">
  <p className="text-lg text-gray-800 leading-relaxed mb-6">
    The Sony Bravia XR A80L 55" OLED TV offers exceptional cinematic viewing with deep blacks and vibrant colors. <br />
    Powered by the Cognitive Processor XR, it intelligently enhances scenes for lifelike detail and immersive sound. <br />
    A top pick for home theater enthusiasts and PlayStation 5 owners.
  </p>

  <p className="text-sm text-gray-600 leading-relaxed">
    *Bravia XR A80L supports HDMI 2.1 features like VRR and ALLM for smooth next-gen gaming.<br />
    **Acoustic Surface Audio+ technology makes sound come directly from the screen.<br />
    ***Energy-efficient panel design lowers power consumption without compromising performance.<br />
    ****Eco packaging and parts made from recycled plastic.
    <a href="#" className="text-blue-600 hover:underline ml-1">See details</a>
  </p>
</div>



    </div>
    
    </>
}

export default Des