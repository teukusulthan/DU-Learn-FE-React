import { Link, Outlet } from "react-router-dom";

export const productData = [
  {
    id: 1,
    image: "/src/assets/images/shoes.jpg",
    name: "Shoes",
    price: 700000,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque semper metus eu purus euismod, vel porttitor orci bibendum. Suspendisse nulla diam, loboruat, aliquet quam quis, ultrices mi egestas. Integer rutrum convallis bibendum. Ut faucibus pretium magna. imperdiet ante a elit ornare elementum. Aliquam massa mauris, condimentum eget ",
  },
  {
    id: 2,
    image: "/src/assets/images/sunglasses.jpg",
    price: 50000,
    name: "Sunglasses",
    description:
      "Ut pharetra mollis egestas. Integer rutrum convallis bibendum. Ut faucibus pretium magna, vitae interdum ipsum ullamcorper ac. Duis imperdiet ante a elit ornare elementum. Aliquam massa mauris, condimentum eget fringilla eget, interdum a libero Suspendisse nulla diam, loboruat, aliquet quam quis, ultrices mi egestas. Integer rutrum convallis bibendum.  ",
  },
  {
    id: 3,
    image: "/src/assets/images/umbrella.jpg",
    price: 200000,
    name: "Umbrella",
    description:
      "Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. In eu felis ut dolor elementum pulvinar at sed nisi. Nunc vitae pharetra turpis. Mauris condimentum viverra suscipit. Donec vitae accumsan erat. Vivamus. Donec ligula orci, consequat sed metus quis, laoreet interdum dolor. Etiam vestibulum nibh id porttitor tristique.",
  },
];

export default function Product() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 p-6">
      <h1 className="flex justify-center text-2xl font-semibold pb-8 border-b border-zinc-900 pb-2">
        Products
      </h1>

      <ul className="flex justify-center items-center">
        {productData.map((post) => (
          <li key={post.id}>
            <Link
              to={`/products/${post.id}`}
              className="flex justify-center rounded-lg bg-zinc-950 py-6 px-4 text-zinc-300 hover:bg-zinc-900 hover:text-white transition"
            >
              {post.name}
            </Link>
          </li>
        ))}
      </ul>

      <div className=" border-t border-zinc-900 pt-6">
        <Outlet />
      </div>
    </div>
  );
}
