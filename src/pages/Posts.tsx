import { Link, Outlet } from "react-router-dom";

export const postData = [
  {
    id: 1,
    title: "Cara Belajar React Tanpa Sakit Kepala",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque semper metus eu purus euismod, vel porttitor orci bibendum. Suspendisse nulla diam, lobortis a dignissim id, bibendum ut justo. Nam at pharetra nibh. Integer condimentum congue sapien vitae laoreet. Donec leo nisl, tincidunt in cursus eu, ornare in enim. Curabitur non sem dignissim, tempor sapien id, ultricies leo. In ex est, condimentum eu accumsan non, finibus at dui. Donec feugiat metus in tellus mollis commodo. Integer mollis vulputate lorem, sit amet facilisis lectus tempus quis. Cras eu est vitae urna egestas dapibus. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. In eu felis ut dolor elementum pulvinar at sed nisi. Nunc vitae pharetra turpis. Mauris condimentum viverra suscipit. Donec vitae accumsan erat. Vivamus ligula augue, aliquam et erat nec, lobortis sodales mauris. Curabitur ac orci at nisl rhoncus porttitor at quis nibh. Etiam eu dui eget lectus feugiat maximus. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Phasellus eget nibh quis tellus lacinia condimentum. Nulla eu ipsum enim. Nunc ut sem consequat, aliquet quam quis, ultrices mi.",
  },
  {
    id: 2,
    title: "Cara Menghindari Kebotakan Akibat Express JS",
    description:
      "Ut pharetra mollis egestas. Integer rutrum convallis bibendum. Ut faucibus pretium magna, vitae interdum ipsum ullamcorper ac. Duis imperdiet ante a elit ornare elementum. Aliquam massa mauris, condimentum eget fringilla eget, interdum a libero. Donec commodo velit non venenatis suscipit. Praesent suscipit tincidunt enim elementum volutpat. Nullam lobortis et enim a posuere. Suspendisse eu diam consequat, mollis urna non, tempus orci. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Quisque quis urna quis nulla venenatis tempor vitae non odio. Morbi ac faucibus urna, sit amet molestie mi. Mauris non massa vitae lectus luctus eleifend sed a turpis. Vestibulum elementum velit et tincidunt efficitur. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Pellentesque nec imperdiet quam.",
  },
  {
    id: 3,
    title: "Penanganan Kejang Kejang akibat JavaScript",
    description:
      "Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. In eu felis ut dolor elementum pulvinar at sed nisi. Nunc vitae pharetra turpis. Mauris condimentum viverra suscipit. Donec vitae accumsan erat. Vivamus ligula augue, aliquam et erat nec, lobortis sodales mauris. Curabitur ac orci at nisl rhoncus porttitor at quis nibh. Etiam eu dui eget lectus feugiat maximus. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Phasellus eget nibh quis tellus lacinia condimentum. Nulla eu ipsum enim. Nunc ut sem consequat, aliquet quam quis, ultrices mi. Ut sodales vitae ex vitae sodales. Nulla sit amet enim metus. Donec ligula orci, consequat sed metus quis, laoreet interdum dolor. Etiam vestibulum nibh id porttitor tristique.",
  },
];

export default function Posts() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 p-6">
      <h1 className="flex justify-center text-2xl font-semibold pb-8 border-b border-zinc-900 pb-2">
        My Posts
      </h1>

      <ul className="space-y-3">
        {postData.map((post) => (
          <li key={post.id}>
            <Link
              to={`/posts/${post.id}`}
              className="flex justify-center rounded-lg bg-zinc-950 px-4 py-3 text-zinc-300 hover:bg-zinc-900 hover:text-white transition"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 border-t border-zinc-900 pt-6">
        <Outlet />
      </div>
    </div>
  );
}
