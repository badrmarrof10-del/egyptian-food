// قائمة الأكلات: عدّل هنا لإضافة أكلة جديدة
const dishes = [
  { name: "كشري", emoji: "🍜", cat: "شارع", desc: "أرز ومكرونة وعدس وحمص وصلصة طماطم وتقلية.", how: "اسلق الأرز والمكرونة والعدس كل واحد لوحده، اعمل صلصة بالطماطم والخل والثوم، وحمّر البصل للتقلية. رصّهم فوق بعض." },
  { name: "ملوخية", emoji: "🥬", cat: "رئيسي", desc: "شوربة ملوخية خضرا بالثوم والكزبرة مع الأرز والفراخ.", how: "اسلق فراخ واعمل شوربة، قطّع الملوخية ناعم، وحمّر ثوم وكزبرة وضيفهم عليها." },
  { name: "محشي", emoji: "🥒", cat: "رئيسي", desc: "كوسة وورق عنب وباذنجان محشية أرز بالأعشاب.", how: "اخلط أرز وأعشاب وصلصة وتوابل، احشي الخضار، رصه في حلة واطبخه على نار هادية بشوربة." },
  { name: "فول وطعمية", emoji: "🫘", cat: "شارع", desc: "فطار مصري أصيل: فول بالزيت والليمون وطعمية سخنة.", how: "اطبخ الفول لحد ما يستوي، وتبّله بزيت وليمون وكمون. الطعمية من فول مجروش وكزبرة وثوم وتتقلى." },
  { name: "كنافة", emoji: "🍮", cat: "حلو", desc: "عجينة رفيعة مقرمشة بالقشطة أو المكسرات وقطر.", how: "افرد عجينة الكنافة بالسمن في صينية، حط الحشو، غطيها بطبقة تانية واخبزها وصب عليها القطر." },
  { name: "أم علي", emoji: "🥛", cat: "حلو", desc: "حلوى سخنة بالبسكويت أو العجين واللبن والمكسرات.", how: "رص عجين مقرمش في طاسة، صب عليه لبن وسكر وجوز هند ومكسرات، وادخلها الفرن لحد ما تحمر." },
  { name: "حواوشي", emoji: "🥙", cat: "شارع", desc: "عيش محشي لحمة مفرومة متبّلة ومتحمّر في الفرن.", how: "اخلط لحمة مفرومة مع بصل وفلفل وتوابل، احشي بيها العيش، واخبزه لحد ما يتحمر." },
  { name: "مسقعة", emoji: "🍆", cat: "رئيسي", desc: "باذنجان مقلي بصلصة طماطم وثوم وفلفل.", how: "قلّي شرائح الباذنجان، واعمل صلصة بالطماطم والثوم والفلفل الرومي، ورصهم واطبخهم شوية." }
];

const grid = document.getElementById("grid");
const search = document.getElementById("search");
let cat = "all";

function render() {
  const q = search.value.trim();
  const list = dishes.filter(d =>
    (cat === "all" || d.cat === cat) && (d.name.includes(q) || d.desc.includes(q)));
  grid.innerHTML = list.length ? list.map(d => `
    <article class="card">
      <div class="emoji">${d.emoji}</div>
      <h2>${d.name}</h2>
      <p>${d.desc}</p>
      <details><summary>طريقة العمل</summary><p>${d.how}</p></details>
    </article>`).join("") : "<p>مفيش نتايج 🤷</p>";
}

search.addEventListener("input", render);
document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".filters button").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  cat = b.dataset.cat;
  render();
}));
render();
