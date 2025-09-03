export default function About() {
  return (
    <div className="h-[calc(100vh-62px)] flex flex-col items-center justify-center bg-zinc-950 text-zinc-100 px-6">
      <h1 className="text-5xl pb-20">Your Shopping Cart</h1>

      <div className="flex items-start gap-6 rounded-lg border border-zinc-800 bg-zinc-900">
        <div className="w-1/4 m-6 rounded-lg overflow-hidden">
          <img
            src="/src/assets/images/shoes.jpg"
            alt=""
            className="w-full object-cover"
          />
        </div>

        <div className="flex-1 p-6 text-zinc-200">
          <h2 className="text-4xl font-semibold mb-3">Shoes</h2>
          <p className="text-zinc-400 text-xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
            semper metus eu purus euismod, vel porttitor orci bibendum.
            Suspendisse nulla diam, loboruat, aliquet quam quis, ultrices mi
            egestas. Integer rutrum convallis bibendum. Ut faucibus pretium
            magna. imperdiet ante a elit ornare elementum. Aliquam massa mauris,
            condimentum eget
          </p>
          <h1 className="text-2xl font-bold text-zinc-300 py-6">Rp. 700.000</h1>
        </div>
      </div>

      <div className="absolute bottom-6 text-sm text-zinc-500">
        © {new Date().getFullYear()} Sulthan — All rights reserved.
      </div>
    </div>
  );
}
