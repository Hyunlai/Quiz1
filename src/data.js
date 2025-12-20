import mangoClassic from './assets/mangoclassic.jpg';
import mangoOverload from './assets/mangooverload.jpg';
import mangoOreo from './assets/mangooreo.jpg';
import mangoGraham from './assets/mangograham.jpg';
import mangoStrawberry from './assets/mangostrawberry.jpg';
import mangoCheese from './assets/mangocheese.jpg';

const products = [
  {
    id: 1,
    name: "Mango Classic",
    image: mangoClassic,
    description: "Free Nata and Extra Pearl",
    fullDescription: "Our signature classic mango drink blended with silky smooth mango puree, topped with free nata de coco and extra pearl for the ultimate texture experience.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 100, "22 oz": 120 },
    rating: 5,
    reviews: 234,
    additives: ["Nata de Coco", "Pearl", "Mango Puree"],
    calories: "220 cal (16oz)",
    popular: true
  },
  {
    id: 2,
    name: "Mango Overload",
    image: mangoOverload,
    description: "Free Nata and Extra Pearl",
    fullDescription: "Double the mango, double the freshness! This premium blend features twice the mango puree for an intense, fruity flavor that mango lovers crave.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 140, "22 oz": 160 },
    rating: 5,
    reviews: 189,
    additives: ["Double Mango Puree", "Nata de Coco", "Pearl"],
    calories: "280 cal (16oz)",
    popular: true
  },
  {
    id: 3,
    name: "Mango Oreo Overload",
    image: mangoOreo,
    description: "Free Nata and Extra Pearl",
    fullDescription: "A match made in heaven! Creamy, crunchy Oreo biscuits perfectly complement the sweet, tangy mango flavor for a dessert-like experience.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 140, "22 oz": 160 },
    rating: 4,
    reviews: 156,
    additives: ["Oreo Crumbles", "Nata de Coco", "Pearl"],
    calories: "310 cal (16oz)",
    popular: false
  },
  {
    id: 4,
    name: "Mango Graham",
    image: mangoGraham,
    description: "Free Nata and Extra Pearl",
    fullDescription: "Enjoy the delightful crunch of graham crackers mixed with smooth mango goodness. A local favorite that combines childhood memories with premium fruit.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 140, "22 oz": 160 },
    rating: 5,
    reviews: 201,
    additives: ["Graham Crumbles", "Nata de Coco", "Pearl"],
    calories: "290 cal (16oz)",
    popular: true
  },
  {
    id: 5,
    name: "Mango Strawberry",
    image: mangoStrawberry,
    description: "Free Nata and Extra Pearl",
    fullDescription: "A harmonious blend of tropical mango with sweet strawberry. Perfect for those who want a balanced, refreshing drink with layered flavors.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 110, "22 oz": 140 },
    rating: 4,
    reviews: 178,
    additives: ["Strawberry Puree", "Nata de Coco", "Pearl"],
    calories: "240 cal (16oz)",
    popular: false
  },
  {
    id: 6,
    name: "Mango Cheese",
    image: mangoCheese,
    description: "Free Nata and Extra Pearl",
    fullDescription: "Rich and creamy cheese foam floats on top of fresh mango bliss. This Korean-inspired treat offers a unique sweet and tangy flavor combination.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 110, "22 oz": 140 },
    rating: 5,
    reviews: 267,
    additives: ["Cheese Foam", "Nata de Coco", "Pearl"],
    calories: "320 cal (16oz)",
    popular: true
  }
];

export default products;
