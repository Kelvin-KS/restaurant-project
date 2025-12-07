export default function loadHome() {
  // Reuse existing content container instead of removing it
  const contentDiv = document.getElementById("content");
  contentDiv.innerHTML = "";

  // -- Hero section --
  const heroDiv = document.createElement("div");
  heroDiv.id = "hero";

  const headlineDiv = document.createElement("div");
  headlineDiv.classList.add("headline");

  const h1Headline = document.createElement("h1");
  h1Headline.textContent = "Delicious Food, Served Fresh Everyday";

  const pHeadline = document.createElement("p");
  pHeadline.textContent =
    "We offer a variety of freshly cooked meals made with the best ingredients";

  const cta = document.createElement("div");
  const btnOrder = document.createElement("button");
  btnOrder.classList.add("order-btn");
  btnOrder.textContent = "Order Now";

  const btnView = document.createElement("button");
  btnView.textContent = "View Menu";

  cta.appendChild(btnOrder);
  cta.appendChild(btnView);

  headlineDiv.appendChild(h1Headline);
  headlineDiv.appendChild(pHeadline);
  headlineDiv.appendChild(cta);

  const heroImgDiv = document.createElement("div");
  heroImgDiv.id = "hero-img";

  const heroImg = document.createElement("img");
  heroImg.src =
    "https://i.ibb.co.com/hF1vNp7c/ilya-mashkov-mk-Va2h-LJgn-I-unsplash-1.jpg";
  heroImg.alt = "hero-image";

  heroImgDiv.appendChild(heroImg);

  heroDiv.appendChild(headlineDiv);
  heroDiv.appendChild(heroImgDiv);

  // Append hero
  contentDiv.appendChild(heroDiv);

  // -- Menu Preview --
  const myMenu = [
    {
      name: "Classic cheeseburger",
      desc: "Juicy beef patty, melted cheddar, fresh lettuce, tomato, and house sauce",
      price: "$9.35",
      img: "https://i.ibb.co.com/B2krwPNR/2148374828.jpg",
    },
    {
      name: "Creamy alfredo pasta",
      desc: "Fettuccine tossed in a creamy parmesan sauce with garlic and herbs",
      price: "$12.25",
      img: "https://i.ibb.co.com/XxmBT2Yx/2482.jpg",
    },
    {
      name: "Grilled Chicken Salad",
      desc: "Tender grilled chicken over fresh greens, cherry tomatoes, and vinaigrette",
      price: "$10.88",
      img: "https://i.ibb.co.com/qLMf3fbm/14105.jpg",
    },
  ];

  const menuPreviewDiv = document.createElement("div");
  menuPreviewDiv.id = "menu-preview";

  const h2MenuTitle = document.createElement("h2");
  h2MenuTitle.textContent = "Check Our Menu";

  const menuCards = document.createElement("div");
  menuCards.id = "cards";

  myMenu.forEach((dish) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const dishImg = document.createElement("img");
    dishImg.src = dish.img;

    const dishName = document.createElement("h2");
    dishName.textContent = dish.name;

    const dishDesc = document.createElement("p");
    dishDesc.textContent = dish.desc;

    const dishPrice = document.createElement("h2");
    dishPrice.textContent = dish.price;

    card.appendChild(dishImg);
    card.appendChild(dishName);
    card.appendChild(dishDesc);
    card.appendChild(dishPrice);

    menuCards.appendChild(card);
  });

  menuPreviewDiv.appendChild(h2MenuTitle);
  menuPreviewDiv.appendChild(menuCards);
  contentDiv.appendChild(menuPreviewDiv);

  console.log("Home page loaded ✅");
}
