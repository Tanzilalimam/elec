import Visa from '../assets/img/visa.png'
import Mastercard from '../assets/img/mastercard.png'
import Applepay from '../assets/img/applepay.png'
import Paypal from '../assets/img/paypal.png'
import { PiHeadset } from "react-icons/pi";
import { GoShieldCheck } from "react-icons/go";
import { TbTruckDelivery } from "react-icons/tb";
import { GiReturnArrow } from "react-icons/gi";
import Op from '../assets/img/op13s.webp'


const dummyData = {
menuData1: [
    {
        id: 1,
        label: 'products',
        url: '/product'
    },
    {
        id: 2,
        label: 'blog',
        url: '/blog'
    },
    {
        id: 3,
        label: 'contact',
        url: '/contact'
    },

],

menuData2: [
    {
        id: 1,
        label: 'limited sale',
        url: '/ltdsale'
    },
    {
        id: 2,
        label: 'best seller',
        url: '/bestseller'
    },
    {
        id: 3,
        label: 'new arrival',
        url: '/newarrival'
    },

],

links: [
    {
        id: 1,
        label: 'product sale',
        url: '/product'
    },
    {
        id: 2,
        label: 'Order Tracking',
        url: '/product'
    },
    {
        id: 3,
        label: 'Products Guide',
        url: '/product'
    },
    {
        id: 4,
        label: 'Shopping Cart',
        url: '/product'
    },
    {
        id: 5,
        label: 'tech blog',
        url: '/product'
    },
],

supports: [
    {
        id: 1,
        label: 'About Us',
        url: '/about'
    },
    {
        id: 2,
        label: 'Return Policy',
        url: '/policy'
    },
    {
        id: 3,
        label: 'help center',
        url: '/contact'
    },
    {
        id: 4,
        label: 'Store Locations',
        url: '/product'
    },
    {
        id: 5,
        label: 'Careers',
        url: '/product'
    },
    {
        id: 6,
        label: 'Privacy Policy',
        url: '/policy'
    },
],

categories: [
    {
        id: 1,
        label: 'Computers & Tablets',
        url: '/product'
    },
    {
        id: 2,
        label: 'Mobile Phones & Accessories',
        url: '/product'
    },
    {
        id: 3,
        label: 'TV & Home Theater',
        url: '/product'
    },
    {
        id: 4,
        label: 'Audio & Headphones',
        url: '/product'
    },
    {
        id: 5,
        label: 'Cameras & Camcorders',
        url: '/product'
    },
    {
        id: 6,
        label: 'Gaming Equipment',
        url: '/product'
    },
    {
        id: 7,
        label: 'Home Appliances',
        url: '/product'
    },
],

payments: [
    {
        id: 1,
        img: Visa,
        label: 'visa',
        url: '/payment'
    },
    {
        id: 2,
        img: Mastercard,
        label: 'mastercard',
        url: '/payment'
    },
    {
        id: 3,
        img: Applepay,
        label: 'applepay',
        url: '/payment'
    },
    {
        id: 4,
        img: Paypal,
        label: 'paypal',
        url: '/payment'
    },
],

social: [
    {
        id: 1,
        label: 'Twitter',
        url: '/'
    },
    {
        id: 2,
        label: 'Facebook',
        url: '/'
    },
    {
        id: 3,
        label: 'Instagram',
        url: '/'
    },
],

values: [
    {
        id: 1,
        icon: PiHeadset,
        label: 'Responsive',
        text: 'Customer service available 24/7'
    },
    {
        id: 2,
        icon: GoShieldCheck,
        label: 'Secure',
        text: 'Certified marketplace since 2017'
    },
    {
        id: 3,
        icon: TbTruckDelivery,
        label: 'Shipping',
        text: 'Free, fast, and reliable worldwide'
    },
    {
        id: 4,
        icon: GiReturnArrow,
        label: 'Transparent',
        text: 'Hassle-free return policy'
    },
],

products: [
    {
        id: 1,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
    {
        id: 2,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
    {
        id: 3,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
    {
        id: 4,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
    {
        id: 5,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
    {
        id: 6,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
    {
        id: 7,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
    {
        id: 8,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
    {
        id: 9,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
    {
        id: 10,
        img: Op,
        pName: 'phone',
        title: 'JPhone 13 High Quality Value Buy Best Cam...',
        price: 999.00
    },
],

legacyProducts: [
    {
    id: 1,
    category: "Audio",
    name: "QuietComfort 45 Wireless Headphone",
    brand: "Bose",
    price: 329.99,
    oldPrice: null,
    rating: 5,
    reviews: 120,
    popularity: 95,
    discount: 0,
  },
  {
    id: 2,
    category: "Watch",
    name: "Orange Watch 12 High Quality Health Sensor",
    brand: "Apple",
    price: 959.99,
    oldPrice: 1919.99,
    rating: 5,
    reviews: 120,
    popularity: 98,
    discount: 50,
  },
  {
    id: 3,
    category: "Tablet",
    name: "Ultra Tablet Qwerty HD 10765 Series",
    brand: "Samsung",
    price: 799,
    oldPrice: null,
    rating: 5,
    reviews: 100,
    popularity: 90,
    discount: 0,
  },
  {
    id: 4,
    category: "Camera",
    name: "CamPro HERO10 Black Sleek Design 2023 4K",
    brand: "GoPro",
    price: 1499.99,
    oldPrice: null,
    rating: 5,
    reviews: 20,
    popularity: 85,
    discount: 0,
  },
  {
    id: 5,
    category: "Laptop",
    name: "Surface Laptop 4 XPS 13 Plus 64GB i7 Touch",
    brand: "Microsoft",
    price: 2399.99,
    oldPrice: 2878,
    rating: 5,
    reviews: 120,
    popularity: 96,
    discount: 20,
  },
  {
    id: 6,
    category: "Audio",
    name: "WH-1000XM4 Wireless Headphones High Quality",
    brand: "Sony",
    price: 59,
    oldPrice: null,
    rating: 5,
    reviews: 120,
    popularity: 88,
    discount: 0,
  },
  {
    id: 7,
    category: "Phone",
    name: "LT Phone RAM 16/256 GB Rose Gold",
    brand: "Samsung",
    price: 999,
    oldPrice: null,
    rating: 5,
    reviews: 50,
    popularity: 91,
    discount: 0,
  },
  {
    id: 8,
    category: "Home",
    name: "Wash Machine 11 KG Front Loading Steam",
    brand: "LG",
    price: 5699,
    oldPrice: 6268,
    rating: 5,
    reviews: 120,
    popularity: 80,
    discount: 10,
  },
  {
    id: 9,
    category: "Phone",
    name: "iPhone 15 Pro Max 256GB",
    brand: "Apple",
    price: 1199,
    oldPrice: null,
    rating: 5,
    reviews: 210,
    popularity: 99,
    discount: 0,
  },
  {
    id: 10,
    category: "Laptop",
    name: "ASUS ZenBook 14 OLED Laptop",
    brand: "ASUS",
    price: 1299,
    oldPrice: 1599,
    rating: 4,
    reviews: 85,
    popularity: 87,
    discount: 19,
  },
  {
    id: 11,
    category: "TV",
    name: "Samsung 55 Inch Smart OLED TV",
    brand: "Samsung",
    price: 1899,
    oldPrice: null,
    rating: 5,
    reviews: 150,
    popularity: 94,
    discount: 0,
  },
  {
    id: 12,
    category: "Audio",
    name: "AirPods Pro Wireless Earbuds",
    brand: "Apple",
    price: 249,
    oldPrice: 299,
    rating: 5,
    reviews: 180,
    popularity: 97,
    discount: 17,
  },
  {
    id: 13,
    category: "Camera",
    name: "Canon EOS R50 Mirrorless Camera",
    brand: "Canon",
    price: 899,
    oldPrice: null,
    rating: 4,
    reviews: 65,
    popularity: 82,
    discount: 0,
  },
  {
    id: 14,
    category: "Watch",
    name: "Galaxy Watch 6 Classic",
    brand: "Samsung",
    price: 349,
    oldPrice: 399,
    rating: 5,
    reviews: 110,
    popularity: 89,
    discount: 13,
  },
  {
    id: 15,
    category: "Home",
    name: "Dyson V15 Cordless Vacuum Cleaner",
    brand: "Dyson",
    price: 699,
    oldPrice: null,
    rating: 5,
    reviews: 90,
    popularity: 86,
    discount: 0,
  },
  {
    id: 16,
    category: "Phone",
    name: "Google Pixel 8 Pro 256GB",
    brand: "Google",
    price: 899,
    oldPrice: 999,
    rating: 5,
    reviews: 140,
    popularity: 92,
    discount: 10,
  },
  {
    id: 17,
    category: "Laptop",
    name: "Dell XPS 15 Performance Laptop",
    brand: "Dell",
    price: 1799,
    oldPrice: null,
    rating: 5,
    reviews: 75,
    popularity: 84,
    discount: 0,
  },
  {
    id: 18,
    category: "Audio",
    name: "JBL Charge 5 Bluetooth Speaker",
    brand: "JBL",
    price: 149,
    oldPrice: 179,
    rating: 4,
    reviews: 95,
    popularity: 83,
    discount: 17,
  },
  {
    id: 19,
    category: "TV",
    name: "LG 65 Inch 4K Ultra HD Smart TV",
    brand: "LG",
    price: 1299,
    oldPrice: null,
    rating: 5,
    reviews: 105,
    popularity: 88,
    discount: 0,
  },
  {
    id: 20,
    category: "Tablet",
    name: "iPad Air 11 Inch WiFi 128GB",
    brand: "Apple",
    price: 599,
    oldPrice: 699,
    rating: 5,
    reviews: 130,
    popularity: 93,
    discount: 14,
  },
],

catOpt: [
      {
    label: "Computers & Tablets",
    categories: ["Laptop", "Tablet"],
  },
  {
    label: "Mobile & Accessories",
    categories: ["Phone", "Watch", "Tablet"],
  },
  {
    label: "TV & Home Theater",
    categories: ["TV"],
  },
  {
    label: "Audio & Headphones",
    categories: ["Audio"],
  },
  {
    label: "Cameras & Camcorders",
    categories: ["Camera"],
  },
  {
    label: "Gaming Equipment",
    categories: ["Gaming"],
  },
  {
    label: "Home Appliances",
    categories: ["Home"],
  },
],

}

export default dummyData