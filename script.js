document.addEventListener("DOMContentLoaded", function () {
  const apiKey = "5f2404f39c634f6ab5c2f1ca79a9580c";
  const getNewsBtn = document.getElementById("getNewsBtn");

  getNewsBtn.addEventListener("click", () => {
    const search = document.getElementById("search").value.trim();
    const country = document.getElementById("country").value;
    const category = document.getElementById("category").value;

    const baseURL = search === "" 
      ? "https://newsapi.org/v2/top-headlines" 
      : "https://newsapi.org/v2/everything";

    let url;

    if (baseURL.includes("everything")) {
      url = `${baseURL}?q=${encodeURIComponent(search)}&language=en&apiKey=${apiKey}`;
    } else {
      url = `${baseURL}?country=${country}&category=${category}&apiKey=${apiKey}`;
      if (search) {
        url += `&q=${encodeURIComponent(search)}`;
      }
    }

    console.log("Final API endpoint:", baseURL);
    console.log("Final API URL:", url);

    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then(data => {
        console.log(data);
        const newsList = document.getElementById("newsList");
        newsList.innerHTML = "";

        if (!data.articles || data.articles.length === 0) {
          newsList.innerHTML = `
            <p>No news found for the given filters.</p>
            <p>🔍 Try changing the category or using different keywords.</p>
          `;
          return;
        }

        data.articles.forEach(article => {
          const div = document.createElement("div");
          div.classList.add("news-item");

          const title = article.title || "no title available";
          const description = article.description || "No description available.";
          const publishedAt = article.publishedAt
            ? new Date(article.publishedAt).toLocaleString()
            : "Unknown date";

          div.innerHTML = `
            <h3>${title}</h3>
            <p>${description}</p>
            <p><em>Published at: ${publishedAt}</em></p>
            ${article.urlToImage ? `<img src="${article.urlToImage}" alt="News Image" style="width:100%; max-height:200px;">` : ""}
            <a href="${article.url}" target="_blank">Read more</a>
          `;
          newsList.appendChild(div);
        });
      })
      .catch(error => {
        console.error("Fetch error:", error);
        document.getElementById("newsList").innerHTML =
          "<p>Error loading news. Check API key and internet connection.</p>";
      });
  });

  // 🌗 Theme Toggle Logic
  const toggleButton = document.getElementById("toggleTheme");
  toggleButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    document.body.classList.toggle("light-mode");
  });
});
