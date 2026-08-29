import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiShoppingCart } from "react-icons/fi";

import acne1 from "../assets/acne1.jpeg";
import acne2 from "../assets/acne2.jpeg";
import acne3 from "../assets/acne3.jpeg";
import acne4 from "../assets/acne4.jpeg";
import acne5 from "../assets/acne5.jpeg";
import acne6 from "../assets/acne6.jpeg";
import acne7 from "../assets/acne7.jpeg";
import acne8 from "../assets/acne8.jpeg";
import acne9 from "../assets/acne9.jpeg";
import acne10 from "../assets/acne10.jpeg";
import acne11 from "../assets/acne11.jpeg";
import acne12 from "../assets/acne12.jpeg";
import acne13 from "../assets/acne13.jpeg";
import acne14 from "../assets/acne14.jpeg";
import acne15 from "../assets/acne15.jpeg";
import acne16 from "../assets/acne16.jpeg";
import acne17 from "../assets/acne17.jpeg";
import acne18 from "../assets/acne18.jpeg";
import acne19 from "../assets/acne19.jpeg";
import acne20 from "../assets/acne20.jpeg";
import acne21 from "../assets/acne21.jpeg";
import acne22 from "../assets/acne22.jpeg";
import acne23 from "../assets/acne23.jpeg";
import acne24 from "../assets/acne24.jpeg";

import hairfall1 from "../assets/hairfall1.jpeg";
import hairfall2 from "../assets/hairfall2.jpeg";
import hairfall3 from "../assets/hairfall3.jpeg";
import hairfall4 from "../assets/hairfall4.jpeg";
import hairfall5 from "../assets/hairfall5.jpeg";
import hairfall6 from "../assets/hairfall6.jpeg";
import hairfall7 from "../assets/hairfall7.jpeg";
import hairfall8 from "../assets/hairfall8.jpeg";
import hairfall9 from "../assets/hairfall9.jpeg";

import dandruff1 from "../assets/dandruff1.jpeg";
import dandruff2 from "../assets/dandruff2.jpeg";
import dandruff3 from "../assets/dandruff3.jpeg";
import dandruff4 from "../assets/dandruff4.jpeg";
import dandruff5 from "../assets/dandruff5.jpeg";
import dandruff6 from "../assets/dandruff6.jpeg";
import dandruff7 from "../assets/dandruff7.jpeg";
import dandruff8 from "../assets/dandruff8.jpeg";
import dandruff9 from "../assets/dandruff9.jpeg";
import dandruff10 from "../assets/dandruff10.jpeg";

import suntan1 from "../assets/suntan1.jpeg";
import suntan2 from "../assets/suntan2.jpeg";
import suntan3 from "../assets/suntan3.jpeg";
import suntan4 from "../assets/suntan4.jpeg";
import suntan5 from "../assets/suntan5.jpeg";
import suntan6 from "../assets/suntan6.jpeg";
import suntan7 from "../assets/suntan7.jpeg";
import suntan8 from "../assets/suntan8.jpeg";
import suntan9 from "../assets/suntan9.jpeg";
import suntan10 from "../assets/suntan10.jpeg";
import suntan11 from "../assets/suntan11.jpeg";
import suntan12 from "../assets/suntan12.jpeg";
import suntan13 from "../assets/suntan13.jpeg";
import suntan14 from "../assets/suntan14.jpeg";
import suntan15 from "../assets/suntan15.jpeg";
import suntan16 from "../assets/suntan16.jpeg";
import suntan17 from "../assets/suntan17.jpeg";
import suntan18 from "../assets/suntan18.jpeg";
import suntan19 from "../assets/suntan19.jpeg";


import ceta1 from "../assets/ceta1.jpeg";
import ceta2 from "../assets/ceta2.jpeg";
import ceta3 from "../assets/ceta3.jpeg";
import ceta4 from "../assets/ceta4.jpeg";
import ceta5 from "../assets/ceta5.jpeg";
import ceta6 from "../assets/ceta6.jpeg";
import ceta7 from "../assets/ceta7.jpeg";
import ceta8 from "../assets/ceta8.jpeg";
import ceta9 from "../assets/ceta9.jpeg";
import ceta10 from "../assets/ceta10.jpeg";
import ceta11 from "../assets/ceta11.jpeg";
import ceta12 from "../assets/ceta12.jpeg";
import ceta13 from "../assets/ceta13.jpeg";
import ceta14 from "../assets/ceta14.jpeg";
import ceta15 from "../assets/ceta15.jpeg";
import ceta16 from "../assets/ceta16.jpeg";
import ceta17 from "../assets/ceta17.jpeg";
import ceta18 from "../assets/ceta18.jpeg";
import ceta19 from "../assets/ceta19.jpeg";
import ceta20 from "../assets/ceta20.jpeg";

import bio1 from "../assets/bio1.jpeg";
import bio2 from "../assets/bio2.jpeg";
import bio3 from "../assets/bio3.jpeg";
import bio4 from "../assets/bio4.jpeg";
import bio5 from "../assets/bio5.jpeg";
import bio6 from "../assets/bio6.jpeg";
import bio7 from "../assets/bio7.jpeg";
import bio8 from "../assets/bio8.jpeg";
import bio9 from "../assets/bio9.jpeg";
import bio10 from "../assets/bio10.jpeg";
import bio11 from "../assets/bio11.jpeg";
import bio12 from "../assets/bio12.jpeg";
import bio13 from "../assets/bio13.jpeg";
import bio14 from "../assets/bio14.jpeg";
import bio15 from "../assets/bio15.jpeg";
import bio16 from "../assets/bio16.jpeg";
import bio17 from "../assets/bio17.jpeg";
import bio18 from "../assets/bio18.jpeg";
import bio19 from "../assets/bio19.jpeg";
import bio20 from "../assets/bio20.jpeg";
import bio21 from "../assets/bio21.jpeg";

import sheglam1 from "../assets/sheglam1.jpeg";
import sheglam2 from "../assets/sheglam2.jpeg";
import sheglam3 from "../assets/sheglam3.jpeg";
import sheglam4 from "../assets/sheglam4.jpeg";
import sheglam5 from "../assets/sheglam5.jpeg";
import sheglam6 from "../assets/sheglam6.jpeg";
import sheglam7 from "../assets/sheglam7.jpeg";
import sheglam8 from "../assets/sheglam8.jpeg";
import sheglam9 from "../assets/sheglam9.jpeg";
import sheglam10 from "../assets/sheglam10.jpeg";
import sheglam11 from "../assets/sheglam11.jpeg";
import sheglam12 from "../assets/sheglam12.jpeg";
import sheglam13 from "../assets/sheglam13.jpeg";
import sheglam14 from "../assets/sheglam14.jpeg";
import sheglam15 from "../assets/sheglam15.jpeg";
import sheglam16 from "../assets/sheglam16.jpeg";
import sheglam17 from "../assets/sheglam17.jpeg";
import sheglam18 from "../assets/sheglam18.jpeg";
import sheglam19 from "../assets/sheglam19.jpeg";
import sheglam20 from "../assets/sheglam20.jpeg";
import sheglam21 from "../assets/sheglam21.jpeg";
import sheglam22 from "../assets/sheglam22.jpeg";
import sheglam23 from "../assets/sheglam23.jpeg";
import sheglam24 from "../assets/sheglam24.jpeg";
import sheglam25 from "../assets/sheglam25.jpeg";
import sheglam26 from "../assets/sheglam26.jpeg";
import sheglam27 from "../assets/sheglam27.jpeg";
import sheglam28 from "../assets/sheglam28.jpeg";


import skin1 from "../assets/skin1.jpeg";
import skin2 from "../assets/skin2.jpeg";
import skin3 from "../assets/skin3.jpeg";
import skin4 from "../assets/skin4.jpeg";
import skin5 from "../assets/skin5.jpeg";
import skin6 from "../assets/skin6.jpeg";
import skin7 from "../assets/skin7.jpeg";
import skin8 from "../assets/skin8.jpeg";
import skin9 from "../assets/skin9.jpeg";
import skin10 from "../assets/skin10.jpeg";
import skin11 from "../assets/skin11.jpeg";
import skin12 from "../assets/skin12.jpeg";
import skin13 from "../assets/skin13.jpeg";
import skin14 from "../assets/skin14.jpeg";
import skin15 from "../assets/skin15.jpeg";
import skin16 from "../assets/skin16.jpeg";
import skin17 from "../assets/skin17.jpeg";
import skin18 from "../assets/skin18.jpeg";
import skin19 from "../assets/skin19.jpeg";
import skin20 from "../assets/skin20.jpeg";
import skin21 from "../assets/skin21.jpeg";
import face1 from "../assets/face1.jpeg";
import face2 from "../assets/face2.jpeg";
import face3 from "../assets/face3.jpeg";
import face4 from "../assets/face4.jpeg";
import face5 from "../assets/face5.jpeg";
import face6 from "../assets/face6.jpeg";
import face7 from "../assets/face7.jpeg";
import face8 from "../assets/face8.jpeg";
import face9 from "../assets/face9.jpeg";
import face10 from "../assets/face10.jpeg";
import face11 from "../assets/face11.jpeg";
import face12 from "../assets/face12.jpeg";
import face13 from "../assets/face13.jpeg";
import face14 from "../assets/face14.jpeg";
import face15 from "../assets/face15.jpeg";
import face16 from "../assets/face16.jpeg";
import face17 from "../assets/face17.jpeg";
import face18 from "../assets/face18.jpeg";
import face19 from "../assets/face19.jpeg";
import face20 from "../assets/face20.jpeg";
import face21 from "../assets/face21.jpeg";
import face22 from "../assets/face22.jpeg";
import face23 from "../assets/face23.jpeg";
import face24 from "../assets/face24.jpeg";
import face25 from "../assets/face25.jpeg";
import face26 from "../assets/face26.jpeg";
import face27 from "../assets/face27.jpeg";
import face28 from "../assets/face28.jpeg";
import face29 from "../assets/face29.jpeg";

import eyes1 from "../assets/eyes1.jpeg";
import eyes2 from "../assets/eyes2.jpeg";
import eyes3 from "../assets/eyes3.jpeg";
import eyes4 from "../assets/eyes4.jpeg";
import eyes5 from "../assets/eyes5.jpeg";
import eyes6 from "../assets/eyes6.jpeg";
import eyes7 from "../assets/eyes7.jpeg";
import eyes8 from "../assets/eyes8.jpeg";
import eyes9 from "../assets/eyes9.jpeg";
import eyes10 from "../assets/eyes10.jpeg";
import eyes11 from "../assets/eyes11.jpeg";
import eyes12 from "../assets/eyes12.jpeg";

import lips1 from "../assets/lips1.jpeg";
import lips2 from "../assets/lips2.jpeg";
import lips3 from "../assets/lips3.jpeg";
import lips4 from "../assets/lips4.jpeg";
import lips5 from "../assets/lips5.jpeg";
import lips6 from "../assets/lips6.jpeg";
import lips7 from "../assets/lips7.jpeg";
import lips8 from "../assets/lips8.jpeg";
import lips9 from "../assets/lips9.jpeg";
import lips10 from "../assets/lips10.jpeg";
import lips11 from "../assets/lips11.jpeg";
import lips12 from "../assets/lips12.jpeg";
import lips13 from "../assets/lips13.jpeg";
import lips14 from "../assets/lips14.jpeg";
import lips15 from "../assets/lips15.jpeg";
import lips16 from "../assets/lips16.jpeg";
import lips17 from "../assets/lips17.jpeg";
import lips18 from "../assets/lips18.jpeg";
import lips19 from "../assets/lips19.jpeg";
import lips20 from "../assets/lips20.jpeg";
import lips21 from "../assets/lips21.jpeg";
import lips22 from "../assets/lips22.jpeg";
function ProductList({ cart = [], setCart }) {
  const { value } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const addToCart = (product) => {
    const cartProduct = {
      ...product,
      id: `${value}-${product.id}`,
    };

    setCart((prevCart) => [...prevCart, cartProduct]);

    setMessage(`${product.name} added to cart`);

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };
  const products = {
    acne: [
      {
        id: 1,
        name: "Acne Care Product 1",
        image: acne1,
        price: 1250,
        details: "For acne-prone and oily skin",
      },
      {
        id: 2,
        name: "Acne Care Product 2",
        image: acne2,
        price: 1350,
        details: "Helps care for acne-prone skin",
      },
      {
        id: 3,
        name: "Acne Care Product 3",
        image: acne3,
        price: 1450,
        details: "For acne and excess oil",
      },
      {
        id: 4,
        name: "Acne Care Product 4",
        image: acne4,
        price: 1150,
        details: "Daily acne care",
      },
      {
        id: 5,
        name: "Acne Care Product 5",
        image: acne5,
        price: 1550,
        details: "For oily and acne-prone skin",
      },
      {
        id: 6,
        name: "Acne Care Product 6",
        image: acne6,
        price: 1650,
        details: "Gentle acne care",
      },
      {
        id: 7,
        name: "Acne Care Product 7",
        image: acne7,
        price: 950,
        details: "For blemish-prone skin",
      },
      {
        id: 8,
        name: "Acne Care Product 8",
        image: acne8,
        price: 1050,
        details: "Helps care for breakouts",
      },
      {
        id: 9,
        name: "Acne Care Product 9",
        image: acne9,
        price: 1750,
        details: "For acne-prone skin",
      },
      {
        id: 10,
        name: "Acne Care Product 10",
        image: acne10,
        price: 1290,
        details: "Oil control skin care",
      },
      {
        id: 11,
        name: "Acne Care Product 11",
        image: acne11,
        price: 1390,
        details: "For blemishes and acne",
      },
      {
        id: 12,
        name: "Acne Care Product 12",
        image: acne12,
        price: 1490,
        details: "Daily acne-prone skin care",
      },
      {
        id: 13,
        name: "Acne Care Product 13",
        image: acne13,
        price: 1590,
        details: "For oily and troubled skin",
      },
      {
        id: 14,
        name: "Acne Care Product 14",
        image: acne14,
        price: 1190,
        details: "Gentle blemish care",
      },
      {
        id: 15,
        name: "Acne Care Product 15",
        image: acne15,
        price: 1690,
        details: "Acne and oil control",
      },
      {
        id: 16,
        name: "Acne Care Product 16",
        image: acne16,
        price: 1790,
        details: "For acne-prone skin",
      },
      {
        id: 17,
        name: "Acne Care Product 17",
        image: acne17,
        price: 990,
        details: "Blemish care essential",
      },
      {
        id: 18,
        name: "Acne Care Product 18",
        image: acne18,
        price: 1090,
        details: "For breakout-prone skin",
      },
      {
        id: 19,
        name: "Acne Care Product 19",
        image: acne19,
        price: 1890,
        details: "Advanced acne care",
      },
      {
        id: 20,
        name: "Acne Care Product 20",
        image: acne20,
        price: 1250,
        details: "Daily oil control care",
      },
      {
        id: 21,
        name: "Acne Care Product 21",
        image: acne21,
        price: 1450,
        details: "For acne and blemishes",
      },
      {
        id: 22,
        name: "Acne Care Product 22",
        image: acne22,
        price: 1550,
        details: "Acne-prone skin essential",
      },
      {
        id: 23,
        name: "Acne Care Product 23",
        image: acne23,
        price: 1350,
        details: "For oily and blemished skin",
      },
      {
        id: 24,
        name: "Acne Care Product 24",
        image: acne24,
        price: 1650,
        details: "Complete acne care",
      },
    ],

   hairfall: [
  {
    id: 56,
    name: "Hair Fall Care Product 1",
    image: hairfall1,
    price: 1350,
    details: "For weak and falling hair",
  },
  {
    id: 57,
    name: "Hair Fall Care Product 2",
    image: hairfall2,
    price: 1450,
    details: "Helps strengthen weak hair",
  },
  {
    id: 58,
    name: "Hair Fall Care Product 3",
    image: hairfall3,
    price: 1550,
    details: "For hair fall and weak roots",
  },
  {
    id: 59,
    name: "Hair Fall Care Product 4",
    image: hairfall4,
    price: 1250,
    details: "Daily hair strengthening care",
  },
  {
    id: 60,
    name: "Hair Fall Care Product 5",
    image: hairfall5,
    price: 1650,
    details: "For thinning and weak hair",
  },
  {
    id: 61,
    name: "Hair Fall Care Product 6",
    image: hairfall6,
    price: 1750,
    details: "Hair fall control care",
  },
  {
    id: 62,
    name: "Hair Fall Care Product 7",
    image: hairfall7,
    price: 1190,
    details: "For weak and damaged roots",
  },
  {
    id: 63,
    name: "Hair Fall Care Product 8",
    image: hairfall8,
    price: 1390,
    details: "Helps care for breakage-prone hair",
  },
  {
    id: 64,
    name: "Hair Fall Care Product 9",
    image: hairfall9,
    price: 1590,
    details: "Complete hair fall care",
  },
],
    dandruff: [
  {
    id: 27,
    name: "Dandruff Care Product 1",
    image: dandruff1,
    price: 1150,
    details: "For dandruff-prone scalp",
  },
  {
    id: 28,
    name: "Dandruff Care Product 2",
    image: dandruff2,
    price: 1250,
    details: "Helps control visible flakes",
  },
  {
    id: 29,
    name: "Dandruff Care Product 3",
    image: dandruff3,
    price: 1350,
    details: "Scalp cleansing and dandruff care",
  },
  {
    id: 30,
    name: "Dandruff Care Product 4",
    image: dandruff4,
    price: 1450,
    details: "For dry and flaky scalp",
  },
  {
    id: 31,
    name: "Dandruff Care Product 5",
    image: dandruff5,
    price: 1550,
    details: "Daily scalp care",
  },
  {
    id: 32,
    name: "Dandruff Care Product 6",
    image: dandruff6,
    price: 1190,
    details: "For dandruff and itchy scalp",
  },
  {
    id: 33,
    name: "Dandruff Care Product 7",
    image: dandruff7,
    price: 1390,
    details: "Deep cleansing scalp care",
  },
  {
    id: 34,
    name: "Dandruff Care Product 8",
    image: dandruff8,
    price: 1590,
    details: "Helps maintain a fresh scalp",
  },
  {
    id: 35,
    name: "Dandruff Care Product 9",
    image: dandruff9,
    price: 1290,
    details: "For recurring dandruff care",
  },
  {
    id: 36,
    name: "Dandruff Care Product 10",
    image: dandruff10,
    price: 1490,
    details: "Complete dandruff scalp care",
  },
],
    suntan: [
  { id: 37, name: "Sun Tan Care Product 1", image: suntan1, price: 1200, details: "For sun-exposed skin" },
  { id: 38, name: "Sun Tan Care Product 2", image: suntan2, price: 1300, details: "Helps care for sun-tanned skin" },
  { id: 39, name: "Sun Tan Care Product 3", image: suntan3, price: 1400, details: "For dull and tanned skin" },
  { id: 40, name: "Sun Tan Care Product 4", image: suntan4, price: 1500, details: "Brightening skin care" },
  { id: 41, name: "Sun Tan Care Product 5", image: suntan5, price: 1600, details: "For uneven-looking skin tone" },
  { id: 42, name: "Sun Tan Care Product 6", image: suntan6, price: 1250, details: "Daily sun care support" },
  { id: 43, name: "Sun Tan Care Product 7", image: suntan7, price: 1350, details: "For sun-stressed skin" },
  { id: 44, name: "Sun Tan Care Product 8", image: suntan8, price: 1450, details: "Helps improve dull-looking skin" },
  { id: 45, name: "Sun Tan Care Product 9", image: suntan9, price: 1550, details: "For tanned and uneven skin" },
  { id: 46, name: "Sun Tan Care Product 10", image: suntan10, price: 1650, details: "Brightening daily care" },
  { id: 47, name: "Sun Tan Care Product 11", image: suntan11, price: 1190, details: "For sun-exposed areas" },
  { id: 48, name: "Sun Tan Care Product 12", image: suntan12, price: 1290, details: "Helps care for dull skin" },
  { id: 49, name: "Sun Tan Care Product 13", image: suntan13, price: 1390, details: "For uneven skin appearance" },
  { id: 50, name: "Sun Tan Care Product 14", image: suntan14, price: 1490, details: "Daily tan care" },
  { id: 51, name: "Sun Tan Care Product 15", image: suntan15, price: 1590, details: "For sun-damaged-looking skin" },
  { id: 52, name: "Sun Tan Care Product 16", image: suntan16, price: 1690, details: "Brightening and tan care" },
  { id: 53, name: "Sun Tan Care Product 17", image: suntan17, price: 1790, details: "For dull and tanned skin" },
  { id: 54, name: "Sun Tan Care Product 18", image: suntan18, price: 1390, details: "For everyday sun-related concerns" },
  { id: 55, name: "Sun Tan Care Product 19", image: suntan19, price: 1490, details: "Complete sun tan care" },
],

    cetaphil: [
  { id: 65, name: "Cetaphil Product 1", image: ceta1, price: 1650, details: "Gentle everyday skincare" },
  { id: 66, name: "Cetaphil Product 2", image: ceta2, price: 1750, details: "For sensitive skin" },
  { id: 67, name: "Cetaphil Product 3", image: ceta3, price: 1850, details: "Daily skin care" },
  { id: 68, name: "Cetaphil Product 4", image: ceta4, price: 1950, details: "Gentle skin support" },
  { id: 69, name: "Cetaphil Product 5", image: ceta5, price: 1450, details: "For dry and sensitive skin" },
  { id: 70, name: "Cetaphil Product 6", image: ceta6, price: 1550, details: "Everyday gentle care" },
  { id: 71, name: "Cetaphil Product 7", image: ceta7, price: 1650, details: "Skin cleansing and care" },
  { id: 72, name: "Cetaphil Product 8", image: ceta8, price: 1750, details: "Sensitive skin essential" },
  { id: 73, name: "Cetaphil Product 9", image: ceta9, price: 1850, details: "Gentle moisturizing care" },
  { id: 74, name: "Cetaphil Product 10", image: ceta10, price: 1950, details: "Daily skincare essential" },
  { id: 75, name: "Cetaphil Product 11", image: ceta11, price: 1590, details: "For soft and hydrated skin" },
  { id: 76, name: "Cetaphil Product 12", image: ceta12, price: 1690, details: "Gentle care for sensitive skin" },
  { id: 77, name: "Cetaphil Product 13", image: ceta13, price: 1790, details: "Everyday hydration care" },
  { id: 78, name: "Cetaphil Product 14", image: ceta14, price: 1890, details: "For dry skin care" },
  { id: 79, name: "Cetaphil Product 15", image: ceta15, price: 1990, details: "Gentle skin protection" },
  { id: 80, name: "Cetaphil Product 16", image: ceta16, price: 1490, details: "Daily cleansing care" },
  { id: 81, name: "Cetaphil Product 17", image: ceta17, price: 1690, details: "For sensitive and dry skin" },
  { id: 82, name: "Cetaphil Product 18", image: ceta18, price: 1790, details: "Gentle daily skincare" },
  { id: 83, name: "Cetaphil Product 19", image: ceta19, price: 1890, details: "Skin comfort care" },
  { id: 84, name: "Cetaphil Product 20", image: ceta20, price: 2090, details: "Complete Cetaphil care" },
],

   bioderma: [
  { id: 85, name: "Bioderma Product 1", image: bio1, price: 1750, details: "Gentle daily skincare" },
  { id: 86, name: "Bioderma Product 2", image: bio2, price: 1850, details: "For sensitive skin" },
  { id: 87, name: "Bioderma Product 3", image: bio3, price: 1950, details: "Daily skin cleansing care" },
  { id: 88, name: "Bioderma Product 4", image: bio4, price: 2050, details: "Dermatological skincare" },
  { id: 89, name: "Bioderma Product 5", image: bio5, price: 1650, details: "Skin comfort care" },
  { id: 90, name: "Bioderma Product 6", image: bio6, price: 1750, details: "Gentle skin support" },
  { id: 91, name: "Bioderma Product 7", image: bio7, price: 1850, details: "For daily skin care" },
  { id: 92, name: "Bioderma Product 8", image: bio8, price: 1950, details: "Sensitive skin essential" },
  { id: 93, name: "Bioderma Product 9", image: bio9, price: 2050, details: "Skin cleansing and hydration" },
  { id: 94, name: "Bioderma Product 10", image: bio10, price: 2150, details: "Dermatological skin care" },
  { id: 95, name: "Bioderma Product 11", image: bio11, price: 1790, details: "For soft and comfortable skin" },
  { id: 96, name: "Bioderma Product 12", image: bio12, price: 1890, details: "Daily sensitive skin care" },
  { id: 97, name: "Bioderma Product 13", image: bio13, price: 1990, details: "Gentle face care" },
  { id: 98, name: "Bioderma Product 14", image: bio14, price: 2090, details: "Skin hydration support" },
  { id: 99, name: "Bioderma Product 15", image: bio15, price: 2190, details: "For sensitive and dry skin" },
  { id: 100, name: "Bioderma Product 16", image: bio16, price: 1690, details: "Everyday cleansing care" },
  { id: 101, name: "Bioderma Product 17", image: bio17, price: 1790, details: "Gentle skincare essential" },
  { id: 102, name: "Bioderma Product 18", image: bio18, price: 1890, details: "Daily skin comfort" },
  { id: 103, name: "Bioderma Product 19", image: bio19, price: 1990, details: "For healthy-looking skin" },
  { id: 104, name: "Bioderma Product 20", image: bio20, price: 2090, details: "Advanced skincare care" },
  { id: 105, name: "Bioderma Product 21", image: bio21, price: 2290, details: "Complete Bioderma care" },
],
    sheglam: [
  { id: 106, name: "SHEGLAM Product 1", image: sheglam1, price: 850, details: "Trending makeup essential" },
  { id: 107, name: "SHEGLAM Product 2", image: sheglam2, price: 950, details: "Everyday makeup favorite" },
  { id: 108, name: "SHEGLAM Product 3", image: sheglam3, price: 1050, details: "Beauty must-have" },
  { id: 109, name: "SHEGLAM Product 4", image: sheglam4, price: 1150, details: "For your everyday makeup look" },
  { id: 110, name: "SHEGLAM Product 5", image: sheglam5, price: 1250, details: "Trending beauty pick" },
  { id: 111, name: "SHEGLAM Product 6", image: sheglam6, price: 890, details: "Makeup collection essential" },
  { id: 112, name: "SHEGLAM Product 7", image: sheglam7, price: 990, details: "Everyday beauty essential" },
  { id: 113, name: "SHEGLAM Product 8", image: sheglam8, price: 1090, details: "Popular makeup favorite" },
  { id: 114, name: "SHEGLAM Product 9", image: sheglam9, price: 1190, details: "For a complete makeup look" },
  { id: 115, name: "SHEGLAM Product 10", image: sheglam10, price: 1290, details: "Trending SHEGLAM beauty" },
  { id: 116, name: "SHEGLAM Product 11", image: sheglam11, price: 1390, details: "Bold beauty essential" },
  { id: 117, name: "SHEGLAM Product 12", image: sheglam12, price: 790, details: "Daily makeup favorite" },
  { id: 118, name: "SHEGLAM Product 13", image: sheglam13, price: 890, details: "Beauty bag essential" },
  { id: 119, name: "SHEGLAM Product 14", image: sheglam14, price: 990, details: "Popular makeup pick" },
  { id: 120, name: "SHEGLAM Product 15", image: sheglam15, price: 1090, details: "For everyday glam" },
  { id: 121, name: "SHEGLAM Product 16", image: sheglam16, price: 1190, details: "Modern makeup essential" },
  { id: 122, name: "SHEGLAM Product 17", image: sheglam17, price: 1290, details: "Glow-ready beauty pick" },
  { id: 123, name: "SHEGLAM Product 18", image: sheglam18, price: 1390, details: "Trending makeup collection" },
  { id: 124, name: "SHEGLAM Product 19", image: sheglam19, price: 1490, details: "Beauty favorite" },
  { id: 125, name: "SHEGLAM Product 20", image: sheglam20, price: 850, details: "Everyday makeup essential" },
  { id: 126, name: "SHEGLAM Product 21", image: sheglam21, price: 950, details: "For effortless glam" },
  { id: 127, name: "SHEGLAM Product 22", image: sheglam22, price: 1050, details: "Popular beauty pick" },
  { id: 128, name: "SHEGLAM Product 23", image: sheglam23, price: 1150, details: "Makeup collection favorite" },
  { id: 129, name: "SHEGLAM Product 24", image: sheglam24, price: 1250, details: "For your glam routine" },
  { id: 130, name: "SHEGLAM Product 25", image: sheglam25, price: 1350, details: "Trending makeup essential" },
  { id: 131, name: "SHEGLAM Product 26", image: sheglam26, price: 1450, details: "Beauty lover favorite" },
  { id: 132, name: "SHEGLAM Product 27", image: sheglam27, price: 1550, details: "Complete makeup essential" },
  { id: 133, name: "SHEGLAM Product 28", image: sheglam28, price: 1650, details: "SHEGLAM beauty favorite" },
],

    skin1004: [
  { id: 134, name: "SKIN1004 Product 1", image: skin1, price: 1650, details: "Korean skincare essential" },
  { id: 135, name: "SKIN1004 Product 2", image: skin2, price: 1750, details: "Centella-based skin care" },
  { id: 136, name: "SKIN1004 Product 3", image: skin3, price: 1850, details: "Gentle soothing care" },
  { id: 137, name: "SKIN1004 Product 4", image: skin4, price: 1950, details: "For calm and hydrated skin" },
  { id: 138, name: "SKIN1004 Product 5", image: skin5, price: 2050, details: "Daily Korean skincare" },
  { id: 139, name: "SKIN1004 Product 6", image: skin6, price: 1550, details: "Gentle skin support" },
  { id: 140, name: "SKIN1004 Product 7", image: skin7, price: 1650, details: "For sensitive-looking skin" },
  { id: 141, name: "SKIN1004 Product 8", image: skin8, price: 1750, details: "Soothing daily care" },
  { id: 142, name: "SKIN1004 Product 9", image: skin9, price: 1850, details: "Hydrating skincare essential" },
  { id: 143, name: "SKIN1004 Product 10", image: skin10, price: 1950, details: "Centella skin care favorite" },
  { id: 144, name: "SKIN1004 Product 11", image: skin11, price: 2050, details: "For calm and fresh-looking skin" },
  { id: 145, name: "SKIN1004 Product 12", image: skin12, price: 2150, details: "Korean beauty essential" },
  { id: 146, name: "SKIN1004 Product 13", image: skin13, price: 1590, details: "Gentle daily skincare" },
  { id: 147, name: "SKIN1004 Product 14", image: skin14, price: 1690, details: "For hydrated skin" },
  { id: 148, name: "SKIN1004 Product 15", image: skin15, price: 1790, details: "Soothing skincare care" },
  { id: 149, name: "SKIN1004 Product 16", image: skin16, price: 1890, details: "Centella beauty care" },
  { id: 150, name: "SKIN1004 Product 17", image: skin17, price: 1990, details: "For sensitive and dry skin" },
  { id: 151, name: "SKIN1004 Product 18", image: skin18, price: 2090, details: "Daily calming care" },
  { id: 152, name: "SKIN1004 Product 19", image: skin19, price: 2190, details: "Hydrating Korean skincare" },
  { id: 153, name: "SKIN1004 Product 20", image: skin20, price: 2290, details: "Complete Centella care" },
  { id: 154, name: "SKIN1004 Product 21", image: skin21, price: 2390, details: "SKIN1004 skincare favorite" },

],
  makeup: [
  { id: 155, name: "Face Makeup Product 1", image: face1, price: 1250, details: "Face makeup essential" },
  { id: 156, name: "Face Makeup Product 2", image: face2, price: 1350, details: "For a smooth makeup base" },
  { id: 157, name: "Face Makeup Product 3", image: face3, price: 1450, details: "Everyday complexion makeup" },
  { id: 158, name: "Face Makeup Product 4", image: face4, price: 1550, details: "For a flawless-looking finish" },
  { id: 159, name: "Face Makeup Product 5", image: face5, price: 1150, details: "Daily face makeup" },
  { id: 160, name: "Face Makeup Product 6", image: face6, price: 1250, details: "Complexion beauty essential" },
  { id: 161, name: "Face Makeup Product 7", image: face7, price: 1350, details: "For everyday glam" },
  { id: 162, name: "Face Makeup Product 8", image: face8, price: 1450, details: "Face makeup favorite" },
  { id: 163, name: "Face Makeup Product 9", image: face9, price: 1550, details: "For a polished makeup look" },
  { id: 164, name: "Face Makeup Product 10", image: face10, price: 1650, details: "Makeup base essential" },
  { id: 165, name: "Face Makeup Product 11", image: face11, price: 1290, details: "Everyday complexion care" },
  { id: 166, name: "Face Makeup Product 12", image: face12, price: 1390, details: "Face beauty favorite" },
  { id: 167, name: "Face Makeup Product 13", image: face13, price: 1490, details: "For a smooth-looking finish" },
  { id: 168, name: "Face Makeup Product 14", image: face14, price: 1590, details: "Daily face makeup pick" },
  { id: 169, name: "Face Makeup Product 15", image: face15, price: 1690, details: "Complexion makeup essential" },
  { id: 170, name: "Face Makeup Product 16", image: face16, price: 1190, details: "For everyday makeup looks" },
  { id: 171, name: "Face Makeup Product 17", image: face17, price: 1290, details: "Face makeup must-have" },
  { id: 172, name: "Face Makeup Product 18", image: face18, price: 1390, details: "For a fresh-looking complexion" },
  { id: 173, name: "Face Makeup Product 19", image: face19, price: 1490, details: "Popular face makeup pick" },
  { id: 174, name: "Face Makeup Product 20", image: face20, price: 1590, details: "Daily beauty essential" },
  { id: 175, name: "Face Makeup Product 21", image: face21, price: 1690, details: "For a complete face look" },
  { id: 176, name: "Face Makeup Product 22", image: face22, price: 1790, details: "Complexion makeup favorite" },
  { id: 177, name: "Face Makeup Product 23", image: face23, price: 1890, details: "For polished everyday makeup" },
  { id: 178, name: "Face Makeup Product 24", image: face24, price: 1390, details: "Face beauty pick" },
  { id: 179, name: "Face Makeup Product 25", image: face25, price: 1490, details: "Makeup base favorite" },
  { id: 180, name: "Face Makeup Product 26", image: face26, price: 1590, details: "Everyday face essential" },
  { id: 181, name: "Face Makeup Product 27", image: face27, price: 1690, details: "For a smooth glam look" },
  { id: 182, name: "Face Makeup Product 28", image: face28, price: 1790, details: "Trending complexion makeup" },
  { id: 183, name: "Face Makeup Product 29", image: face29, price: 1890, details: "Complete face makeup essential" },

  { id: 184, name: "Eye Makeup Product 1", image: eyes1, price: 850, details: "Eye makeup essential" },
  { id: 185, name: "Eye Makeup Product 2", image: eyes2, price: 950, details: "For a bold eye look" },
  { id: 186, name: "Eye Makeup Product 3", image: eyes3, price: 1050, details: "Everyday eye beauty" },
  { id: 187, name: "Eye Makeup Product 4", image: eyes4, price: 1150, details: "Eye makeup favorite" },
  { id: 188, name: "Eye Makeup Product 5", image: eyes5, price: 1250, details: "For expressive eyes" },
  { id: 189, name: "Eye Makeup Product 6", image: eyes6, price: 890, details: "Daily eye makeup pick" },
  { id: 190, name: "Eye Makeup Product 7", image: eyes7, price: 990, details: "Bold eye essential" },
  { id: 191, name: "Eye Makeup Product 8", image: eyes8, price: 1090, details: "For everyday eye glam" },
  { id: 192, name: "Eye Makeup Product 9", image: eyes9, price: 1190, details: "Eye beauty must-have" },
  { id: 193, name: "Eye Makeup Product 10", image: eyes10, price: 1290, details: "Trending eye makeup" },
  { id: 194, name: "Eye Makeup Product 11", image: eyes11, price: 1390, details: "For dramatic eye looks" },
  { id: 195, name: "Eye Makeup Product 12", image: eyes12, price: 1490, details: "Complete eye makeup essential" },

  { id: 196, name: "Lip Product 1", image: lips1, price: 750, details: "Everyday lip color" },
  { id: 197, name: "Lip Product 2", image: lips2, price: 850, details: "Long-lasting lip favorite" },
  { id: 198, name: "Lip Product 3", image: lips3, price: 950, details: "Bold lip color" },
  { id: 199, name: "Lip Product 4", image: lips4, price: 1050, details: "Everyday lip essential" },
  { id: 200, name: "Lip Product 5", image: lips5, price: 1150, details: "For a glam lip look" },
  { id: 201, name: "Lip Product 6", image: lips6, price: 790, details: "Lip makeup favorite" },
  { id: 202, name: "Lip Product 7", image: lips7, price: 890, details: "Soft everyday lip color" },
  { id: 203, name: "Lip Product 8", image: lips8, price: 990, details: "Trending lip essential" },
  { id: 204, name: "Lip Product 9", image: lips9, price: 1090, details: "For bold and beautiful lips" },
  { id: 205, name: "Lip Product 10", image: lips10, price: 1190, details: "Beauty bag lip favorite" },
  { id: 206, name: "Lip Product 11", image: lips11, price: 1290, details: "Everyday lip makeup" },
  { id: 207, name: "Lip Product 12", image: lips12, price: 1390, details: "Long-lasting beauty pick" },
  { id: 208, name: "Lip Product 13", image: lips13, price: 850, details: "Lip color essential" },
  { id: 209, name: "Lip Product 14", image: lips14, price: 950, details: "For effortless glam" },
  { id: 210, name: "Lip Product 15", image: lips15, price: 1050, details: "Popular lip makeup" },
  { id: 211, name: "Lip Product 16", image: lips16, price: 1150, details: "For an everyday lip look" },
  { id: 212, name: "Lip Product 17", image: lips17, price: 1250, details: "Statement lip beauty" },
  { id: 213, name: "Lip Product 18", image: lips18, price: 1350, details: "Trending lip favorite" },
  { id: 214, name: "Lip Product 19", image: lips19, price: 1450, details: "Bold lip essential" },
  { id: 215, name: "Lip Product 20", image: lips20, price: 990, details: "Daily lip makeup pick" },
  { id: 216, name: "Lip Product 21", image: lips21, price: 1090, details: "Beauty lover lip favorite" },
  { id: 217, name: "Lip Product 22", image: lips22, price: 1190, details: "Complete lip makeup essential" },
],

  };

  const selectedProducts = products[value] || [];

  const pageNames = {
    acne: "Acne Care",
    hairfall: "Hair Fall Care",
    dandruff: "Dandruff Care",
    suntan: "Sun Tan Care",
    cetaphil: "Cetaphil",
    bioderma: "Bioderma",
    sheglam: "SHEGLAM",
    skin1004: "SKIN1004",
     makeup: "Makeup",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff7fb",
        padding: "30px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "15px",
          marginBottom: "28px",
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            border: "none",
            background: "#d9468f",
            color: "white",
            padding: "13px 22px",
            borderRadius: "14px",
            fontWeight: "900",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          ← Back to Home
        </button>

        <button
          onClick={() => navigate("/cart")}
          style={{
            position: "relative",
            border: "none",
            background: "linear-gradient(90deg, #ff6fa9, #d66cff)",
            color: "white",
            minWidth: "54px",
            height: "50px",
            padding: "0 16px",
            borderRadius: "14px",
            fontWeight: "900",
            fontSize: "22px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FiShoppingCart />
          <span
            style={{
              position: "absolute",
              top: "-8px",
              right: "-8px",
              minWidth: "22px",
              height: "22px",
              padding: "0 6px",
              borderRadius: "20px",
              background: "#ff2f75",
              color: "white",
              fontSize: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {cart.length}
          </span>
        </button>
      </div>

      {message && (
        <div
          style={{
            position: "fixed",
            left: "50%",
            bottom: "30px",
            transform: "translateX(-50%)",
            zIndex: 99999,
            background: "#1f9d63",
            color: "white",
            padding: "16px 28px",
            borderRadius: "16px",
            fontSize: "17px",
            fontWeight: "900",
            boxShadow: "0 8px 25px rgba(0,0,0,0.22)",
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          ✓ {message}
        </div>
      )}

      <h1
        style={{
          fontSize: "40px",
          fontWeight: "900",
          color: "#d9468f",
        }}
      >
        {pageNames[value] || value}
      </h1>

      <p
        style={{
          marginTop: "8px",
          fontSize: "18px",
          fontWeight: "700",
          color: "#76475f",
        }}
      >
        {selectedProducts.length} products found
      </p>

      <div
        style={{
          marginTop: "32px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "26px",
        }}
      >
        {selectedProducts.map((product) => (
          <div
            key={product.id}
            style={{
              background: "white",
              borderRadius: "24px",
              padding: "17px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "250px",
                objectFit: "contain",
                borderRadius: "18px",
                background: "#fff9fc",
              }}
            />

            <h3
              style={{
                marginTop: "16px",
                fontSize: "21px",
                fontWeight: "900",
                color: "#282028",
              }}
            >
              {product.name}
            </h3>

            <p
              style={{
                marginTop: "7px",
                fontSize: "15px",
                fontWeight: "700",
                color: "#965273",
              }}
            >
              {product.details}
            </p>

            <div
              style={{
                marginTop: "10px",
                fontWeight: "800",
                fontSize: "15px",
                color: "#444",
              }}
            >
              ⭐ 4.8 <span style={{ color: "#777" }}>(Reviews)</span>
            </div>

            <h4
              style={{
                marginTop: "12px",
                fontSize: "24px",
                fontWeight: "900",
                color: "#df3f8d",
              }}
            >
              ৳ {product.price}
            </h4>

            <button
              className="product-list-cart-btn"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {selectedProducts.length === 0 && (
        <div
          style={{
            marginTop: "50px",
            textAlign: "center",
            fontSize: "20px",
            fontWeight: "800",
          }}
        >
          No products found.
        </div>
      )}
    </div>
  );
}

export default ProductList;