import Visa from '../assets/img/visa.png'
import Mastercard from '../assets/img/mastercard.png'
import Applepay from '../assets/img/applepay.png'
import Paypal from '../assets/img/paypal.png'
import { PiHeadset } from "react-icons/pi";
import { GoShieldCheck } from "react-icons/go";
import { TbTruckDelivery } from "react-icons/tb";
import { GiReturnArrow } from "react-icons/gi";
import Op from '../assets/img/op13s.webp'
import Ip from '../assets/img/ip.jpg'
import BlogImg from '../assets/img/fridayban.avif'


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
        img: Op,
        images: [Ip, Ip, Op],
        price: 329.99,
        oldPrice: null,
        rating: 5,
        reviews: 120,
        popularity: 95,
        discount: 0,
        description: "Experience comfortable listening with premium wireless headphones designed for clear sound and everyday use.",
        specifications: [
            { label: "Brand", value: "Bose" },
            { label: "Category", value: "Audio" },
            { label: "Connectivity", value: "Wireless Bluetooth" },
            { label: "Design", value: "Over-ear" },
            { label: "Usage", value: "Everyday listening" }
        ]
    },
    {
        id: 2,
        category: "Watch",
        name: "Orange Watch 12 High Quality Health Sensor",
        brand: "Apple",
        img: Op,
        images: [Op, Op, Op],
        price: 959.99,
        oldPrice: 1919.99,
        rating: 5,
        reviews: 120,
        popularity: 98,
        discount: 50,
        description: "A modern smartwatch designed to help you stay connected and keep track of your daily activity.",
        specifications: [
            { label: "Brand", value: "Apple" },
            { label: "Category", value: "Smartwatch" },
            { label: "Display", value: "Touchscreen" },
            { label: "Connectivity", value: "Wireless" },
            { label: "Features", value: "Health tracking" }
        ]
    },
    {
        id: 3,
        category: "Tablet",
        name: "Ultra Tablet Qwerty HD 10765 Series",
        brand: "Samsung",
        img: Op,
        images: [Op, Op, Op],
        price: 799,
        oldPrice: null,
        rating: 5,
        reviews: 100,
        popularity: 90,
        discount: 0,
        description: "A versatile tablet designed for entertainment, browsing, productivity, and everyday digital tasks.",
        specifications: [
            { label: "Brand", value: "Samsung" },
            { label: "Category", value: "Tablet" },
            { label: "Display", value: "HD touchscreen" },
            { label: "Input", value: "Touch and keyboard" },
            { label: "Usage", value: "Productivity and entertainment" }
        ]
    },
    {
        id: 4,
        category: "Camera",
        name: "CamPro HERO10 Black Sleek Design 2023 4K",
        brand: "GoPro",
        img: Op,
        images: [Op, Op, Op],
        price: 1499.99,
        oldPrice: null,
        rating: 5,
        reviews: 20,
        popularity: 85,
        discount: 0,
        description: "A compact action camera concept for capturing adventures, travel moments, and exciting activities.",
        specifications: [
            { label: "Brand", value: "GoPro" },
            { label: "Category", value: "Action Camera" },
            { label: "Video", value: "4K" },
            { label: "Design", value: "Compact" },
            { label: "Usage", value: "Action and travel" }
        ]
    },
    {
        id: 5,
        category: "Laptop",
        name: "Surface Laptop 4 XPS 13 Plus 64GB i7 Touch",
        brand: "Microsoft",
        img: Op,
        images: [Op, Op, Op],
        price: 2399.99,
        oldPrice: 2878,
        rating: 5,
        reviews: 120,
        popularity: 96,
        discount: 20,
        description: "A premium laptop concept built for productivity, multitasking, entertainment, and everyday computing.",
        specifications: [
            { label: "Brand", value: "Microsoft" },
            { label: "Category", value: "Laptop" },
            { label: "Processor", value: "Intel Core i7" },
            { label: "Memory", value: "64GB" },
            { label: "Display", value: "Touchscreen" }
        ]
    },
    {
        id: 6,
        category: "Audio",
        name: "WH-1000XM4 Wireless Headphones High Quality",
        brand: "Sony",
        img: Op,
        images: [Op, Op, Op],
        price: 59,
        oldPrice: null,
        rating: 5,
        reviews: 120,
        popularity: 88,
        discount: 0,
        description: "Wireless headphones designed for immersive listening and comfortable everyday use.",
        specifications: [
            { label: "Brand", value: "Sony" },
            { label: "Category", value: "Audio" },
            { label: "Connectivity", value: "Bluetooth" },
            { label: "Design", value: "Over-ear" },
            { label: "Usage", value: "Music and calls" }
        ]
    },
    {
        id: 7,
        category: "Phone",
        name: "LT Phone RAM 16/256 GB Rose Gold",
        brand: "Samsung",
        img: Op,
        images: [Op, Op, Op],
        price: 999,
        oldPrice: null,
        rating: 5,
        reviews: 50,
        popularity: 91,
        discount: 0,
        description: "A stylish smartphone concept with generous memory and storage for everyday mobile activities.",
        specifications: [
            { label: "Brand", value: "Samsung" },
            { label: "Category", value: "Smartphone" },
            { label: "RAM", value: "16GB" },
            { label: "Storage", value: "256GB" },
            { label: "Color", value: "Rose Gold" }
        ]
    },
    {
        id: 8,
        category: "Home",
        name: "Wash Machine 11 KG Front Loading Steam",
        brand: "LG",
        img: Op,
        images: [Op, Op, Op],
        price: 5699,
        oldPrice: 6268,
        rating: 5,
        reviews: 120,
        popularity: 80,
        discount: 10,
        description: "A front-loading washing machine designed to make household laundry more convenient.",
        specifications: [
            { label: "Brand", value: "LG" },
            { label: "Category", value: "Home Appliance" },
            { label: "Capacity", value: "11 KG" },
            { label: "Loading Type", value: "Front Load" },
            { label: "Feature", value: "Steam Wash" }
        ]
    },
    {
        id: 9,
        category: "Phone",
        name: "iPhone 15 Pro Max 256GB",
        brand: "Apple",
        img: Op,
        images: [Op, Op, Op],
        price: 1199,
        oldPrice: null,
        rating: 5,
        reviews: 210,
        popularity: 99,
        discount: 0,
        description: "A premium smartphone designed for photography, communication, entertainment, and productivity.",
        specifications: [
            { label: "Brand", value: "Apple" },
            { label: "Category", value: "Smartphone" },
            { label: "Storage", value: "256GB" },
            { label: "Display", value: "Touchscreen" },
            { label: "Connectivity", value: "5G" }
        ]
    },
    {
        id: 10,
        category: "Laptop",
        name: "ASUS ZenBook 14 OLED Laptop",
        brand: "ASUS",
        img: Op,
        images: [Op, Op, Op],
        price: 1299,
        oldPrice: 1599,
        rating: 4,
        reviews: 85,
        popularity: 87,
        discount: 19,
        description: "A portable laptop concept featuring an OLED display for productivity and entertainment.",
        specifications: [
            { label: "Brand", value: "ASUS" },
            { label: "Category", value: "Laptop" },
            { label: "Display", value: "OLED" },
            { label: "Screen Size", value: "14 Inch" },
            { label: "Usage", value: "Work and entertainment" }
        ]
    },
    {
        id: 11,
        category: "TV",
        name: "Samsung 55 Inch Smart OLED TV",
        brand: "Samsung",
        img: Op,
        images: [Op, Op, Op],
        price: 1899,
        oldPrice: null,
        rating: 5,
        reviews: 150,
        popularity: 94,
        discount: 0,
        description: "A large-screen smart television concept designed for immersive home entertainment.",
        specifications: [
            { label: "Brand", value: "Samsung" },
            { label: "Category", value: "Television" },
            { label: "Screen Size", value: "55 Inch" },
            { label: "Display", value: "OLED" },
            { label: "Type", value: "Smart TV" }
        ]
    },
    {
        id: 12,
        category: "Audio",
        name: "AirPods Pro Wireless Earbuds",
        brand: "Apple",
        img: Op,
        images: [Op, Op, Op],
        price: 249,
        oldPrice: 299,
        rating: 5,
        reviews: 180,
        popularity: 97,
        discount: 17,
        description: "Compact wireless earbuds designed for convenient listening, calls, and everyday mobility.",
        specifications: [
            { label: "Brand", value: "Apple" },
            { label: "Category", value: "Earbuds" },
            { label: "Connectivity", value: "Bluetooth" },
            { label: "Design", value: "In-ear" },
            { label: "Usage", value: "Music and calls" }
        ]
    },
    {
        id: 13,
        category: "Camera",
        name: "Canon EOS R50 Mirrorless Camera",
        brand: "Canon",
        img: Op,
        images: [Op, Op, Op],
        price: 899,
        oldPrice: null,
        rating: 4,
        reviews: 65,
        popularity: 82,
        discount: 0,
        description: "A mirrorless camera concept for photography, video creation, and capturing everyday moments.",
        specifications: [
            { label: "Brand", value: "Canon" },
            { label: "Category", value: "Camera" },
            { label: "Camera Type", value: "Mirrorless" },
            { label: "Usage", value: "Photography" },
            { label: "Connectivity", value: "Wireless" }
        ]
    },
    {
        id: 14,
        category: "Watch",
        name: "Galaxy Watch 6 Classic",
        brand: "Samsung",
        img: Op,
        images: [Op, Op, Op],
        price: 349,
        oldPrice: 399,
        rating: 5,
        reviews: 110,
        popularity: 89,
        discount: 13,
        description: "A classic-style smartwatch concept combining a traditional look with modern connected features.",
        specifications: [
            { label: "Brand", value: "Samsung" },
            { label: "Category", value: "Smartwatch" },
            { label: "Display", value: "Touchscreen" },
            { label: "Connectivity", value: "Wireless" },
            { label: "Features", value: "Activity tracking" }
        ]
    },
    {
        id: 15,
        category: "Home",
        name: "Dyson V15 Cordless Vacuum Cleaner",
        brand: "Dyson",
        img: Op,
        images: [Op, Op, Op],
        price: 699,
        oldPrice: null,
        rating: 5,
        reviews: 90,
        popularity: 86,
        discount: 0,
        description: "A cordless vacuum cleaner concept designed to make everyday home cleaning easier.",
        specifications: [
            { label: "Brand", value: "Dyson" },
            { label: "Category", value: "Home Appliance" },
            { label: "Type", value: "Cordless Vacuum" },
            { label: "Power", value: "Rechargeable" },
            { label: "Usage", value: "Home Cleaning" }
        ]
    },
    {
        id: 16,
        category: "Phone",
        name: "Google Pixel 8 Pro 256GB",
        brand: "Google",
        img: Op,
        images: [Op, Op, Op],
        price: 899,
        oldPrice: 999,
        rating: 5,
        reviews: 140,
        popularity: 92,
        discount: 10,
        description: "A smartphone concept designed for photography, communication, and everyday productivity.",
        specifications: [
            { label: "Brand", value: "Google" },
            { label: "Category", value: "Smartphone" },
            { label: "Storage", value: "256GB" },
            { label: "Display", value: "Touchscreen" },
            { label: "Connectivity", value: "5G" }
        ]
    },
    {
        id: 17,
        category: "Laptop",
        name: "Dell XPS 15 Performance Laptop",
        brand: "Dell",
        img: Op,
        images: [Op, Op, Op],
        price: 1799,
        oldPrice: null,
        rating: 5,
        reviews: 75,
        popularity: 84,
        discount: 0,
        description: "A performance-focused laptop concept for multitasking, creative work, and entertainment.",
        specifications: [
            { label: "Brand", value: "Dell" },
            { label: "Category", value: "Laptop" },
            { label: "Screen Size", value: "15 Inch" },
            { label: "Usage", value: "Professional Work" },
            { label: "Design", value: "Portable" }
        ]
    },
    {
        id: 18,
        category: "Audio",
        name: "JBL Charge 5 Bluetooth Speaker",
        brand: "JBL",
        img: Op,
        images: [Op, Op, Op],
        price: 149,
        oldPrice: 179,
        rating: 4,
        reviews: 95,
        popularity: 83,
        discount: 17,
        description: "A portable Bluetooth speaker concept for enjoying music at home or on the move.",
        specifications: [
            { label: "Brand", value: "JBL" },
            { label: "Category", value: "Speaker" },
            { label: "Connectivity", value: "Bluetooth" },
            { label: "Design", value: "Portable" },
            { label: "Usage", value: "Music Playback" }
        ]
    },
    {
        id: 19,
        category: "TV",
        name: "LG 65 Inch 4K Ultra HD Smart TV",
        brand: "LG",
        img: Op,
        images: [Op, Op, Op],
        price: 1299,
        oldPrice: null,
        rating: 5,
        reviews: 105,
        popularity: 88,
        discount: 0,
        description: "A large-screen television concept designed for high-definition home entertainment.",
        specifications: [
            { label: "Brand", value: "LG" },
            { label: "Category", value: "Television" },
            { label: "Screen Size", value: "65 Inch" },
            { label: "Resolution", value: "4K Ultra HD" },
            { label: "Type", value: "Smart TV" }
        ]
    },
    {
        id: 20,
        category: "Tablet",
        name: "iPad Air 11 Inch WiFi 128GB",
        brand: "Apple",
        img: Op,
        images: [Op, Op, Op],
        price: 599,
        oldPrice: 699,
        rating: 5,
        reviews: 130,
        popularity: 93,
        discount: 14,
        description: "A versatile tablet concept designed for browsing, entertainment, note-taking, and productivity.",
        specifications: [
            { label: "Brand", value: "Apple" },
            { label: "Category", value: "Tablet" },
            { label: "Screen Size", value: "11 Inch" },
            { label: "Storage", value: "128GB" },
            { label: "Connectivity", value: "WiFi" }
        ]
    }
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

blog: [
    {
        id: 1,
        img: BlogImg,
        title: 'How to Choose the Right Laptop for Your Needs: Our Expert Says',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 2,
        img: BlogImg,
        title: 'The Ultimate Guide to Tech Cyber Monday Shopping for You',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 3,
        img: BlogImg,
        title: 'How to Choose the Right Gaming Gadget for Your Needs',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 4,
        img: BlogImg,
        title: 'How to Choose the Right Laptop for Your Needs: Our Expert Says',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 5,
        img: BlogImg,
        title: 'Top 10 Best-Selling Products of the Month: Tablet Edition',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 6,
        img: BlogImg,
        title: 'The Best Laptop of 2023: Our Top 10 Picks for Your Budget',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 7,
        img: BlogImg,
        title: 'How to Choose the Right Fitness Tracker for Your Lifestyle',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 8,
        img: BlogImg,
        title: 'The Best Smartwatches of 2023: Our Top Picks of Today',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 9,
        img: BlogImg,
        title: 'The Beginner Guide to Tech and PC Shopping',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 10,
        img: BlogImg,
        title: 'Everything You Need to Know About Laptop X123 iCo 2023',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 11,
        img: BlogImg,
        title: 'Everything You Need to Know About Laptop X123 iCo 2023',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 12,
        img: BlogImg,
        title: 'The Beginner Guide to Tech and PC Shopping',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 13,
        img: BlogImg,
        title: 'The Best Smartwatches of 2023: Our Top Picks of Today',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 14,
        img: BlogImg,
        title: 'Top 10 Best-Selling Products of the Month: Tablet Edition',
        author: 'janet polly',
        published: '09-09-2022'
    },
    {
        id: 15,
        img: BlogImg,
        title: 'The Ultimate Guide to Tech Cyber Monday Shopping for You',
        author: 'janet polly',
        published: '09-09-2022'
    },
]

}

export default dummyData