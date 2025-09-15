import { useState } from "react";

const posts = [
  {
    id: 1,
    title: "Getting Started with React",
    category: "Tech",
    description: "Learn the basics of React and how to get started quickly.",
    date: "2025-09-01",
    image: "https://via.placeholder.com/400x200?text=React",
  },
  {
    id: 2,
    title: "My Trip to Paris",
    category: "Travel",
    description: "Exploring the beauty, culture, and food of Paris.",
    date: "2025-08-15",
    image: "https://via.placeholder.com/400x200?text=Paris",
  },
  {
    id: 3,
    title: "Top 10 Healthy Foods",
    category: "Food",
    description: "A list of the top 10 healthy foods you should include in your diet.",
    date: "2025-08-20",
    image: "https://via.placeholder.com/400x200?text=Food",
  },
  {
    id: 4,
    title: "Advanced Node.js Tips",
    category: "Tech",
    description: "Tips and tricks for building scalable Node.js backends.",
    date: "2025-09-10",
    image: "https://via.placeholder.com/400x200?text=Node",
  },
];

export default function BlogHome() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(3);

  // فلترة البوستات
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || post.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-blue-600">My Blog</h1>
        <p className="text-gray-600">Sharing thoughts, travel, and tech tips</p>
      </header>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-2 border rounded-md"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded-md"
        >
          <option value="All">All</option>
          <option value="Tech">Tech</option>
          <option value="Travel">Travel</option>
          <option value="Food">Food</option>
        </select>
      </div>

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <p className="text-center text-gray-500">No posts found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.slice(0, visible).map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img src={post.image} alt={post.title} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <p className="text-gray-600 mb-2">{post.description}</p>
                <span className="text-sm text-gray-400">{post.date}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Show More */}
      {visible < filteredPosts.length && (
        <div className="text-center mt-6">
          <button
            onClick={() => setVisible((prev) => prev + 3)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Show More
          </button>
        </div>
      )}
    </div>
  );
}
