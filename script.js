/**
 * HOPE PAGES — COMPLETE JAVASCRIPT
 * Vanilla JS for:
 *  1. Configurable Book & Blog Data (English & Tamil)
 *  2. Amazon Affiliate & Gumroad Product Integration
 *  3. Horizontal Snap Carousel Navigation
 *  4. Live Client-Side Search + Mobile Menu
 *  5. Contact Form Validation & mailto:hopepages2022@gmail.com Integration
 *  6. Accessible Blog Reader & Legal Policy Modals
 */

'use strict';

/* ==========================================================================
   1. SITE CONFIGURATION (EDIT YOUR LINKS, EMAIL & AFFILIATE TAG HERE)
   ========================================================================== */
const SITE_CONFIG = {
  amazonAffiliateTag: 'hopepages-21', // Replace with your Amazon Associates tag
  followUrl: 'https://www.amazon.in/stores/author/B0CGZGFM3H', // Replace with your main Follow destination
  socialLinks: {
    instagram: 'https://www.instagram.com/_hope_pages',
    youtube: 'https://youtube.com/@kidspark-123?si=Qegka-gsSL0_V1my',
  },
  contactEmail: 'hopepages2022@gmail.com', // Destination email for the Contact Form
  // Optional: Add a form endpoint (e.g. Formspree, Web3Forms) to send directly without opening an email app
  contactFormEndpoint: '',
};

/**
 * Helper: Safely appends your Amazon affiliate tag if a real Amazon product URL is provided.
 */
function buildAmazonAffiliateUrl(baseUrl) {
  if (!baseUrl || baseUrl === '#') return '#amazon-books-section';
  try {
    const url = new URL(baseUrl);
    if (SITE_CONFIG.amazonAffiliateTag) {
      url.searchParams.set('tag', SITE_CONFIG.amazonAffiliateTag);
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
}

/* ==========================================================================
   2. BOOK CATALOG DATA (EASY TO UPDATE / REPLACE)
   - type: 'gumroad' | 'amazon' | 'free'
   ========================================================================== */
const BOOKS_DATA = [
  {
    id: 'bk-1',
    title: 'சிறகுகள் முளைக்கும் நேரம்',
    englishSubtitle: 'Time to Grow Wings',
    category: 'Tamil Inspirational',
    sections: ['recommended'],
    rank: 2,
    cover: 'https://m.media-amazon.com/images/I/8106krUbQxL._SL1500_.jpg',
    description: 'வறுமை அவனது கல்வியைப் பறித்தது',
    priceLabel: '₹49',
    type: 'amazon',
    url: 'https://www.amazon.in/dp/B0HNQZLVN4', // Replace with your actual Gumroad product URL
    ctaText: 'Buy Now',
    keywords: ["சிறகுகள் முளைக்கும் நேரம்", "hari prasath", "கல்வி ஊக்கம்", "வாழ்க்கை முன்னேற்றம்", "Tamil inspirational book", "motivational Tamil book", "education and success", "overcoming poverty"]
  },
  {
    id: 'bk-2',
    title: 'ஏழ்மையில் பிறந்தேன் உன்னதம் நோக்கி சென்றேன்',
    englishSubtitle: 'Echoes of Emotion',
    category: 'Family & Fiction',
    sections: ['recommended'],
    rank: 1,
    cover: 'https://m.media-amazon.com/images/I/818w8gx2eCL._SL1500_.jpg',
    description: 'நான் பிறந்தது ஏழ்மையில், வசதியில்லாமல்,',
    priceLabel: '₹69',
    type: 'amazon',
    url: 'https://www.amazon.in/dp/B0FK2J48ZH',
    ctaText: 'Buy Now',
    keywords: ["ஏழ்மையில் பிறந்தேன்", "hari prasath", "வாழ்க்கை வெற்றி", "உழைப்பின் உயர்வு", "Tamil inspirational novel", "poverty to success", "motivational life story", "self improvement"]
  },
  {
    id: 'bk-3',
    title: 'வெற்றி உன்னிடம்',
    englishSubtitle: 'Born in Humble Beginnings',
    category: 'Motivational',
    sections: ['recommended'],
    cover: 'https://m.media-amazon.com/images/I/71HNowMYhwL._SL1500_.jpg',
    description: 'இந்த சமுதாயத்தில் ஒரு குடும்பம் முன்னேற வேண்டும்',
    priceLabel: '₹69',
    type: 'amazon',
    url: 'https://www.amazon.in/dp/B0CJQ4NZDG',
    ctaText: 'Buy Now',
    keywords: ["vetri unnidam","hari prasath", "வெற்றி பெறுவது எப்படி", "தன்னம்பிக்கை வளர்ச்சி", "Tamil motivational book", "success motivation", "self confidence", "personal development"]
  },
  {
    id: 'bk-4',
    title: 'உடைந்த வளையல்',
    englishSubtitle: 'Kids Fruits Coloring Book',
    category: 'Kids Books',
    sections: ['recommended'],
    rank: 3,
    cover: 'https://m.media-amazon.com/images/I/71bJXgx6RLL._SL1500_.jpg',
    description: 'சிறிய வீடு… சிறிய ஆசைகள்… ஆனால் பெரிய அன்பு.',
    priceLabel: '₹59',
    type: 'amazon',
    url: 'https://www.amazon.in/dp/B0GS8VLLQ4',
    ctaText: 'Buy Now',
    keywords: ["உடைந்த வளையல்", "hari prasath", "குடும்ப அன்பு", "உணர்ச்சிக் கதை", "Tamil family novel", "emotional Tamil story", "family love story", "Tamil fiction book"]
  },
  {
    id: 'bk-5',
    title: 'உணர்வு இல்லம்',
    englishSubtitle: 'When Nobody Believed',
    category: 'Inspirational',
    sections: ['recommended'],
    cover: 'https://m.media-amazon.com/images/I/710j19JPLRL._SL1500_.jpg',
    description: 'தோல்வி எதுவும் கடைசி இல்லை',
    priceLabel: '₹65',
    type: 'amazon',
    url: 'https://www.amazon.in/dp/B0F826MVKM', // Replace with your specific Amazon product URL
    ctaText: 'Buy Now',
    keywords: ["உணர்வு இல்லம்", "hari prasath",  "தோல்வியில் வெற்றி", "தன்னம்பிக்கை கதை", "Tamil inspirational story", "never give up", "overcoming failure", "motivational reading"]

  },
  {
    id: 'bk-6',
    title: 'Kids Fruits Coloring Book for free',
    englishSubtitle: 'Kids Fruits Coloring Book for free',
    category: 'Free Books',
    sections: ['free', 'kids'],
    cover: 'https://public-files.gumroad.com/5q52hk4nbcqunmtd6izwbz8xood7',
    description: 'A fun fruit coloring book with 20 pages of simple fruit illustrations for kids to color and enjoy.',
    priceLabel: 'Free',
    type: 'free',
    url: 'https://hopepages.gumroad.com/l/kids-free-activity-book', // Replace with your authorized PDF path
    ctaText: 'Free Download',
    keywords: ["பழங்கள் வண்ணம் தீட்டுதல்", "குழந்தைகள் ஓவியம்", "பழங்களின் பெயர்கள்", "free fruit coloring book", "kids coloring pages", "preschool activities", "fruit activity book"]
  },
  {
    id: 'bk-7',
    title: 'தெனாலி ராமன் சிறந்த 15 கதைகள்',
    englishSubtitle: 'Moral Stories for Children',
    category: 'kids Books',
    sections: [ 'kids'],
    cover: 'https://m.media-amazon.com/images/I/71a8x+jlsPL._SL1500_.jpg',
    description: 'ஒவ்வொரு கதையும் ஒரு முக்கியமான பாடத்தை வழங்குகிறது',
    priceLabel: '₹51',
    type: 'amazon',
    url: 'https://www.amazon.in/dp/B0CGV82CHS',
    ctaText: 'Buy Now',
    keywords: ["தெனாலி ராமன் கதைகள்", "சிறுவர் நீதிக் கதைகள்", "தமிழ் சிறுவர் கதைகள்", "Tenali Raman stories", "Tamil moral stories", "bedtime stories for kids", "children storybook"]
  },
  {
    id: 'bk-8',
    title: 'சிறுவர் கதைகள்',
    englishSubtitle: 'Morning Devotional Reflections',
    category: 'Kids Books',
    sections: ['kids'],
    cover: 'https://m.media-amazon.com/images/I/71JUc-06KkL._SL1500_.jpg',
    description: 'சிறுவர்களுக்கான அற்புதமான கதைகளின் தொகுப்பு!',
    priceLabel: '₹59',
    type: 'amazon',
    url: 'https://www.amazon.in/dp/B0CGVFW35C',
    ctaText: 'Buy Now',
    keywords: ["சிறுவர் கதைகள்", "குழந்தைகள் நீதிக் கதைகள்", "தமிழ் குழந்தை இலக்கியம்", "Tamil stories for kids", "children moral stories", "Tamil storybook", "kids reading books"]
  },
  {
    id: 'bk-9',
    title: 'விடுதலைப் போராட்டக் வீரர்கள் பற்றிய கட்டுரை',
    englishSubtitle: 'Alphabet & Nature Activity Workbook',
    category: 'Kids Books',
    sections: ['kids'],
    cover: 'https://m.media-amazon.com/images/I/71nZRO44wKL._SL1500_.jpg',
    description: 'வீர பாண்டிய கட்டபொம்மன் பற்றிய கட்டுரை',
    priceLabel: '₹88',
    type: 'amazon',
    url: 'https://www.amazon.in/dp/B0CJJTJT68',
    ctaText: 'Buy Now',
    keywords: ["விடுதலைப் போராட்ட வீரர்கள்", "வீரபாண்டிய கட்டபொம்மன்", "இந்திய சுதந்திரப் போராட்டம்", "Indian freedom fighters", "Veerapandiya Kattabomman", "Indian history for students", "Tamil educational book"]
  },
  {
    id: 'bk-10',
    title: 'புலிகளின் நேசம்',
    englishSubtitle: 'The Purposeful Reader’s Guide',
    category: 'Kids Books',
    sections: ['kids'],
    cover: 'https://m.media-amazon.com/images/I/81VOIXaPERL._SY425_.jpg',
    description: 'புலிகளின் நேசம் பகுதி 01',
    priceLabel: '₹69',
    type: 'amazon',
    url: 'https://www.amazon.in/dp/B0CHPDPQHC',
    ctaText: 'Buy Now',
    keywords: ["புலிகளின் நேசம்", "புலிகள் பற்றிய கதை", "வனவிலங்கு நேசம்", "tiger story book", "tigers for children", "wildlife stories", "Tamil animal story"]
  },
  {
    id: 'bk-11',
    title: 'Good Habits for Little Kids - Little Staeps, Happy Lives!',
    englishSubtitle: 'Good Habits for Little Kids - Little Staeps, Happy Lives!',
    category: 'Free Books',
    sections: ['free'],
    cover: 'https://public-files.gumroad.com/q1nczcvk66t9qa143ubm1o75h4r2',
    description: 'Help little kids build healthy habits through simple daily routines, good manners, cleanliness, and kindness. Small steps today create a happy, healthy, and bright future! 💖',
    priceLabel: 'Free',
    type: 'free',
    url: 'https://hopepages.gumroad.com/l/GoodHabitsforLittleKids', // Replace with your authorized PDF path
    ctaText: 'Free Download',
     keywords: ["good habits for kids", "kids daily routines", "good manners for children", "healthy habits for kids", "early learning"]
  },
  {
    id: 'bk-12',
    title: 'Animals colouring book for kids',
    englishSubtitle: 'Animals colouring book for kids',
    category: 'Free Books',
    sections: ['free'],
    cover: 'https://public-files.gumroad.com/mmtmyv34t6fdkrbyz5pe57lhcdav',
    description: 'A fun and creative animal colouring book for kids!',
    priceLabel: 'Free',
    type: 'free',
    url: 'https://hopepages.gumroad.com/l/Animalscolouringbookforkids', // Replace with your authorized PDF path
    ctaText: 'Free Download',
     keywords: ["animals colouring book", "animal coloring pages", "cute animals for kids", "kids activity book", "preschool coloring"]
  },
  {
    id: 'bk-12',
    title: 'Alphabet Coloring Book for Kids',
    englishSubtitle: 'Alphabet Coloring Book for Kids',
    category: 'Free Books',
    sections: ['free'],
    cover: 'https://public-files.gumroad.com/xhv70tuvideu1akt970pvns90d52',
    description: 'Make learning fun with our Alphabet Coloring Book',
    priceLabel: 'Free',
    type: 'free',
    url: 'https://hopepages.gumroad.com/l/AlphabetColoringBookforKids', // Replace with your authorized PDF path
    ctaText: 'Free Download',
     keywords: ["alphabet coloring book", "ABC coloring pages", "letter recognition", "alphabet learning for kids", "preschool activities"]
  },
   {
    id: 'bk-13',
    title: 'COLOR ME HAPPY',
    englishSubtitle: 'COLOR ME HAPPY',
    category: 'Free Books',
    sections: ['free'],
    cover: 'https://public-files.gumroad.com/jslstq8ilrn0jgxn2jseonb8ybe2',
    description: ' Dot-to-Dot',
    priceLabel: 'Free',
    type: 'free',
    url: 'https://hopepages.gumroad.com/l/COLORMEHAPPY', // Replace with your authorized PDF path
    ctaText: 'Free Download',
     keywords: ["color me happy", "kids activity book", "animal colouring", "sudoku for kids", "dot to dot puzzles"]
  },
];

/* ==========================================================================
   3. BLOG POSTS DATA (STARTER TEMPLATE ARTICLES)
   ========================================================================== */
const BLOG_POSTS = [
  {
    id: 'post-1',
    topic: 'Author Bio',
    title: 'என் எழுத்துப் பயணம், என் கனவுகள்!',
    excerpt: 'ஒவ்வொரு மனிதனுக்குள்ளும் ஒரு கதை இருக்கிறது; ஒவ்வொரு கதைக்குள்ளும் ஒரு நம்பிக்கை இருக்கிறது',
    date: 'December 25, 2026',
    image: 'images/banner/post1.jpeg',
    url: 'blog/hari-prasath-bio.html',
    // content: [
    //   'Choosing the right books for young readers starts with matching stories to their curiosity and reading comfort level. Picture books with clear illustrations help early learners connect words with meaning.',
    //   'As children grow, short chapter books and bilingual English-Tamil story collections encourage independent reading while strengthening vocabulary and empathy.',
    //   'Tip: Keep a small basket of free printable coloring and activity books alongside storybooks so reading feels like creative play rather than homework.',
    // ],
     keywords: ["author", "hari prasath", "books", "young author", "Tamil", "reading"]
  },
  // {
  //   id: 'post-2',
  //   topic: 'Daily Habits',
  //   title: 'Benefits of Reading Every Day',
  //   excerpt: 'Discover how setting aside just 15 minutes a day for meaningful books improves focus, calm, and imagination.',
  //   date: 'November 24, 2026',
  //   image: 'images/blog-2.jpg',
  //    url: 'blog/happiness-habits.html',
  //   content: [
  //     'Reading for even fifteen minutes each morning or before sleep lowers daily stress and trains your mind to focus deeply on a single idea.',
  //     'Whether you enjoy devotional reflections, biographies, or inspiring fiction, consistency matters far more than speed.',
  //     'Start small by keeping one book on your nightstand and noting down one memorable sentence each day.',
  //   ],
  //    keywords: ["kids", "children", "books", "young readers", "Tamil", "reading"]
  // },
  // {
  //   id: 'post-3',
  //   topic: 'Devotional Resources',
  //   title: 'Building a Peaceful Morning Devotional Routine',
  //   excerpt: 'Simple ways to pair devotional books with quiet reflection and journaling for a grounded start to your day.',
  //   date: 'November 15, 2026',
  //   image: 'images/blog-3.jpg',
  //   content: [
  //     'A peaceful morning routine does not require an hour of spare time. Ten quiet minutes with a devotional book and a notebook can set a steady tone for the entire day.',
  //     'Read one short passage slowly, write down a single takeaway, and revisit your notes at the end of the week.',
  //   ],
  //    keywords: ["kids", "children", "books", "young readers", "Tamil", "reading"]
  // },
  // {
  //   id: 'post-4',
  //   topic: 'Children’s Activities',
  //   title: 'Creative Children’s Reading Activities at Home',
  //   excerpt: 'Turn storytime into an interactive family activity with drawing prompts, storytelling games, and coloring sheets.',
  //   date: 'November 6, 2026',
  //   image: 'images/blog-4.jpg',
  //   content: [
  //     'After finishing a story together, invite children to draw their favorite character or imagine an alternate ending.',
  //     'Pairing storybooks with fruit and alphabet coloring pages reinforces comprehension and fine motor skills in a joyful, screen-free way.',
  //   ],
  //    keywords: ["kids", "children", "books", "young readers", "Tamil", "reading"]
  // },
];


/* ==========================================================================
   4. RENDER BOOK CARDS & CAROUSELS
   ========================================================================== */
function createBookCardHTML(book, showRank = false) {
  const isFree = book.type === 'free';
  const isAmazon = book.type === 'amazon';

  const resolvedUrl = isAmazon ? buildAmazonAffiliateUrl(book.url) : book.url;
  const relAttr = isAmazon
    ? 'rel="sponsored noopener noreferrer"'
    : isFree
      ? 'download'
      : 'rel="noopener noreferrer"';
  const targetAttr = isFree ? '' : 'target="_blank"';
  const btnClass = isFree ? 'btn btn-green book-cta-btn' : 'btn btn-primary book-cta-btn';

  const rankBadgeHTML =
    showRank && book.rank
      ? `<span class="book-rank-badge" aria-label="Rank ${book.rank}">${book.rank}</span>`
      : '';

  return `
    <article class="book-card">
      ${rankBadgeHTML}
      <div class="book-cover-wrap">
        <img
          src="${book.cover}"
          alt="${book.title} book cover"
          class="book-cover-img"
          loading="lazy"
          width="200"
          height="300"
        />
      </div>
      <div class="book-meta-row">
        <h3 class="book-title" title="${book.title}">${book.title}</h3>
        <span class="book-price ${isFree ? 'book-price-free' : ''}">${book.priceLabel}</span>
      </div>
      <p class="book-desc">${book.description}</p>
      <div class="book-card-footer">
        <a href="${resolvedUrl}" class="${btnClass}" ${targetAttr} ${relAttr}>
          ${book.ctaText}
        </a>
      </div>
    </article>
  `;
}

function renderBookCarousels() {
  const tracks = document.querySelectorAll('.book-carousel[data-category]');
  tracks.forEach((track) => {
    const categoryKey = track.getAttribute('data-category');
    const showRank = categoryKey === 'topSelling';
    const matchingBooks = BOOKS_DATA.filter((book) => book.sections.includes(categoryKey));

    track.innerHTML = matchingBooks
      .map((book) => createBookCardHTML(book, showRank))
      .join('');
  });
}


/* ==========================================================================
   5. RENDER BLOG POSTS
   ========================================================================== */

function renderBlogPosts() {
  const blogTrack = document.getElementById('blog-track');
  if (!blogTrack) return;

  blogTrack.innerHTML = BLOG_POSTS.map((post) => `
    <article class="blog-card">

      <div class="blog-thumb-wrap">
        <img
          src="${post.image}"
          alt="${post.title}"
          class="blog-thumb-img"
          loading="lazy"
          width="360"
          height="202"
        />
      </div>

      <div class="blog-card-body">
        <span class="blog-topic">${post.topic}</span>

        <h3 class="blog-title">${post.title}</h3>

        <p class="blog-excerpt">${post.excerpt}</p>

        <div class="blog-card-footer">
          <time class="blog-date">${post.date}</time>

          <a
            class="blog-read-link"
            href="${post.url || '#'}"
          >
            Read More &rarr;
          </a>
        </div>
      </div>

    </article>
  `).join('');
}

renderBlogPosts();

/* ==========================================================================
   6. CAROUSEL ARROW CONTROLS
   ========================================================================== */
function initCarouselArrows() {
  document.addEventListener('click', (event) => {
    const prevBtn = event.target.closest('[data-carousel-prev]');
    const nextBtn = event.target.closest('[data-carousel-next]');
    const trigger = prevBtn || nextBtn;
    if (!trigger) return;

    const targetId = trigger.getAttribute('data-carousel-prev') || trigger.getAttribute('data-carousel-next');
    const track = document.getElementById(targetId);
    if (!track) return;

    const scrollAmount = Math.max(track.clientWidth * 0.75, 240);
    track.scrollBy({
      left: prevBtn ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  });

  const toggleAllBlogsBtn = document.getElementById('toggle-all-blogs-btn');
  const blogTrack = document.getElementById('blog-track');
  if (toggleAllBlogsBtn && blogTrack) {
    toggleAllBlogsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const expanded = blogTrack.classList.toggle('is-expanded');
      toggleAllBlogsBtn.textContent = expanded ? 'Carousel View' : 'View All Blog Posts';
    });
  }
}

/* ==========================================================================
   7. MOBILE NAVIGATION & FRONT-END SEARCH
   ========================================================================== */
function initHeaderAndSearch() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  const searchToggleBtn = document.getElementById('search-toggle-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('site-search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const searchResultsPanel = document.getElementById('search-results-panel');
  const searchForm = document.getElementById('site-search-form');

  const followLink = document.getElementById('header-follow-link');
  const footerIg = document.getElementById('footer-instagram-link');
  const footerYt = document.getElementById('footer-youtube-link');
  if (followLink) followLink.href = SITE_CONFIG.followUrl;
  if (footerIg) footerIg.href = SITE_CONFIG.socialLinks.instagram;
  if (footerYt) footerYt.href = SITE_CONFIG.socialLinks.youtube;

  // Mobile Menu Toggle
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      });
    });
  }

  // Toggle Search Drawer
  if (searchToggleBtn && searchOverlay && searchInput) {
    searchToggleBtn.addEventListener('click', () => {
      const isHidden = searchOverlay.hasAttribute('hidden');
      if (isHidden) {
        searchOverlay.removeAttribute('hidden');
        searchToggleBtn.setAttribute('aria-expanded', 'true');
        searchInput.focus();
      } else {
        searchOverlay.setAttribute('hidden', '');
        searchToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Front-end Search Filter (Books + Blog Posts)
  function performSearch(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    if (!searchResultsPanel) return;

    if (searchClearBtn) {
      searchClearBtn.hidden = query.length === 0;
    }

    if (!query) {
      searchResultsPanel.hidden = true;
      searchResultsPanel.innerHTML = '';
      return;
    }

    const matchedBooks = BOOKS_DATA.filter(
      (b) =>
        b.title.toLowerCase().includes(query) ||
        (b.englishSubtitle && b.englishSubtitle.toLowerCase().includes(query)) ||
        b.category.toLowerCase().includes(query) ||
        b.description.toLowerCase().includes(query)
    );

    const matchedPosts = BLOG_POSTS.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.topic.toLowerCase().includes(query) ||
        p.excerpt.toLowerCase().includes(query)
    );

    searchResultsPanel.hidden = false;

    if (matchedBooks.length === 0 && matchedPosts.length === 0) {
      searchResultsPanel.innerHTML = `
        <p class="search-empty-msg">
          No books or articles matched "<strong>${escapeHTML(rawQuery)}</strong>". Try searching for "Kids", "Free", "Devotional", or Tamil titles.
        </p>
      `;
      return;
    }

    const bookItemsHTML = matchedBooks
      .map((book) => {
        const href = book.type === 'amazon' ? buildAmazonAffiliateUrl(book.url) : book.url;
        const target = book.type === 'free' ? '' : 'target="_blank" rel="noopener noreferrer"';
        return `
          <div class="search-result-item">
            <div class="search-result-info">
              <span class="search-result-tag">${escapeHTML(book.category)}</span>
              <h4>${escapeHTML(book.title)}</h4>
              <p>${escapeHTML(book.description)}</p>
            </div>
            <a href="${href}" ${target} class="btn ${book.type === 'free' ? 'btn-green' : 'btn-primary'}">
              ${escapeHTML(book.ctaText)}
            </a>
          </div>
        `;
      })
      .join('');

    const postItemsHTML = matchedPosts
      .map(
        (post) => `
          <div class="search-result-item">
            <div class="search-result-info">
              <span class="search-result-tag">Blog &bull; ${escapeHTML(post.topic)}</span>
              <h4>${escapeHTML(post.title)}</h4>
              <p>${escapeHTML(post.excerpt)}</p>
            </div>
            <button type="button" class="btn btn-outline" data-post-id="${post.id}">
              Read Article
            </button>
          </div>
        `
      )
      .join('');

    searchResultsPanel.innerHTML = bookItemsHTML + postItemsHTML;
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => performSearch(e.target.value));
  }

  if (searchClearBtn && searchInput) {
    searchClearBtn.addEventListener('click', () => {
      searchInput.value = '';
      performSearch('');
      searchInput.focus();
    });
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      performSearch(searchInput.value);
    });
  }
}

/* ==========================================================================
   8. MODAL FOR BLOG ARTICLES & POLICY PAGES
   ========================================================================== */
function initModal() {
  const modal = document.getElementById('info-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalMeta = document.getElementById('modal-meta');
  const modalBody = document.getElementById('modal-content-text');

  if (!modal) return;

  function openModal({ category, title, meta, paragraphs }) {
    modalCategory.textContent = category;
    modalTitle.textContent = title;
    modalMeta.textContent = meta || '';
    modalBody.innerHTML = paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join('');
    modal.removeAttribute('hidden');
    closeBtn.focus();
  }

  function closeModal() {
    modal.setAttribute('hidden', '');
  }

  document.addEventListener('click', (event) => {
    const postBtn = event.target.closest('[data-post-id]');
    if (postBtn) {
      const postId = postBtn.getAttribute('data-post-id');
      const post = BLOG_POSTS.find((item) => item.id === postId);
      if (post) {
        openModal({
          category: post.topic,
          title: post.title,
          meta: `Published on ${post.date} • Starter Article Template`,
          paragraphs: post.content,
        });
      }
      return;
    }

    const policyBtn = event.target.closest('[data-modal-trigger]');
    if (policyBtn) {
      event.preventDefault();
      const type = policyBtn.getAttribute('data-modal-trigger');
      if (type === 'privacy') {
        openModal({
          category: 'Legal',
          title: 'Privacy Policy',
          meta: 'Hope Pages Information Notice',
          paragraphs: [
            'Hope Pages respects your privacy. Information submitted through our contact form (such as your name, email address, and message) is used solely to respond to your inquiry.',
            'External links to third-party marketplaces such as Amazon and Gumroad are governed by their respective privacy policies.',
          ],
        });
      } else if (type === 'terms') {
        openModal({
          category: 'Legal',
          title: 'Terms and Conditions',
          meta: 'Hope Pages Usage Guidelines',
          paragraphs: [
            'Free books and printable activity sheets provided on Hope Pages are for personal, non-commercial reading and educational use unless otherwise stated.',
            'Product prices and availability on Amazon or Gumroad are subject to change on those platforms. Hope Pages participates in affiliate marketing programs and may earn commissions from qualifying purchases.',
          ],
        });
      }
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   9. CONTACT FORM CLIENT-SIDE VALIDATION & MAILTO (hopepages2022@gmail.com)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const statusEl = document.getElementById('contact-form-status');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    input.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validateForm() {
    let isValid = true;

    if (!nameInput.value.trim()) {
      setFieldError(nameInput, 'error-name', 'Please enter your name.');
      isValid = false;
    } else {
      setFieldError(nameInput, 'error-name', '');
    }

    const emailVal = emailInput.value.trim();
    if (!emailVal) {
      setFieldError(emailInput, 'error-email', 'Please enter your email address.');
      isValid = false;
    } else if (!emailPattern.test(emailVal)) {
      setFieldError(emailInput, 'error-email', 'Please enter a valid email address.');
      isValid = false;
    } else {
      setFieldError(emailInput, 'error-email', '');
    }

    if (!subjectInput.value.trim()) {
      setFieldError(subjectInput, 'error-subject', 'Please enter a subject.');
      isValid = false;
    } else {
      setFieldError(subjectInput, 'error-subject', '');
    }

    if (messageInput.value.trim().length < 10) {
      setFieldError(messageInput, 'error-message', 'Please enter a message (at least 10 characters).');
      isValid = false;
    } else {
      setFieldError(messageInput, 'error-message', '');
    }

    return isValid;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    if (!validateForm()) return;

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const subjectVal = subjectInput.value.trim();
    const messageVal = messageInput.value.trim();

    if (SITE_CONFIG.contactFormEndpoint) {
      try {
        const response = await fetch(SITE_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            message: messageVal,
          }),
        });

        if (!response.ok) throw new Error('Submission failed');
        statusEl.classList.add('is-success');
        statusEl.textContent = 'Thank you! Your message has been sent to Hope Pages.';
        form.reset();
      } catch {
        statusEl.classList.add('is-error');
        statusEl.textContent = 'Unable to send right now. Please try again later.';
      }
    } else {
      // Build formatted mailto:hopepages2022@gmail.com URL
      const emailSubject = encodeURIComponent(`[Hope Pages] ${subjectVal}`);
      const emailBody = encodeURIComponent(
        `Name: ${nameVal}\nEmail: ${emailVal}\nSubject: ${subjectVal}\n\nMessage:\n${messageVal}`
      );
      const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${emailSubject}&body=${emailBody}`;

      statusEl.classList.add('is-success');
      statusEl.innerHTML = `Opening your email app to send to <strong>${SITE_CONFIG.contactEmail}</strong>... If it did not open, <a href="${mailtoHref}" style="text-decoration:underline;font-weight:700;">click here to email ${SITE_CONFIG.contactEmail}</a>.`;

      window.location.href = mailtoHref;
      form.reset();
    }
  });
}

/* ==========================================================================
   10. UTILITIES & INITIALIZATION
   ========================================================================== */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderBookCarousels();
  renderBlogPosts();
  initCarouselArrows();
  initHeaderAndSearch();
  initModal();
  initContactForm();
});
