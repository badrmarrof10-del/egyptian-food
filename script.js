/* ============================================================
   مطعم الأصيل - ملف الحركة (script.js)
   1) قائمة الأكلات (عشان تضيف أكلة: انسخ سطر وغيّر البيانات)
   2) البحث والتصنيفات
   3) السلة (عرض بس - مفيش دفع)
   ============================================================ */

// ====== 1) قائمة الأكلات ======
// cat: main = أطباق رئيسية | street = أكل شارع | sweet = حلويات | drink = مشروبات
const dishes = [
  {
    id: "koshary",
    name: "كشري",
    desc: "رز وعدس ومكرونة، صلصة ودقة وبصل مقرمش",
    price: 45,
    cat: "main",
    emoji: "🍛",
    badge: "الأكثر طلبًا",
    recipe: "اسلق العدس والمكرونة، حضّر الصلصة بالطماطم والخل، وحمّر البصل. رص الطبقات وقدمه سخن."
  },
  {
    id: "molokhia",
    name: "ملوخية بالفراخ",
    desc: "ملوخية خضرا بالثوم والكزبرة مع نص فرخة",
    price: 70,
    cat: "main",
    emoji: "🥬",
    badge: "",
    recipe: "اطبخ الملوخية في شوربة الفراخ، وحمّر الثوم مع الكزبرة الناشفة وزوّبها فوقها."
  },
  {
    id: "mahshi",
    name: "محشي ورق عنب",
    desc: "ورق عنب محشي رز بالتوابل، ٨ قطع",
    price: 60,
    cat: "main",
    emoji: "🍃",
    badge: "",
    recipe: "جهّز الحشوة رز وبقدونس وطماطم، لف الورق، ورصه في حلة مع شرائح طماطم وليمون."
  },
  {
    id: "moussaka",
    name: "مسقعة باذنجان",
    desc: "باذنجان مقلي بصلصة الطماطم واللحمة المفرومة",
    price: 40,
    cat: "main",
    emoji: "🍆",
    badge: "نباتي",
    recipe: "اقلي الباذنجان، حضّر الصلصة بالبصل والثوم، ورص الطبقات وادخلها الفرن ٢٠ دقيقة."
  },
  {
    id: "bamia",
    name: "بامية باللحمة",
    desc: "بامية صغيرة بالطماطم واللحمة الضاني",
    price: 55,
    cat: "main",
    emoji: "🥘",
    badge: "",
    recipe: "حمّر البصل واللحمة، ضيف الصلصة والبامية، وسيبها على نار هادية لحد ما تتسبك."
  },
  {
    id: "foul",
    name: "فول وطعمية",
    desc: "طبق فول بالزيت والليمون مع ٣ قطع طعمية",
    price: 15,
    cat: "street",
    emoji: "🫘",
    badge: "فطار",
    recipe: "سخّن الفول وضيف زيت وليمون وكمون. الطعمية: فول مدشوش وبقدونس وبصل وتحمير غزير."
  },
  {
    id: "hawawshi",
    name: "حواوشي لحمة",
    desc: "عيش بلدي محشي لحمة مفرومة مشوية",
    price: 35,
    cat: "street",
    emoji: "🥙",
    badge: "حار 🌶️",
    recipe: "اعجن اللحمة المفرومة بالبصل والفلفل، احشي العيش، واشويه على الفحم أو في الفرن."
  },
  {
    id: "kebda",
    name: "كبدة إسكندراني",
    desc: "كبدة بالفلفل الأخضر والليمون",
    price: 40,
    cat: "street",
    emoji: "🍖",
    badge: "",
    recipe: "شوّح الكبدة على نار عالية دقيقتين، ضيف فلفل أخضر وثوم وليمون وملح وشطة."
  },
  {
    id: "konafa",
    name: "كنافة بالكريمة",
    desc: "كنافة ناعمة بالكريمة والقشطة والشربات",
    price: 30,
    cat: "sweet",
    emoji: "🍰",
    badge: "الأكثر طلبًا",
    recipe: "افرش الكنافة، ضيف الكريمة، وادخلها الفرن لحد ما تتحمر، وبعدين اشربها بالشربات."
  },
  {
    id: "ommali",
    name: "أم علي",
    desc: "رز بلبن بالمكسرات وجوز الهند",
    price: 35,
    cat: "sweet",
    emoji: "🥛",
    badge: "",
    recipe: "رص الرقاق أو الجلاش مع اللبن والمكسرات، وادخلها الفرن لحد ما الوش يتحمر."
  },
  {
    id: "basbousa",
    name: "بسبوسة",
    desc: "بسبوسة بالسميد واللبن، قطعة كبيرة",
    price: 25,
    cat: "sweet",
    emoji: "🍮",
    badge: "",
    recipe: "اخلط السميد واللبن والسكر والزيت، اخبزها، وصبّ عليها الشربات وهي سخنة."
  },
  {
    id: "tea",
    name: "شاي بالنعناع",
    desc: "شاي كشري بالنعناع الطازة",
    price: 10,
    cat: "drink",
    emoji: "🫖",
    badge: "",
    recipe: "شاي مغلي مع نعناع طازة وسكر على مزاجك."
  },
  {
    id: "mango",
    name: "عصير مانجو",
    desc: "مانجو طبيعي باللبن، كوب كبير",
    price: 20,
    cat: "drink",
    emoji: "🥭",
    badge: "موسمي",
    recipe: "مانجو ناضجة + لبن + سكر، واضربها في الخلاط مع تلج."
  },
  {
    id: "coffee",
    name: "قهوة تركي",
    desc: "قهوة تركي على الرمل، مزاج",
    price: 15,
    cat: "drink",
    emoji: "☕",
    badge: "",
    recipe: "قهوة ناعمة + سكر + مية، على نار هادية لحد ما الوش يطلع رغاوي."
  }
];

// ====== 2) الحالة ======
let activeCat = "all";
let searchText = "";
const cart = {}; // { id: الكمية }

// ====== 3) عناصر الصفحة ======
const grid = document.getElementById("menuGrid");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");

// ====== 4) رسم كروت المنيو ======
function renderMenu() {
  const list = dishes.filter((d) => {
    const okCat = activeCat === "all" || d.cat === activeCat;
    const okSearch = d.name.includes(searchText) || d.desc.includes(searchText);
    return okCat && okSearch;
  });

  grid.innerHTML = list.map((d) => `
    <article class="dish-card" data-cat="${d.cat}" data-id="${d.id}">
      <div class="dish-media">
        ${d.badge ? `<span class="badge">${d.badge}</span>` : ""}
        <span>${d.emoji}</span>
      </div>
      <div class="dish-body">
        <div class="dish-top">
          <h3 class="dish-name">${d.name}</h3>
          <span class="dish-price">${d.price} ج.م</span>
        </div>
        <p class="dish-desc">${d.desc}</p>
        <div class="dish-actions">
          <button class="add-btn" type="button" data-add="${d.id}">أضف للسلة</button>
          <button class="recipe-btn" type="button" data-recipe="${d.id}">الوصفة</button>
        </div>
        <p class="recipe-text" id="recipe-${d.id}" hidden>${d.recipe}</p>
      </div>
    </article>
  `).join("");

  emptyState.hidden = list.length > 0;
}

// ====== 5) التصنيفات والبحث ======
filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  activeCat = btn.dataset.cat;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
  renderMenu();
});

searchInput.addEventListener("input", () => {
  searchText = searchInput.value.trim();
  renderMenu();
});

// ====== 6) أزرار الكروت (إضافة للسلة / الوصفة) ======
grid.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  const recipeBtn = e.target.closest("[data-recipe]");

  if (addBtn) {
    addToCart(addBtn.dataset.add);
  }

  if (recipeBtn) {
    const box = document.getElementById("recipe-" + recipeBtn.dataset.recipe);
    box.hidden = !box.hidden;
  }
});

// ====== 7) السلة ======
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  const dish = dishes.find((d) => d.id === id);
  showToast(`تمت إضافة ${dish.name} للسلة ✅`);
  renderCart();
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}

function renderCart() {
  const ids = Object.keys(cart);
  const count = ids.reduce((sum, id) => sum + cart[id], 0);
  const total = ids.reduce((sum, id) => {
    const dish = dishes.find((d) => d.id === id);
    return sum + dish.price * cart[id];
  }, 0);

  cartCount.textContent = count;
  cartTotal.textContent = total + " ج.م";
  cartEmpty.hidden = ids.length > 0;

  cartItems.querySelectorAll(".cart-item").forEach((el) => el.remove());

  ids.forEach((id) => {
    const dish = dishes.find((d) => d.id === id);
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <span class="cart-item-emoji">${dish.emoji}</span>
      <div class="cart-item-info">
        <strong>${dish.name}</strong>
        <span>${dish.price * cart[id]} ج.م</span>
      </div>
      <div class="qty">
        <button type="button" data-minus="${id}">−</button>
        <span>${cart[id]}</span>
        <button type="button" data-plus="${id}">+</button>
      </div>
    `;
    cartItems.appendChild(row);
  });
}

cartItems.addEventListener("click", (e) => {
  const plus = e.target.closest("[data-plus]");
  const minus = e.target.closest("[data-minus]");
  if (plus) changeQty(plus.dataset.plus, 1);
  if (minus) changeQty(minus.dataset.minus, -1);
});

// فتح وقفل السلة
function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;
}

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// إتمام الطلب: عرض بس
checkoutBtn.addEventListener("click", () => {
  showToast("الطلب أونلاين لسه مش متاح — ده منيو للعرض بس 🙂");
});

// ====== 8) رسالة التوست ======
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

// ====== 9) البداية ======
renderMenu();
renderCart();
