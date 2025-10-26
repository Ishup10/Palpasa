import nonveg from "../assets/menu/nonveg.webp";
import nonveg1 from "../assets/menu/nonveg1.webp";
import nonveg2 from "../assets/menu/nonveg2.webp";
import nonveg3 from "../assets/menu/nonveg3.webp";
import nonveg4 from "../assets/menu/nonveg4.webp";
import nonveg5 from "../assets/menu/nonveg5.webp";

// SVGs as strings
const timeSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M15 7.5C15 9.48912 14.2098 11.3968 12.8033 12.8033C11.3968 14.2098 9.48912 15 7.5 15C5.51088 15 3.60322 14.2098 2.1967 12.8033C0.790176 11.3968 0 9.48912 0 7.5C0 5.51088 0.790176 3.60322 2.1967 2.1967C3.60322 0.790176 5.51088 0 7.5 0C9.48912 0 11.3968 0.790176 12.8033 2.1967C14.2098 3.60322 15 5.51088 15 7.5ZM7.5 3.28125C7.5 3.15693 7.45061 3.0377 7.36271 2.94979C7.2748 2.86189 7.15557 2.8125 7.03125 2.8125C6.90693 2.8125 6.7877 2.86189 6.69979 2.94979C6.61189 3.0377 6.5625 3.15693 6.5625 3.28125V8.4375C6.56253 8.52012 6.58439 8.60127 6.62588 8.67273C6.66737 8.74418 6.72701 8.80339 6.79875 8.84437L10.08 10.7194C10.1877 10.7776 10.3139 10.7913 10.4315 10.7577C10.5492 10.7241 10.6491 10.6458 10.7099 10.5396C10.7706 10.4333 10.7873 10.3075 10.7565 10.189C10.7257 10.0706 10.6498 9.96885 10.545 9.90563L7.5 8.16562V3.28125Z" fill="#046E1B"/></svg>`;

const servingSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 15C5.51088 15 3.60322 14.2098 2.1967 12.8033C0.790176 11.3968 0 9.48912 0 7.5C0 5.51088 0.790176 3.60322 2.1967 2.1967C3.60322 0.790176 5.51088 0 7.5 0C9.48912 0 11.3968 0.790176 12.8033 2.1967C14.2098 3.60322 15 5.51088 15 7.5C15 9.48912 14.2098 11.3968 12.8033 12.8033C11.3968 14.2098 9.48912 15 7.5 15ZM8.29406 7.36406C8.81367 7.17712 9.25066 6.81285 9.5281 6.3354C9.80553 5.85794 9.90562 5.29791 9.81074 4.75391C9.71586 4.20991 9.43209 3.71683 9.00941 3.36148C8.58672 3.00613 8.05221 2.81131 7.5 2.81131C6.94779 2.81131 6.41328 3.00613 5.99059 3.36148C5.56791 3.71683 5.28414 4.20991 5.18926 4.75391C5.09438 5.29791 5.19447 5.85794 5.4719 6.3354C5.74934 6.81285 6.18633 7.17712 6.70594 7.36406C5.12906 7.74469 3.75 9.16406 3.75 10.3125C3.75 10.6828 3.88594 11.2453 4.6875 11.2453H10.3125C11.1141 11.2453 11.25 10.6828 11.25 10.3125C11.25 9.165 9.87187 7.74375 8.29406 7.36406Z" fill="#046E1B"/></svg>`;

const categorySvg = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="11" viewBox="0 0 13 11" fill="none"><path d="M12.125 7.375C12.125 4.48438 9.93312 2.09938 7.125 1.78688V0.5H5.875V1.78688C3.06687 2.09938 0.875 4.48438 0.875 7.375V8.625H12.125V7.375ZM0.25 9.25H12.75V10.5H0.25V9.25Z" fill="#355E3B"/></svg>`;

// Non-Veg Items
export const nonVegItems = [
  {
    name: "Chicken MoMo",
    time: "10 mins",
    serving: "2 servings",
    category: "Starter",
    image: nonveg,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Grilled Chicken",
    time: "20 mins",
    serving: "1 serving",
    category: "Main Course",
    image: nonveg1,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Buff Sekuwa",
    time: "25 mins",
    serving: "2 servings",
    category: "Main Course",
    image: nonveg2,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Chicken Burger",
    time: "15 mins",
    serving: "1 serving",
    category: "Fast Food",
    image: nonveg3,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Chicken Fried Rice",
    time: "12 mins",
    serving: "2 servings",
    category: "Main Course",
    image: nonveg4,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Buff Chilly",
    time: "18 mins",
    serving: "2 servings",
    category: "Appetizer",
    image: nonveg5,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
];

// Veg Items
export const vegItems = [
  {
    name: "Veg MoMo",
    time: "10 mins",
    serving: "2 servings",
    category: "Starter",
    image: nonveg,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Paneer Tikka",
    time: "15 mins",
    serving: "2 servings",
    category: "Appetizer",
    image: nonveg1,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Veg Fried Rice",
    time: "12 mins",
    serving: "2 servings",
    category: "Main Course",
    image: nonveg2,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Aloo Tama",
    time: "20 mins",
    serving: "2 servings",
    category: "Traditional Dish",
    image: nonveg3,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Pasta Alfredo",
    time: "15 mins",
    serving: "1 serving",
    category: "Main Course",
    image: nonveg4,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Veg Pizza",
    time: "18 mins",
    serving: "2 servings",
    category: "Fast Food",
    image: nonveg5,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
];

// Dessert Items
export const dessertItems = [
  {
    name: "Chocolate Brownie",
    time: "8 mins",
    serving: "1 serving",
    category: "Dessert",
    image: nonveg,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Apple Pie",
    time: "10 mins",
    serving: "1 serving",
    category: "Dessert",
    image: nonveg1,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
  {
    name: "Ice Cream Sundae",
    time: "5 mins",
    serving: "1 serving",
    category: "Dessert",
    image: nonveg2,
    icons: { time: timeSvg, serving: servingSvg, category: categorySvg },
  },
];

// Combine all sections
export const menuSections = [
  {
    id: "nonveg",
    title: "Non-Veg",
    subtitle: "Check our most popular food of this week",
    items: nonVegItems,
  },
  {
    id: "veg",
    title: "Veg",
    subtitle: "Delicious vegetarian meals for every palate",
    items: vegItems,
  },
  {
    id: "dessert",
    title: "Dessert",
    subtitle: "Sweet endings for your perfect meal",
    items: dessertItems,
  },
];
