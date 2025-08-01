import React, { useEffect, useState } from 'react';

function Blogsearch() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  const blogId = "2399953"; // Example blog ID: Blogger Buzz
  const apiKey = "AIzaSyBQ5F03lV2Fc8NPEEMrGHv_TIi1xNCituA";

  useEffect(() => {
    fetch(`https://www.googleapis.com/blogger/v3/blogs/${blogId}/posts?key=${apiKey}`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setPosts(data.items || []);
      })
      .catch((err) => {
        setError(err.message);
        console.error("Fetch error:", err);
      });
  }, []);

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Blogger Posts</h1>
      <ul className="space-y-2">
        {posts.map((post) => (
          <li key={post.id} className="border p-3 rounded shadow">
            <a href={post.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold">
              {post.title}
            </a>
            <p className="text-sm text-gray-500">{new Date(post.published).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Blogsearch;
