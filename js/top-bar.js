document.body.insertAdjacentHTML("afterbegin", `
  <div class="top-bar">
    <div class="left-section">
      <div class="logo">
        <a href="/"><img src="/top bar images/logo.jpeg" class="logo-img" alt="S-NET home"></a>
      </div>
      <button class="top-bar-buttons">Browse Stories</button>
      <button class="top-bar-buttons">Writers</button>
      <button class="top-bar-buttons">About</button>
      <button class="top-bar-buttons">Community</button>
    </div>
    <div class="middle-section">
      <input class="search-bar" type="search" placeholder="Search">
      <button class="top-bar-buttons">
        <img src="/top bar images/search-icon.png" class="search-icon" alt="Search">
      </button>
    </div>
    <div class="right-section">
      <button class="top-bar-buttons">For Writers</button>
      <div class="collection">
        <a href="/html/collection.html" class="top-bar-buttons">Collection</a>
        <div class="collection-quantity js-collection-quantity">0</div>
      </div>
      <button class="top-bar-buttons">Tip & Support</button>
      <a href="/html/login.html" class="top-bar-buttons">Sign in</a>
    </div>
  </div>
`);