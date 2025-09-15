import './index.css'
import './APP.css'
import { useState } from "react";

const posts = [
  {
    id: 1,
    title: "Getting Started with React",
    category: "Tech",
    date: "2025-09-01",
    description: "Learn the basics of React and how to get started quickly.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Exploring Japan",
    category: "Travel",
    date: "2025-08-21",
    description: "Travel guide and tips for exploring the beautiful country of Japan.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Healthy Recipes",
    category: "Food",
    date: "2025-07-15",
    description: "Easy and tasty food ideas to keep you energized.",
    image: "https://images.unsplash.com/photo-1556911073-52527ac437f5?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    title: "Mastering Node.js",
    category: "Tech",
    date: "2025-09-10",
    description: "A deep dive into Node.js and building scalable apps.",
    image: "https://images.unsplash.com/photo-1581091870622-81db56d71f4f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Hiking in the Alps",
    category: "Travel",
    date: "2025-06-12",
    description: "Experience the beauty and adventure of the Alps.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    title: "Street Food Around the World",
    category: "Food",
    date: "2025-05-03",
    description: "Discover the best street food cultures from different countries.",
    image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || post.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen p-6 bg-gray-900">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-2 tracking-wide text-white">My Blog</h1>
        <p className="text-gray-300 text-lg">Sharing thoughts, travel, and tech tips</p>
      </header>

      {/* Search + Filter */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-600 bg-gray-800 text-white w-72 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-600 bg-gray-800 text-white transition"
        >
          <option>All</option>
          <option>Tech</option>
          <option>Travel</option>
          <option>Food</option>
        </select>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <div key={post.id} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h2 className="text-xl font-bold mb-2 text-white">{post.title}</h2>
                <p className="text-gray-300 mb-3">{post.description}</p>
                <p className="text-sm text-gray-500">{post.date}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-400 col-span-3">No posts found.</p>
        )}
      </div>

      {/* Show More Button */}
      <div className="flex justify-center mt-8">
        <button className="px-6 py-2 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-500 transition">Show More</button>
      </div>
    </div>
  );
}
