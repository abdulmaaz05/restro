const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const searchOpenBtn = document.getElementById("searchOpenBtn");
const searchCloseBtn = document.getElementById("searchCloseBtn");
const searchOverlay = document.getElementById("searchOverlay");
const scrollTopBtn = document.getElementById("scrollTopBtn");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuToggle.textContent = navMenu.classList.contains("active") ? "×" : "☰";
  });
}

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navMenu) {
      navMenu.classList.remove("active");
    }

    if (menuToggle) {
      menuToggle.textContent = "☰";
    }
  });
});

if (searchOpenBtn && searchOverlay) {
  searchOpenBtn.addEventListener("click", () => {
    searchOverlay.classList.add("active");
    document.body.classList.add("no-scroll");
  });
}

if (searchCloseBtn && searchOverlay) {
  searchCloseBtn.addEventListener("click", () => {
    searchOverlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
  });
}

if (searchOverlay) {
  searchOverlay.addEventListener("click", (event) => {
    if (event.target === searchOverlay) {
      searchOverlay.classList.remove("active");
      document.body.classList.remove("no-scroll");
    }
  });
}

window.addEventListener("scroll", () => {
  if (scrollTopBtn) {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  }
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  if (question) {
    question.addEventListener("click", () => {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
          const otherIcon = otherItem.querySelector(".faq-question span");
          if (otherIcon) otherIcon.textContent = "+";
        }
      });

      item.classList.toggle("active");

      const icon = question.querySelector("span");

      if (icon) {
        icon.textContent = item.classList.contains("active") ? "−" : "+";
      }
    });
  }
});

const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach((item) => {
  const title = item.querySelector(".accordion-title");

  if (title) {
    title.addEventListener("click", () => {
      item.classList.toggle("active");
    });
  }
});

const reviewCards = document.querySelectorAll(".review-card");
const reviewDots = document.querySelectorAll(".review-dot");
let currentReview = 0;

function showReview(index) {
  reviewCards.forEach((card) => card.classList.remove("active"));
  reviewDots.forEach((dot) => dot.classList.remove("active"));

  if (reviewCards[index]) {
    reviewCards[index].classList.add("active");
  }

  if (reviewDots[index]) {
    reviewDots[index].classList.add("active");
  }

  currentReview = index;
}

reviewDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showReview(index);
  });
});

if (reviewCards.length > 0) {
  setInterval(() => {
    currentReview++;

    if (currentReview >= reviewCards.length) {
      currentReview = 0;
    }

    showReview(currentReview);
  }, 4000);
}

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    showToast(
      "Subscribed Successfully",
      "Thank you for subscribing to CityBite updates.",
      "success"
    );

    newsletterForm.reset();
  });
}

function showToast(title, message, type = "success") {
  let toastContainer = document.querySelector(".toast-container");

  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.className = "toast-container";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  toast.innerHTML = `
    <h4>${title}</h4>
    <p>${message}</p>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
}
const animationElements = document.querySelectorAll(
  ".fade-up, .zoom-in, .slide-left, .slide-right"
);

const animationObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2
  }
);

animationElements.forEach((element) => {
  animationObserver.observe(element);
});

const counters = document.querySelectorAll(".stat-card h2, .achievement-card h2");

function animateCounter(counter) {
  const text = counter.textContent;
  const number = parseInt(text.replace(/\D/g, ""));

  if (isNaN(number)) return;

  let count = 0;
  const speed = Math.max(10, Math.floor(1600 / number));

  const interval = setInterval(() => {
    count += Math.ceil(number / 80);

    if (count >= number) {
      counter.textContent = text;
      clearInterval(interval);
    } else {
      const suffix = text.replace(/[0-9]/g, "");
      counter.textContent = count + suffix;
    }
  }, speed);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.dataset.done) {
        entry.target.dataset.done = "true";
        animateCounter(entry.target);
      }
    });
  },
  {
    threshold: 0.5
  }
);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

const galleryItems = document.querySelectorAll(
  ".home-gallery-item img, .gallery-page-item img, .instagram-grid img"
);

let lightbox = document.querySelector(".lightbox");

if (!lightbox) {
  lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = `
    <button class="lightbox-close">×</button>
    <img src="" alt="Gallery Preview">
  `;
  document.body.appendChild(lightbox);
}

const lightboxImg = lightbox.querySelector("img");
const lightboxClose = lightbox.querySelector(".lightbox-close");

galleryItems.forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.add("active");
    document.body.classList.add("no-scroll");
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.classList.remove("no-scroll");
}

const galleryFilterButtons = document.querySelectorAll(".gallery-filter button");
const galleryPageItems = document.querySelectorAll(".gallery-page-item");

galleryFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    galleryFilterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    galleryPageItems.forEach((item) => {
      const category = item.dataset.category;

      if (filter === "all" || filter === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

const globalSearchInput = document.getElementById("globalSearchInput");
const popularSearchTags = document.querySelectorAll(".popular-search-tags span");

popularSearchTags.forEach((tag) => {
  tag.addEventListener("click", () => {
    if (globalSearchInput) {
      globalSearchInput.value = tag.textContent;
    }
  });
});

const allForms = document.querySelectorAll("form");

allForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    const requiredInputs = form.querySelectorAll("[required]");
    let isValid = true;

    requiredInputs.forEach((input) => {
      if (!input.value.trim()) {
        input.classList.add("input-error");
        isValid = false;
      } else {
        input.classList.remove("input-error");
        input.classList.add("input-success");
      }
    });

    if (!isValid) {
      event.preventDefault();
      showToast("Form Error", "Please fill all required fields.", "error");
    }
  });
});

const emailInputs = document.querySelectorAll('input[type="email"]');

emailInputs.forEach((input) => {
  input.addEventListener("input", () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (input.value && !emailPattern.test(input.value)) {
      input.classList.add("input-error");
      input.classList.remove("input-success");
    } else if (input.value) {
      input.classList.remove("input-error");
      input.classList.add("input-success");
    } else {
      input.classList.remove("input-error", "input-success");
    }
  });
});

const phoneInputs = document.querySelectorAll(
  'input[type="tel"], input[name="phone"], input[name="mobile"]'
);

phoneInputs.forEach((input) => {
  input.addEventListener("input", () => {
    const cleaned = input.value.replace(/\D/g, "");
    input.value = cleaned.slice(0, 10);

    if (cleaned.length < 10) {
      input.classList.add("input-error");
      input.classList.remove("input-success");
    } else {
      input.classList.remove("input-error");
      input.classList.add("input-success");
    }
  });
});

const activePath = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-menu a").forEach((link) => {
  const href = link.getAttribute("href");

  if (href === activePath) {
    document.querySelectorAll(".nav-menu a").forEach((a) => {
      a.classList.remove("active");
    });

    link.classList.add("active");
  }
});

const menuFoodCards = document.querySelectorAll(".menu-food-card, .food-card");
const menuSearchInput = document.querySelector(".menu-search-input");
const menuFilterSelects = document.querySelectorAll(".menu-filter-select");

function filterMenuItems() {
  const searchValue = menuSearchInput
    ? menuSearchInput.value.toLowerCase()
    : "";

  menuFoodCards.forEach((card) => {
    const text = card.textContent.toLowerCase();

    if (text.includes(searchValue)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

if (menuSearchInput) {
  menuSearchInput.addEventListener("input", filterMenuItems);
}

menuFilterSelects.forEach((select) => {
  select.addEventListener("change", filterMenuItems);
});
const cartSidebar = document.querySelector(".cart-sidebar");
const cartOverlay = document.querySelector(".cart-overlay");
const cartBody = document.querySelector(".cart-body");
const cartTotalElement = document.querySelector(".cart-total-price");
const cartCountElement = document.querySelector(".cart-count");
const cartOpenButtons = document.querySelectorAll(".open-cart");
const cartCloseButton = document.querySelector(".cart-close");
const addCartButtons = document.querySelectorAll(".add-cart-btn");

let cart = [];

cartOpenButtons.forEach((button) => {
    button.addEventListener("click", () => {
        openCart();
    });
});

if (cartCloseButton) {
    cartCloseButton.addEventListener("click", closeCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener("click", closeCart);
}

function openCart() {
    if (cartSidebar) {
        cartSidebar.classList.add("active");
    }

    if (cartOverlay) {
        cartOverlay.classList.add("active");
    }

    document.body.classList.add("no-scroll");
}

function closeCart() {
    if (cartSidebar) {
        cartSidebar.classList.remove("active");
    }

    if (cartOverlay) {
        cartOverlay.classList.remove("active");
    }

    document.body.classList.remove("no-scroll");
}

addCartButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.closest(".menu-food-card") || button.closest(".food-card");

        if (!card) return;

        const name =
            card.querySelector("h3")?.textContent || "Food";

        const priceText =
            card.querySelector("strong")?.textContent || "₹0";

        const image =
            card.querySelector("img")?.src || "";

        const price = Number(
            priceText.replace(/[^0-9]/g, "")
        );

        addToCart({
            id: Date.now(),
            name,
            price,
            image,
            qty: 1
        });

        showToast(
            "Added to Cart",
            `${name} added successfully.`,
            "success"
        );

    });

});

function addToCart(food) {

    const existing = cart.find(item => item.name === food.name);

    if (existing) {

        existing.qty++;

    } else {

        cart.push(food);

    }

    renderCart();

}

function renderCart() {

    if (!cartBody) return;

    cartBody.innerHTML = "";

    let total = 0;

    let totalItems = 0;

    cart.forEach((item, index) => {

        total += item.price * item.qty;

        totalItems += item.qty;

        const div = document.createElement("div");

        div.className = "cart-product";

        div.innerHTML = `

            <img src="${item.image}" alt="${item.name}">

            <div>

                <h4>${item.name}</h4>

                <p>₹${item.price}</p>

                <div class="cart-qty">

                    <button class="minus-btn" data-index="${index}">-</button>

                    <span>${item.qty}</span>

                    <button class="plus-btn" data-index="${index}">+</button>

                </div>

            </div>

            <button class="cart-remove" data-index="${index}">×</button>

        `;

        cartBody.appendChild(div);

    });

    if (cartTotalElement) {

        cartTotalElement.textContent = "₹" + total;

    }

    if (cartCountElement) {

        cartCountElement.textContent = totalItems;

    }

    attachCartEvents();

}

function attachCartEvents() {

    document.querySelectorAll(".plus-btn").forEach((button) => {

        button.addEventListener("click", () => {

            const index = button.dataset.index;

            cart[index].qty++;

            renderCart();

        });

    });

    document.querySelectorAll(".minus-btn").forEach((button) => {

        button.addEventListener("click", () => {

            const index = button.dataset.index;

            if (cart[index].qty > 1) {

                cart[index].qty--;

            }

            renderCart();

        });

    });

    document.querySelectorAll(".cart-remove").forEach((button) => {

        button.addEventListener("click", () => {

            const index = button.dataset.index;

            cart.splice(index, 1);

            renderCart();

        });

    });

}

const whatsappCheckout = document.querySelector(".whatsapp-checkout");

if (whatsappCheckout) {

    whatsappCheckout.addEventListener("click", () => {

        if (cart.length === 0) {

            showToast(
                "Cart Empty",
                "Please add food first.",
                "error"
            );

            return;

        }

        let message = "🍽 CityBite Village Kitchen Order\n\n";

        let total = 0;

        cart.forEach((item) => {

            message += `${item.name} x ${item.qty} = ₹${item.price * item.qty}\n`;

            total += item.price * item.qty;

        });

        message += `\nTotal = ₹${total}`;

        const url =
            `https://wa.me/918052375063?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank");

    });

}

const categoryButtons = document.querySelectorAll(".category-filter");

categoryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const category = button.dataset.category;

        menuFoodCards.forEach((card) => {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

const vegFilter = document.querySelector("#vegFilter");

if (vegFilter) {

    vegFilter.addEventListener("change", () => {

        const value = vegFilter.value;

        menuFoodCards.forEach((card) => {

            if (
                value === "all" ||
                card.dataset.type === value
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

const priceSlider = document.querySelector("#priceRange");

if (priceSlider) {

    priceSlider.addEventListener("input", () => {

        const maxPrice = Number(priceSlider.value);

        menuFoodCards.forEach((card) => {

            const price = Number(card.dataset.price);

            if (price <= maxPrice) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


const moodButtons = document.querySelectorAll(".mood-grid button");
const recommendItems = document.querySelectorAll(".recommend-item");

const moodRecommendations = {
  hungry: ["Chicken Biryani", "Butter Chicken", "Loaded Burger"],
  romantic: ["Paneer Tikka", "Cheese Pizza", "Chocolate Shake"],
  family: ["Family Biryani Combo", "Butter Chicken", "Farmhouse Pizza"],
  party: ["Tandoori Chicken", "Veg Manchurian", "Cold Coffee"],
  office: ["Veg Hakka Noodles", "Chicken Roll", "Masala Dosa"],
  spicy: ["Chicken Dum Biryani", "Tandoori Chicken", "Chicken Kathi Roll"],
  healthy: ["Paneer Tikka", "Masala Dosa", "Fresh Drinks"],
  dessert: ["Chocolate Shake", "Gulab Jamun", "Brownie"]
};

moodButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    moodButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const key = Object.keys(moodRecommendations)[index];
    const foods = moodRecommendations[key];

    recommendItems.forEach((item, itemIndex) => {
      const title = item.querySelector("h4");
      const desc = item.querySelector("p");

      if (title && foods[itemIndex]) {
        title.textContent = foods[itemIndex];
      }

      if (desc) {
        desc.textContent = itemIndex === 0 ? "Best Match • 98%" : "Recommended";
      }
    });

    showToast("Recommendation Updated", "Food suggestions changed based on your mood.", "success");
  });
});

const trackingSteps = document.querySelectorAll(".tracking-step");
let trackingIndex = 0;

function updateOrderTracking() {
  if (trackingSteps.length === 0) return;

  trackingSteps.forEach((step, index) => {
    if (index <= trackingIndex) {
      step.classList.add("active");
    } else {
      step.classList.remove("active");
    }
  });

  trackingIndex++;

  if (trackingIndex >= trackingSteps.length) {
    trackingIndex = 0;
  }
}

if (trackingSteps.length > 0) {
  setInterval(updateOrderTracking, 3500);
}

const darkModeButton = document.querySelector(".dark-mode-toggle");

if (darkModeButton) {
  darkModeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("citybiteTheme", "dark");
      darkModeButton.textContent = "☀️";
    } else {
      localStorage.setItem("citybiteTheme", "light");
      darkModeButton.textContent = "🌙";
    }
  });
}

const savedTheme = localStorage.getItem("citybiteTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");

  if (darkModeButton) {
    darkModeButton.textContent = "☀️";
  }
}

const cookieBanner = document.querySelector(".cookie-banner");
const cookieAccept = document.querySelector(".cookie-accept");
const cookieDecline = document.querySelector(".cookie-decline");

if (cookieBanner && !localStorage.getItem("citybiteCookie")) {
  setTimeout(() => {
    cookieBanner.classList.add("active");
  }, 1800);
}

if (cookieAccept) {
  cookieAccept.addEventListener("click", () => {
    localStorage.setItem("citybiteCookie", "accepted");
    cookieBanner.classList.remove("active");
    showToast("Cookies Accepted", "Your preference has been saved.", "success");
  });
}

if (cookieDecline) {
  cookieDecline.addEventListener("click", () => {
    localStorage.setItem("citybiteCookie", "declined");
    cookieBanner.classList.remove("active");
  });
}

const preloader = document.querySelector(".preloader");

window.addEventListener("load", () => {
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("hide");
    }, 700);
  }
});

const offerTickerTrack = document.querySelector(".offer-ticker-track");

if (offerTickerTrack) {
  offerTickerTrack.innerHTML += offerTickerTrack.innerHTML;
}

const searchSuggestionBox = document.createElement("div");
searchSuggestionBox.className = "search-suggestion-box";

const foodSuggestions = [
  "Chicken Biryani",
  "Paneer Tikka",
  "Butter Chicken",
  "Cheese Pizza",
  "Chicken Roll",
  "Veg Hakka Noodles",
  "Chocolate Shake",
  "Family Biryani Combo",
  "Village Bulk Meal",
  "Tandoori Chicken"
];

if (globalSearchInput) {
  globalSearchInput.parentElement.appendChild(searchSuggestionBox);

  globalSearchInput.addEventListener("input", () => {
    const value = globalSearchInput.value.toLowerCase();

    searchSuggestionBox.innerHTML = "";

    if (!value) {
      searchSuggestionBox.style.display = "none";
      return;
    }

    const matches = foodSuggestions.filter((food) =>
      food.toLowerCase().includes(value)
    );

    matches.forEach((food) => {
      const item = document.createElement("button");
      item.type = "button";
      item.textContent = food;

      item.addEventListener("click", () => {
        globalSearchInput.value = food;
        searchSuggestionBox.style.display = "none";
      });

      searchSuggestionBox.appendChild(item);
    });

    searchSuggestionBox.style.display = matches.length ? "block" : "none";
  });
}

const reservationDateInputs = document.querySelectorAll('input[type="date"]');

reservationDateInputs.forEach((input) => {
  const today = new Date().toISOString().split("T")[0];
  input.setAttribute("min", today);
});

const timeInputs = document.querySelectorAll('input[type="time"]');

timeInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const selected = input.value;

    if (selected < "10:00" || selected > "23:00") {
      showToast("Invalid Time", "Please select time between 10:00 AM and 11:00 PM.", "error");
      input.value = "";
    }
  });
});

const copyCouponButtons = document.querySelectorAll(".copy-coupon");

copyCouponButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const code = button.dataset.code || button.textContent.trim();

    navigator.clipboard.writeText(code).then(() => {
      showToast("Coupon Copied", `${code} copied to clipboard.`, "success");
    });
  });
});

const playButton = document.querySelector(".play-button");

if (playButton) {
  playButton.addEventListener("click", () => {
    showToast("Video Demo", "You can connect restaurant video here later.", "success");
  });
}

const downloadPdfButtons = document.querySelectorAll('a[href="#"]');

downloadPdfButtons.forEach((button) => {
  if (button.textContent.toLowerCase().includes("download")) {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Menu Download", "PDF menu can be attached here later.", "success");
    });
  }
});

const deliveryCalcForm = document.querySelector(".delivery-calc-box form");

if (deliveryCalcForm) {
  deliveryCalcForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  const button = deliveryCalcForm.querySelector("button");

  if (button) {
    button.addEventListener("click", () => {
      const location = deliveryCalcForm.querySelector("select")?.value || "your area";
      const amount = deliveryCalcForm.querySelector("input")?.value || 0;

      let deliveryCharge = 40;

      if (location.toLowerCase().includes("doharighat")) {
        deliveryCharge = 120;
      } else if (location.toLowerCase().includes("ranipur")) {
        deliveryCharge = 90;
      } else if (location.toLowerCase().includes("adari")) {
        deliveryCharge = 70;
      }

      if (Number(amount) >= 1499) {
        deliveryCharge = 0;
      }

      showToast(
        "Delivery Estimate",
        `Estimated delivery charge for ${location}: ₹${deliveryCharge}`,
        "success"
      );
    });
  }
}
/* -----------------------------
   WISHLIST
------------------------------*/

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistButtons = document.querySelectorAll(".wishlist-btn");

wishlistButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.closest(".food-card") || button.closest(".menu-food-card");

        if (!card) return;

        const title = card.querySelector("h3").textContent;

        if (!wishlist.includes(title)) {

            wishlist.push(title);

            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            button.classList.add("active");

            showToast(
                "Wishlist",
                `${title} added to wishlist`,
                "success"
            );

        } else {

            wishlist = wishlist.filter(item => item !== title);

            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            button.classList.remove("active");

            showToast(
                "Wishlist",
                `${title} removed`,
                "error"
            );

        }

    });

});


/* -----------------------------
   LAZY IMAGE LOADING
------------------------------*/

const lazyImages = document.querySelectorAll("img[data-src]");

const lazyObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const image = entry.target;

            image.src = image.dataset.src;

            image.removeAttribute("data-src");

            lazyObserver.unobserve(image);

        }

    });

});

lazyImages.forEach(image => lazyObserver.observe(image));


/* -----------------------------
   MENU SORTING
------------------------------*/

const sortSelect = document.querySelector("#sortPrice");

if (sortSelect) {

    sortSelect.addEventListener("change", () => {

        const container = document.querySelector(".food-menu-grid");

        if (!container) return;

        const cards = [...container.querySelectorAll(".menu-food-card")];

        cards.sort((a, b) => {

            const priceA = Number(a.dataset.price);

            const priceB = Number(b.dataset.price);

            if (sortSelect.value === "low") {

                return priceA - priceB;

            }

            if (sortSelect.value === "high") {

                return priceB - priceA;

            }

            return 0;

        });

        cards.forEach(card => container.appendChild(card));

    });

}


/* -----------------------------
   COUNTDOWN OFFER
------------------------------*/

const countdown = document.querySelector(".offer-countdown");

if (countdown) {

    let seconds = 86400;

    setInterval(() => {

        seconds--;

        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;

        countdown.textContent =
            `${h}h ${m}m ${s}s`;

        if (seconds <= 0) {

            seconds = 86400;

        }

    }, 1000);

}


/* -----------------------------
   ACTIVE SECTION NAVBAR
------------------------------*/

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (window.scrollY >= top) {

            current = section.id;

        }

    });

    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* -----------------------------
   FLOATING BUTTONS
------------------------------*/

const whatsappBtn = document.querySelector(".floating-whatsapp");

if (whatsappBtn) {

    whatsappBtn.addEventListener("click", () => {

        window.open(
            "https://wa.me/918052375063",
            "_blank"
        );

    });

}

const callBtn = document.querySelector(".floating-call");

if (callBtn) {

    callBtn.addEventListener("click", () => {

        window.location.href = "tel:918052375063";

    });

}


/* -----------------------------
   COPY PHONE
------------------------------*/

const copyPhone = document.querySelector(".copy-phone");

if (copyPhone) {

    copyPhone.addEventListener("click", () => {

        navigator.clipboard.writeText("918052375063");

        showToast(
            "Copied",
            "Phone number copied",
            "success"
        );

    });

}


/* -----------------------------
   COPY EMAIL
------------------------------*/

const copyEmail = document.querySelector(".copy-email");

if (copyEmail) {

    copyEmail.addEventListener("click", () => {

        navigator.clipboard.writeText(
            "citybitekitchen@gmail.com"
        );

        showToast(
            "Copied",
            "Email copied",
            "success"
        );

    });

}


/* -----------------------------
   BOOKING FORM
------------------------------*/

const bookingForm = document.querySelector("#bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = bookingForm.querySelector("[name='name']").value;

        if (name.length < 3) {

            showToast(
                "Error",
                "Enter valid name",
                "error"
            );

            return;

        }

        showToast(
            "Booking Confirmed",
            "We will contact you shortly.",
            "success"
        );

        bookingForm.reset();

    });

}




const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        showToast(
            "Message Sent",
            "Thank you for contacting CityBite.",
            "success"
        );

        contactForm.reset();

    });

}



document.addEventListener("keydown", (event) => {

    if (event.key === "/") {

        event.preventDefault();

        if (searchOverlay) {

            searchOverlay.classList.add("active");

        }

        if (globalSearchInput) {

            globalSearchInput.focus();

        }

    }

});




document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeCart();

        closeLightbox();

        if (searchOverlay) {

            searchOverlay.classList.remove("active");

        }

    }

});




const year = document.querySelector(".current-year");

if (year) {

    year.textContent = new Date().getFullYear();

}




const offers = [
    "Free Dessert on ₹999+",
    "20% OFF on Biryani",
    "Village Delivery Available",
    "Free Delivery Above ₹1499",
    "Weekend Combo Offer"
];

const offerBox = document.querySelector(".random-offer");

if (offerBox) {

    setInterval(() => {

        const random =
            offers[Math.floor(Math.random() * offers.length)];

        offerBox.textContent = random;

    }, 5000);

}



window.addEventListener("offline", () => {

    showToast(
        "No Internet",
        "You are offline.",
        "error"
    );

});

window.addEventListener("online", () => {

    showToast(
        "Connected",
        "Internet restored.",
        "success"
    );

});




console.log(
"%cCityBite Village Kitchen",
"color:#ff6b00;font-size:22px;font-weight:bold"
);

console.log(
"Frontend Project by Abdul Maaz Murtaza"
);