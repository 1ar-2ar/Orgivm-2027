import Image from "next/image"

export default function MerchPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 text-white">
      <div className="mx-auto max-w-6xl px-6">

        {/* Page title */}
        <h1 className="mb-8 text-center text-5xl font-bold uppercase md:text-7xl">
          Merch
        </h1>

        <div className="mx-auto mb-16 h-px w-24 bg-red-700" />

        {/* Product grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 max-w-4xl mx-auto">
        
         {/* Product 1 */}
         <div className="overflow-hidden rounded-lg border border-red-900 bg-black/70">
        
          <div className="relative aspect-square w-full">
           <Image
           src="/images/Merch/orgivm-tshirt.jpg"
           alt="Orgivm VI T-Shirt"
           fill
           sizes="(max-width:768px) 100vw, 33vw"
           className="object-contain p-4"
           />
         </div>

         <div className= "p-6 text-center">
          <h2 className="mb-3 text-2xl font-bold uppercase">
            Orgivm VI T-Shirt
          </h2>

          <p className="mb-4 text-gray-400">
          Dress the best with Orgivm T-shirt.
          </p>

          <p className="mb-6 text-xl font-semibold text-red-500">
            Price: 350 NOK
          </p>
  
         </div>

       </div>

        {/* Product 2 - Hot Sauce */}
        <div className="overflow-hidden rounded-lg border border-red-900 bg-black/70">

          <div className="relative aspect-square w-full">
            <Image
              src="/images/Merch/orgivm-hotsauce.jpg"
              alt="Orgivm Hot Sauce"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-contain p-4"
              />
          </div>

          <div className="p-6 text-center">

            <h2 className="mb-3 text-2xl font-bold uppercase">
              Orgivm VI Hot Sauce
            </h2>

            <p className="mb-4 text-gray-400">
              Bring the heat with official Orgivm Hot Sauce.
            </p>

            <p className="mb-6 text-xl font-semibold text-red-500">
              Price: 200 NOK
            </p>

          </div>
         </div>   

      </div>

      {/*Merch reservations */}
      <div className="mt-16 text-center">
        <h2 className="mb-4 text-3xl font-bold upppercase">
          Merch Enquires
        </h2>
      

       <p className="mb-8 text-gray-300">
        Interested in our merchandise?
    Contact us to enquire about availability,
    sizes and reservations.
       </p>

       <a
       href={`mailto:orgivmsatanicvm@gmail.com?subject=${encodeURIComponent("Orgivm Merch Enquiry")}&body=${encodeURIComponent(`Hello Orgivm!
        I am interested in the following merchandise
        
        Product:
        Size (if applicable):
        Quantity:`
      )}`}
       className="inline-block rounded border border-red-800 bg-red-900 px-12 py-4 text-lg font-bold uppercase text-white transition hover:bg-red-700">
        Enquire / Reserve
       </a>

    </div>

   </div>
  </main>
 );     
}
      