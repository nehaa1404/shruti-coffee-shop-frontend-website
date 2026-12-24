
const categories = [
  { name: "All",       image: "images/all.jpg" },
  { name: "Hot Coffee", image: "images/hot-coffee.jpg" },
  { name: "Cold Coffee", image: "images/churro-ice.jpg" },
  { name: "Sandwich",       image: "images/sandwich.jpg" },
  { name: "Salad",    image: "images/salad.jpg" },
  { name: "Desserts",  image: "images/desserts.jpg" },
  { name: "Pasta",  image: "images/pasta.jpg" },
  { name: "Noodles",  image: "images/noodles.jpg" },
];


const menuItems = [
  { name: "Cappuccino", category: "Hot Coffee", price: 150, desc: "Espresso with steamed milk and foam.", image: "images/hot-coffee.jpg" },
  { name: "Caramel Macchiato", category: "Hot Coffee", price: 250, desc: "A smooth blend of French vanilla coffee, creamy milk, and rich caramel syrup, topped with a luscious swirl of whipped cream.", image: "images/caramel-macchiato.jpg" },
  { name: "Mocha", category: "Hot Coffee", price: 200, desc: "A sweet, warming and comforting drink which marries coffee with chocolate.", image: "images/mocha.jpg" },
  { name: "Dalgona coffee", category: "Hot Coffee", price: 220, desc: "Espresso with steamed milk and foam.", image: "images/dalgona.jpg" },
  { name: "White mocha coffee", category: "Hot Coffee", price: 280, desc: "White mocha coffee blends bold coffee with creamy white chocolate.", image: "images/white-mocha.jpg" },
  { name: "Campfire Mocha", category: "Hot Coffee", price: 300, desc: "A cozy blend of rich espresso, velvety chocolate, and creamy steamed milk.", image: "images/campfire-mocha.jpg" },



  { name: "Iced White Chocolate Mocha", category: "Cold Coffee", price: 180, desc: "White chocolate syrup, milk, and ice, topped with whipped cream or cold Foam.", image: "images/cold-coffee.jpg" },
  { name: "Chocolate Iced Coffee", category: "Cold Coffee", price: 220, desc: "Churro con Chocolate Iced Coffee combines Folgers Instant Iced coffee with chocolate, cinnamon and a whipped cream flourish.", image: "images/churro-ice.jpg" },
  { name: "Caramel Apple Pie Cold Brew", category: "Cold Coffee", price: 280, desc: "Apple pie sweet, flavored cold brew coffee", image: "images/apple-pie.jpg" },
  { name: "Coffee Slushie", category: "Cold Coffee", price: 250, desc: "Sweet. Creamy. Refreshingly cold caramel iced coffee.", image:"images/coffee-slushie.jpg" },
  { name: "Cold Brew Coffee Milkshake", category: "Cold Coffee", price: 290, desc: "White chocolate syrup, milk, and ice, topped with whipped cream or cold Foam.", image: "images/cold-brew-milkshake.jpg" },
  { name: "Strawberry Crème Frappuccino", category: "Cold Coffee", price: 350, desc: "A refreshing blend of chilled milk and ice with fluffy whipped coffee.", image: "images/strawberry-frappe.jpg" },


  { name: "Chicken Sandwich", category: "Sandwich", price: 180, desc: "Chicken Sandwich with Veggies.", image: "images/sandwich.jpg" },
  { name: "Grilled Sandwich", category: "Sandwich", price: 150, desc: " Grilled Sandwich with veggies.", image: "images/grilled-sandwich.jpg" },



  { name: "Veggie Salad", category: "Salad", price: 150, desc: "Green leaf salad with salmon and Veggies.", image: "images/salad.jpg" },
  { name: "Chicken Salad", category: "Salad", price: 250, desc: "Grilled Chicken Salad With Herby Tahini Dressing.", image: "images/chicken-salad.jpg" },



  { name: "Layerd Chocolate Brownie", category: "Desserts", price: 150, desc: "Rich Chocolaty Brownie with Cranberries on Top.", image: "images/desserts.jpg" },
  { name: "Chocolate Lava Cake", category: "Desserts", price: 210, desc: "Each rich, fudgy, and warm chocolate Cake with melty peanut butter.", image: "images/choco-lava.jpg" },
  { name: "Strawberry Cake", category: "Desserts", price: 300, desc: "Gorgeous pink cream cheese frosting.", image: "images/strawberry-cake.jpg" },
  { name: "Piña Colada Lasagna", category: "Desserts", price: 280, desc: "Toasted coconut and crushed graham cracker, layered with a smooth and velvety coconut cream cheese, buttery shortbread cookies, and juicy pineapple.", image: "images/piña-colada.jpg" },



  { name: "Pasta", category: "Pasta", price: 190, desc: "Pasta with pesto and tomatoes.", image: "images/pasta.jpg" },
  { name: "Pepper Pasta", category: "Pasta", price: 220, desc: "Creamy Vegan Red Pepper Pasta With Garlic Bread Breadcrumbs", image: "images/pepper-pasta.jpg" },
  { name: "Mac and Cheese", category: "Pasta", price: 260, desc: "Easy Vegan Mac and Cheese", image: "images/mac-an-cheese.jpg" },
  { name: "Fettuccine Alfredo", category: "Pasta", price: 290, desc: "Extra-Creamy Fettuccine Alfredo", image: "images/alfredo.jpg" },

  { name: "Wheat Noodles", category: "Noodles", price: 180, desc: "Chinese wheat noodles with Egg and Spring Onion.", image: "images/noodles.jpg" },
  { name: "Longevity Noodles with Mushrooms", category: "Noodles", price: 190, desc: "spicy, savory Noodles with Oyster, ShiitakeEnoki Mushrooms. ", image: "images/mushroom-noodles.jpg" },
  { name: "Chile Crisp Sesame Noodles", category: "Noodles", price: 200, desc: "rotisserie chicken, steamed and peeled shrimp, soft-boiled eggs, or fried cubed tofu.", image: "images/chilli-noodles.jpg" },
  { name: "Collard Greens Ramen", category: "Noodles", price: 320, desc: "Hot broth and pair naturally with savory, smoky, or umami-rich flavors soy sauce, and garlic.", image: "images/collard-ramen.jpg" },


];


const catBox = document.getElementById("categories");
const itemBox = document.getElementById("items");
const title = document.getElementById("menu-title");
let selected = "All";

function visual(src, label) {
  const initial = label.charAt(0);
  return src
    ? `<img src="${src}" alt="${label}" onerror="this.replaceWith(document.createTextNode('${initial}'))">`
    : initial;
}

function renderCategories() {
  catBox.innerHTML = categories.map(c => `
    <div class="cat ${c.name === selected ? "active" : ""}" data-name="${c.name}">
      <div class="circle">${visual(c.image, c.name)}</div>
      <p>${c.name}</p>
    </div>`).join("");
  catBox.querySelectorAll(".cat").forEach(el =>
    el.addEventListener("click", () => {
      selected = el.dataset.name;
      renderCategories();
      renderItems();
    }));
}

function renderItems() {

  const list = selected === "All" ? menuItems : menuItems.filter(i => i.category === selected);
  title.textContent = selected === "All" ? "All items" : selected;
  itemBox.innerHTML = list.length ? list.map(i => `
    <article class="item">
      <div class="thumb">${visual(i.image, i.name)}</div>
      <div class="info">
        <h3>${i.name}</h3>
        <p>${i.desc}</p>
        <span class="price">₹${i.price}</span>
      </div>
    </article>`).join("") : `<p class="empty">No items here yet.</p>`;
}

renderCategories();
renderItems();
