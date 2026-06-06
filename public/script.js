async function loadBlogs() {
    const res = await fetch("/api/blogs");
    const blogs = await res.json();
  
    document.getElementById("blogs").innerHTML = blogs.map(blog => `
      <div class="blog-card">
        <h3>${blog.title}</h3>
        <div class="meta">By ${blog.author}</div>
        <p>${blog.content}</p>
  
        <div class="comment-box">
          <input id="c-${blog.id}" placeholder="Write comment..." />
          <button onclick="addComment(${blog.id})">Post</button>
        </div>
  
        <div id="comments-${blog.id}"></div>
      </div>
    `).join("");
  
    blogs.forEach(loadComments);
  }
  
  async function createBlog() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const content = document.getElementById("content").value;
  
    await fetch("/api/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, author, content })
    });
  
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("content").value = "";
  
    loadBlogs();
  }
  
  async function addComment(blogId) {
    const text = document.getElementById(`c-${blogId}`).value;
  
    await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, BlogId: blogId })
    });
  
    document.getElementById(`c-${blogId}`).value = "";
    loadComments({ id: blogId });
  }
  
  async function loadComments(blog) {
    const res = await fetch(`/api/comments/${blog.id}`);
    const comments = await res.json();
  
    document.getElementById(`comments-${blog.id}`).innerHTML =
      comments.map(c => `<div class="comment">💬 ${c.text}</div>`).join("");
  }
  
  loadBlogs();