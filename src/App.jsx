import React, { useState, useMemo } from 'react';
import {
  Search, Heart, Plus, User, MapPin, Phone, Star, CheckCircle2,
  Car, Home, Smartphone, Briefcase, Wrench, Sofa, Dog, Shirt,
  SlidersHorizontal, X, ChevronRight, ArrowLeft, Calendar, Gauge,
  Fuel, Settings, ShieldCheck, Share2, Flag, Clock, Eye, Grid, List,
  Sparkles, Flame, MessageCircle, Award, ExternalLink
} from 'lucide-react';

// --- LIST.AM BRAND PALETTE ---
// Primary Blue: #0F65CC (Hover: #0C53A8)
// Accent Orange (TOP): #FF7A00
// Urgent Red: #E53935
// Success Green: #1E9E5A
// Background: #F5F7FA
// Surface: #FFFFFF
// Border: #E2E6EC
// Text Primary: #1E242B, Secondary: #5F6B7A

// --- MOCK SELLERS (12 USERS) ---
const SELLERS = [
  {
    id: 'u1',
    name: 'AutoElite Yerevan',
    type: 'Ավտոսրահ',
    verified: true,
    rating: 4.9,
    reviewsCount: 142,
    memberSince: '2019',
    location: 'Երևան, Կենտրոն',
    phone: '+374 91 45 20 11',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop',
    bio: 'Պաշտոնական ավտոներմուծում ԱՄՆ-ից, Եվրոպայից և Ճապոնիայից։ Բոլոր մեքենաները մաքսազերծված են և ստուգված։'
  },
  {
    id: 'u2',
    name: 'Արման Հակոբյան',
    type: 'Անհատ',
    verified: true,
    rating: 4.8,
    reviewsCount: 19,
    memberSince: '2021',
    location: 'Երևան, Արաբկիր',
    phone: '+374 93 77 12 34',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    bio: 'Վաճառում եմ իմ անձնական մեքենաները։ Միշտ ժամանակին սպասարկված և խնամված։'
  },
  {
    id: 'u3',
    name: 'Premium Motors AM',
    type: 'Ավտոսրահ',
    verified: true,
    rating: 5.0,
    reviewsCount: 87,
    memberSince: '2020',
    location: 'Երևան, Մալաթիա-Սեբաստիա',
    phone: '+374 77 88 99 00',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop',
    bio: 'Լյուքս դասի ավտոմեքենաների վաճառք և լիզինգ՝ արտոնյալ պայմաններով։'
  },
  {
    id: 'u4',
    name: 'Դավիթ Սարգսյան',
    type: 'Անհատ',
    verified: false,
    rating: 4.6,
    reviewsCount: 7,
    memberSince: '2023',
    location: 'Երևան, Աջափնյակ',
    phone: '+374 98 11 22 33',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    bio: 'Կապվեք Viber կամ WhatsApp-ով՝ ցանկացած ժամի։'
  },
  {
    id: 'u5',
    name: 'EcoDrive Armenia',
    type: 'Ավտոսրահ',
    verified: true,
    rating: 4.9,
    reviewsCount: 64,
    memberSince: '2022',
    location: 'Երևան, Նոր Նորք',
    phone: '+374 41 55 66 77',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop',
    bio: 'Էլեկտրամոբիլների և հիբրիդների մասնագիտացված կենտրոն։'
  },
  {
    id: 'u6',
    name: 'Կարեն Պետրոսյան',
    type: 'Անհատ',
    verified: true,
    rating: 4.7,
    reviewsCount: 12,
    memberSince: '2020',
    location: 'Գյումրի',
    phone: '+374 94 33 44 55',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    bio: 'Մեքենաները գտնվում են Գյումրիում, հնարավոր է նաև Երևան բերել։'
  },
  {
    id: 'u7',
    name: 'Vahan Auto Trade',
    type: 'Ավտոսրահ',
    verified: true,
    rating: 4.8,
    reviewsCount: 53,
    memberSince: '2018',
    location: 'Երևան, Շենգավիթ',
    phone: '+374 99 10 20 30',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&h=150&fit=crop',
    bio: 'Ուղիղ ներմուծում Կորեայից և ԱՄՆ-ից։ Տրամադրում ենք երաշխիք։'
  },
  {
    id: 'u8',
    name: 'Անի Մարտիրոսյան',
    type: 'Անհատ',
    verified: true,
    rating: 5.0,
    reviewsCount: 9,
    memberSince: '2022',
    location: 'Երևան, Կենտրոն',
    phone: '+374 95 60 70 80',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop',
    bio: 'Վաճառվում են միայն կանացի, խնամված և քիչ քշված մեքենաներ։'
  },
  {
    id: 'u9',
    name: 'Ararat Motors',
    type: 'Ավտոսրահ',
    verified: true,
    rating: 4.7,
    reviewsCount: 31,
    memberSince: '2021',
    location: 'Արտաշատ',
    phone: '+374 91 90 80 70',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
    bio: 'Ամենամատչելի գները Արարատի մարզում։ Հնարավոր է փոխանակում։'
  },
  {
    id: 'u10',
    name: 'Սամվել Գրիգորյան',
    type: 'Անհատ',
    verified: false,
    rating: 4.5,
    reviewsCount: 4,
    memberSince: '2024',
    location: 'Վանաձոր',
    phone: '+374 77 12 13 14',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop',
    bio: 'Շտապ վաճառք։ Գինը սակարկելի է մեքենայի մոտ։'
  },
  {
    id: 'u11',
    name: 'Luxury Estate AM',
    type: 'Գործակալություն',
    verified: true,
    rating: 4.9,
    reviewsCount: 110,
    memberSince: '2017',
    location: 'Երևան, Կենտրոն',
    phone: '+374 10 55 44 33',
    avatar: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=150&h=150&fit=crop',
    bio: 'Անշարժ գույքի վաճառք և վարձակալություն Երևանի բոլոր համայնքներում։'
  },
  {
    id: 'u12',
    name: 'TechStore Yerevan',
    type: 'Խանութ',
    verified: true,
    rating: 4.9,
    reviewsCount: 245,
    memberSince: '2019',
    location: 'Երևան, Արաբկիր',
    phone: '+374 44 99 88 77',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
    bio: 'Օրիգինալ Apple, Samsung և Xiaomi տեխնիկա՝ 1 տարի երաշխիքով։'
  }
];

// --- 36 CAR LISTINGS + OTHER CATEGORIES ---
const INITIAL_LISTINGS = [
  // 1-36: CARS
  { id: 'c1', category: 'cars', title: 'Toyota Camry XSE 2022', price: 24500, currency: '$', year: 2022, make: 'Toyota', mileage: '34,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.5 լ', location: 'Երևան, Կենտրոն', sellerId: 'u1', badge: 'ՏՈՊ', date: 'Այսօր, 14:20', views: 1245, image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&h=400&fit=crop', desc: 'Իդեալական վիճակում, լիովին մաքսազերծված, պանորամային տանիք, կարմիր կաշվե սրահ։' },
  { id: 'c2', category: 'cars', title: 'Mercedes-Benz E 350 4MATIC 2020', price: 32900, currency: '$', year: 2020, make: 'Mercedes-Benz', mileage: '48,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Երևան, Մալաթիա-Սեբաստիա', sellerId: 'u3', badge: 'ՇՏԱՊ', date: 'Այսօր, 13:55', views: 980, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop', desc: 'AMG փաթեթ, Burmester աուդիոհամակարգ, 360 տեսախցիկ, վթարված չի եղել։' },
  { id: 'c3', category: 'cars', title: 'BMW X5 xDrive40i 2021', price: 46500, currency: '$', year: 2021, make: 'BMW', mileage: '41,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '3.0 լ', location: 'Երևան, Կենտրոն', sellerId: 'u3', badge: 'ՏՈՊ', date: 'Այսօր, 12:10', views: 2103, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop', desc: 'M Sport փաթեթ, պնևմո կախոց, լազերային լույսեր, իդեալական վիճակ։' },
  { id: 'c4', category: 'cars', title: 'Tesla Model 3 Long Range 2022', price: 23800, currency: '$', year: 2022, make: 'Tesla', mileage: '29,000 կմ', fuel: 'Էլեկտրական', transmission: 'Ավտոմատ', engine: 'Dual Motor', location: 'Երևան, Նոր Նորք', sellerId: 'u5', badge: 'ՏՈՊ', date: 'Այսօր, 11:40', views: 1540, image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop', desc: 'Մեկ լիցքավորմամբ՝ 550 կմ։ Ավտոպիլոտ, տաքացվող նստատեղեր, մատչելի սպասարկում։' },
  { id: 'c5', category: 'cars', title: 'Hyundai Sonata Limited 2021', price: 18500, currency: '$', year: 2021, make: 'Hyundai', mileage: '52,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '1.6 լ', location: 'Երևան, Շենգավիթ', sellerId: 'u7', badge: '', date: 'Այսօր, 10:15', views: 612, image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600&h=400&fit=crop', desc: 'Բերված է ԱՄՆ-ից, ֆուլ կոմպլեկտացիա, Bose աուդիո, հեռակառավարվող կայանում։' },
  { id: 'c6', category: 'cars', title: 'Kia K5 GT-Line 2022', price: 19900, currency: '$', year: 2022, make: 'Kia', mileage: '38,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '1.6 լ', location: 'Երևան, Արաբկիր', sellerId: 'u2', badge: 'ՇՏԱՊ', date: 'Այսօր, 09:30', views: 890, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop', desc: 'Սպիտակ մարգարիտ գույն, սև սրահ, շատ քիչ քշված, գերազանց վիճակ։' },
  { id: 'c7', category: 'cars', title: 'Lexus RX 350 F-Sport 2019', price: 36000, currency: '$', year: 2019, make: 'Lexus', mileage: '63,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '3.5 լ', location: 'Երևան, Կենտրոն', sellerId: 'u1', badge: 'ՏՈՊ', date: 'Երեկ, 21:10', views: 1120, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=400&fit=crop', desc: 'Անթերի տեխնիկական և արտաքին վիճակ։ Որևէ ներդրում չի պահանջում։' },
  { id: 'c8', category: 'cars', title: 'Porsche Macan S 2020', price: 49000, currency: '$', year: 2020, make: 'Porsche', mileage: '37,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '3.0 լ', location: 'Երևան, Կենտրոն', sellerId: 'u3', badge: 'ՏՈՊ', date: 'Երեկ, 19:45', views: 1730, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop', desc: 'Sport Chrono փաթեթ, կաշվե սրահ, ամբողջական պատմություն սերվիս կենտրոնից։' },
  { id: 'c9', category: 'cars', title: 'Toyota RAV4 Hybrid 2021', price: 27400, currency: '$', year: 2021, make: 'Toyota', mileage: '45,000 կմ', fuel: 'Հիբրիդ', transmission: 'Ավտոմատ', engine: '2.5 լ', location: 'Երևան, Նոր Նորք', sellerId: 'u5', badge: '', date: 'Երեկ, 18:20', views: 745, image: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?w=600&h=400&fit=crop', desc: 'Շատ խնայողական հիբրիդ՝ 5.5 լ/100կմ քաղաքում։ Լիաքարշակ (AWD)։' },
  { id: 'c10', category: 'cars', title: 'Nissan Rogue SV 2020', price: 15800, currency: '$', year: 2020, make: 'Nissan', mileage: '71,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.5 լ', location: 'Արտաշատ', sellerId: 'u9', badge: 'ՇՏԱՊ', date: 'Երեկ, 17:05', views: 530, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop', desc: 'Մաքսազերծված է, ընթացքային մասերը իդեալական վիճակում են։' },
  { id: 'c11', category: 'cars', title: 'Honda CR-V Touring 2019', price: 21200, currency: '$', year: 2019, make: 'Honda', mileage: '68,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '1.5 լ', location: 'Երևան, Աջափնյակ', sellerId: 'u4', badge: '', date: 'Երեկ, 16:00', views: 410, image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=400&fit=crop', desc: 'Ամենաբարձր կոմպլեկտացիան, լյուկ, կաշի, Apple CarPlay։' },
  { id: 'c12', category: 'cars', title: 'Mercedes-Benz G 500 2018', price: 89000, currency: '$', year: 2018, make: 'Mercedes-Benz', mileage: '54,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '4.0 լ', location: 'Երևան, Կենտրոն', sellerId: 'u3', badge: 'ՏՈՊ', date: 'Երեկ, 15:15', views: 3420, image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=600&h=400&fit=crop', desc: 'Իդեալական վիճակ, Brabus թյունինգ տարրերով, սև մատ։' },
  { id: 'c13', category: 'cars', title: 'BMW 330i M-Sport 2020', price: 26500, currency: '$', year: 2020, make: 'BMW', mileage: '49,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Երևան, Կենտրոն', sellerId: 'u1', badge: '', date: 'Երեկ, 14:40', views: 670, image: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=600&h=400&fit=crop', desc: 'Վառ և դինամիկ սեդան, ամբողջությամբ սպասարկված։' },
  { id: 'c14', category: 'cars', title: 'Ford Mustang EcoBoost 2019', price: 18900, currency: '$', year: 2019, make: 'Ford', mileage: '61,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.3 լ', location: 'Գյումրի', sellerId: 'u6', badge: 'ՇՏԱՊ', date: 'Երեկ, 13:10', views: 1290, image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=600&h=400&fit=crop', desc: 'Հետաքրքիր առաջարկ, պատրաստ է ցանկացած ստուգման։' },
  { id: 'c15', category: 'cars', title: 'Chevrolet Malibu LT 2020', price: 13200, currency: '$', year: 2020, make: 'Chevrolet', mileage: '79,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '1.5 լ', location: 'Արտաշատ', sellerId: 'u9', badge: '', date: 'Երեկ, 12:00', views: 495, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop', desc: 'Մատչելի և փափուկ ավտոմեքենա՝ ընտանեկան օգտագործման համար։' },
  { id: 'c16', category: 'cars', title: 'Audi Q7 Premium Plus 2020', price: 38500, currency: '$', year: 2020, make: 'Audi', mileage: '58,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '3.0 լ', location: 'Երևան, Կենտրոն', sellerId: 'u8', badge: 'ՏՈՊ', date: 'Երեկ, 10:30', views: 880, image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=600&h=400&fit=crop', desc: '7 տեղանոց, մեծ ընտանեկան քրոսովեր, վիրտուալ կոկպիտ։' },
  { id: 'c17', category: 'cars', title: 'Toyota Corolla SE 2021', price: 16200, currency: '$', year: 2021, make: 'Toyota', mileage: '42,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Երևան, Շենգավիթ', sellerId: 'u7', badge: '', date: '2 օր առաջ', views: 540, image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&h=400&fit=crop', desc: 'Շատ հուսալի և էկոնոմ մեքենա, գրեթե նոր վիճակում։' },
  { id: 'c18', category: 'cars', title: 'Hyundai Elantra SEL 2022', price: 17100, currency: '$', year: 2022, make: 'Hyundai', mileage: '31,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Երևան, Արաբկիր', sellerId: 'u2', badge: '', date: '2 օր առաջ', views: 615, image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&h=400&fit=crop', desc: 'Նոր սերնդի դիզայն, կույր գոտիների սենսորներ, լիովին սպասարկված։' },
  { id: 'c19', category: 'cars', title: 'Mazda CX-5 Grand Touring 2020', price: 21500, currency: '$', year: 2020, make: 'Mazda', mileage: '55,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.5 լ', location: 'Երևան, Կենտրոն', sellerId: 'u8', badge: '', date: '2 օր առաջ', views: 430, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop', desc: 'Կարմիր գեղեցիկ գույն, Bose աուդիո, գերազանց վիճակ։' },
  { id: 'c20', category: 'cars', title: 'Volkswagen Tiguan SE 2021', price: 19800, currency: '$', year: 2021, make: 'Volkswagen', mileage: '47,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Վանաձոր', sellerId: 'u10', badge: 'ՇՏԱՊ', date: '2 օր առաջ', views: 380, image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop', desc: 'Գերմանական հուսալիություն, մեծ բեռնախցիկ, պանորամա։' },
  { id: 'c21', category: 'cars', title: 'Tesla Model Y Dual Motor 2023', price: 31500, currency: '$', year: 2023, make: 'Tesla', mileage: '18,000 կմ', fuel: 'Էլեկտրական', transmission: 'Ավտոմատ', engine: 'Dual Motor', location: 'Երևան, Նոր Նորք', sellerId: 'u5', badge: 'ՏՈՊ', date: '2 օր առաջ', views: 1640, image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop', desc: 'Գրեթե նոր էլեկտրամոբիլ, ներառում է տնային լիցքավորիչը։' },
  { id: 'c22', category: 'cars', title: 'Mercedes-Benz C 300 2019', price: 22900, currency: '$', year: 2019, make: 'Mercedes-Benz', mileage: '66,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Երևան, Շենգավիթ', sellerId: 'u7', badge: '', date: '3 օր առաջ', views: 790, image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600&h=400&fit=crop', desc: 'Սպասարկվել է միայն օրիգինալ պահեստամասերով։' },
  { id: 'c23', category: 'cars', title: 'Kia Sorento EX 2021', price: 25400, currency: '$', year: 2021, make: 'Kia', mileage: '50,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.5 լ', location: 'Երևան, Կենտրոն', sellerId: 'u1', badge: '', date: '3 օր առաջ', views: 510, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop', desc: 'Ընդարձակ ընտանեկան SUV, իդեալական է ճանապարհորդությունների համար։' },
  { id: 'c24', category: 'cars', title: 'Lexus ES 350 2020', price: 29800, currency: '$', year: 2020, make: 'Lexus', mileage: '44,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '3.5 լ', location: 'Երևան, Արաբկիր', sellerId: 'u2', badge: '', date: '3 օր առաջ', views: 625, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=400&fit=crop', desc: 'Ամենափափուկ սեդանը իր դասում, շատ խնամված։' },
  { id: 'c25', category: 'cars', title: 'Toyota Land Cruiser Prado 2018', price: 41000, currency: '$', year: 2018, make: 'Toyota', mileage: '92,000 կմ', fuel: 'Դիզել', transmission: 'Ավտոմատ', engine: '2.8 լ', location: 'Երևան, Կենտրոն', sellerId: 'u1', badge: 'ՏՈՊ', date: '3 օր առաջ', views: 1980, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop', desc: 'Դիզելային հուսալի շարժիչ, լիաքարշակ, անթերի վիճակ։' },
  { id: 'c26', category: 'cars', title: 'BMW 530i xDrive 2021', price: 35800, currency: '$', year: 2021, make: 'BMW', mileage: '39,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Երևան, Մալաթիա-Սեբաստիա', sellerId: 'u3', badge: '', date: '3 օր առաջ', views: 940, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop', desc: 'Ռեսթայլինգ մոդել, մեծ էկրան, իդեալական վիճակ։' },
  { id: 'c27', category: 'cars', title: 'Nissan Sentra SV 2021', price: 14500, currency: '$', year: 2021, make: 'Nissan', mileage: '57,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Գյումրի', sellerId: 'u6', badge: '', date: '4 օր առաջ', views: 330, image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&h=400&fit=crop', desc: 'Մատչելի գին, նոր անիվներ, փոքր վառելիքի ծախս։' },
  { id: 'c28', category: 'cars', title: 'Jeep Grand Cherokee Limited 2019', price: 24200, currency: '$', year: 2019, make: 'Jeep', mileage: '74,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '3.6 լ', location: 'Երևան, Աջափնյակ', sellerId: 'u4', badge: '', date: '4 օր առաջ', views: 470, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop', desc: 'Բարձր անցողունակություն, հարմարավետ սրահ։' },
  { id: 'c29', category: 'cars', title: 'Honda Accord Sport 2020', price: 20400, currency: '$', year: 2020, make: 'Honda', mileage: '60,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '1.5 լ', location: 'Երևան, Շենգավիթ', sellerId: 'u7', badge: '', date: '4 օր առաջ', views: 590, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop', desc: 'Գեղեցիկ սպորտային տեսք, շատ էկոնոմ։' },
  { id: 'c30', category: 'cars', title: 'Subaru Forester Premium 2020', price: 19200, currency: '$', year: 2020, make: 'Subaru', mileage: '64,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.5 լ', location: 'Վանաձոր', sellerId: 'u10', badge: '', date: '4 օր առաջ', views: 295, image: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?w=600&h=400&fit=crop', desc: 'Սիմետրիկ լիաքարշակ, իդեալական է ձմեռային ճանապարհների համար։' },
  { id: 'c31', category: 'cars', title: 'Chevrolet Equinox LT 2020', price: 15900, currency: '$', year: 2020, make: 'Chevrolet', mileage: '69,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '1.5 լ', location: 'Արտաշատ', sellerId: 'u9', badge: '', date: '5 օր առաջ', views: 410, image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=400&fit=crop', desc: 'Փափուկ ընթացք, լիովին սպասարկված, պատրաստ է շահագործման։' },
  { id: 'c32', category: 'cars', title: 'Hyundai Tucson SEL 2022', price: 23500, currency: '$', year: 2022, make: 'Hyundai', mileage: '28,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.5 լ', location: 'Երևան, Կենտրոն', sellerId: 'u8', badge: 'ՏՈՊ', date: '5 օր առաջ', views: 760, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop', desc: 'Նոր դիզայն, գրեթե գործարանային վիճակում։' },
  { id: 'c33', category: 'cars', title: 'Toyota Prius Prime 2020', price: 18700, currency: '$', year: 2020, make: 'Toyota', mileage: '53,000 կմ', fuel: 'Հիբրիդ', transmission: 'Ավտոմատ', engine: '1.8 լ', location: 'Երևան, Նոր Նորք', sellerId: 'u5', badge: '', date: '5 օր առաջ', views: 830, image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop', desc: 'Plug-in Hybrid՝ լիցքավորվող, շատ էժան երթևեկություն։' },
  { id: 'c34', category: 'cars', title: 'Audi A4 Premium 2019', price: 20900, currency: '$', year: 2019, make: 'Audi', mileage: '65,000 կմ', fuel: 'Բենզին', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Երևան, Կենտրոն', sellerId: 'u1', badge: '', date: '6 օր առաջ', views: 490, image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=600&h=400&fit=crop', desc: 'Quattro լիաքարշակ, շատ դինամիկ և կոմֆորտավետ։' },
  { id: 'c35', category: 'cars', title: 'Mercedes-Benz GLE 450 2021', price: 54000, currency: '$', year: 2021, make: 'Mercedes-Benz', mileage: '33,000 կմ', fuel: 'Հիբրիդ', transmission: 'Ավտոմատ', engine: '3.0 լ', location: 'Երևան, Մալաթիա-Սեբաստիա', sellerId: 'u3', badge: 'ՏՈՊ', date: '6 օր առաջ', views: 1510, image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=600&h=400&fit=crop', desc: 'EQ Boost մեղմ հիբրիդ, պնևմո կախոց, իդեալական վիճակ։' },
  { id: 'c36', category: 'cars', title: 'Ford Fusion Hybrid SE 2020', price: 14900, currency: '$', year: 2020, make: 'Ford', mileage: '72,000 կմ', fuel: 'Հիբրիդ', transmission: 'Ավտոմատ', engine: '2.0 լ', location: 'Արտաշատ', sellerId: 'u9', badge: 'ՇՏԱՊ', date: '1 շաբաթ առաջ', views: 620, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop', desc: 'Ծախսը՝ ընդամենը 5 լիտր։ Շատ հարմար և հուսալի։' },

  // OTHER CATEGORIES
  { id: 'r1', category: 'realestate', title: '3 սենյականոց բնակարան Կենտրոնում, 98 քմ', price: 215000, currency: '$', location: 'Երևան, Կենտրոն', sellerId: 'u11', badge: 'ՏՈՊ', date: 'Այսօր, 12:00', views: 840, image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop', desc: 'Նորակառույց շենքում, կապիտալ եվրովերանորոգում, բաց պատշգամբ։' },
  { id: 'r2', category: 'realestate', title: 'Սեփական տուն Նորք-Մարաշում, 240 քմ', price: 340000, currency: '$', location: 'Երևան, Նորք-Մարաշ', sellerId: 'u11', badge: 'ՇՏԱՊ', date: 'Երեկ, 16:40', views: 610, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop', desc: '2 հարկանի առանձնատուն, խնամված բակ և ավտոտնակ։' },
  { id: 'e1', category: 'electronics', title: 'iPhone 15 Pro Max 256GB Natural Titanium', price: 1120, currency: '$', location: 'Երևան, Արաբկիր', sellerId: 'u12', badge: 'ՏՈՊ', date: 'Այսօր, 11:15', views: 920, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&h=400&fit=crop', desc: 'Նոր, փակ տուփով, 1 տարի պաշտոնական երաշխիք։' },
  { id: 'e2', category: 'electronics', title: 'MacBook Air 15" M3 16GB/512GB', price: 1490, currency: '$', location: 'Երևան, Արաբկիր', sellerId: 'u12', badge: '', date: 'Երեկ, 14:10', views: 430, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop', desc: 'Իդեալական է ծրագրավորման և դիզայնի համար։' },
  { id: 'h1', category: 'home', title: 'Ժամանակակից անկյունային բազմոց', price: 480000, currency: '֏', location: 'Երևան, Շենգավիթ', sellerId: 'u4', badge: '', date: '2 օր առաջ', views: 215, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop', desc: 'Լավագույն որակի կտորից, բացվող մեխանիզմով։' },
  { id: 'j1', category: 'jobs', title: 'React / Frontend ծրագրավորող', price: 650000, currency: '֏', location: 'Երևան, Կենտրոն', sellerId: 'u12', badge: 'ՏՈՊ', date: 'Այսօր, 10:00', views: 540, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop', desc: 'Անհրաժեշտ է React, Tailwind CSS և TypeScript գիտելիքներ։' },

  // --- EXTRA LISTINGS FOR ALL OTHER CATEGORIES (realestate, electronics, home, jobs, services, fashion, pets) ---
  { id: 'r3', category: 'realestate', title: '2 սենյականոց բնակարան Արաբկիրում, 64 քմ', price: 128000, currency: '$', location: 'Երևան, Արաբկիր', sellerId: 'u11', badge: 'ՏՈՊ', date: 'Այսօր, 15:10', views: 540, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop', desc: 'Լուսավոր բնակարան Կոմիտասի հարևանությամբ, կահավորված և տեխնիկայով։' },
  { id: 'r4', category: 'realestate', title: '1 սենյականոց ստուդիա Նոր Նորքում, 42 քմ', price: 79000, currency: '$', location: 'Երևան, Նոր Նորք', sellerId: 'u11', badge: '', date: 'Այսօր, 11:30', views: 310, image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop', desc: 'Հարմար է ինչպես բնակության, այնպես էլ վարձակալության հանձնելու համար։' },
  { id: 'r5', category: 'realestate', title: '4 սենյականոց բնակարան Քանաքեռ-Զեյթունում, 125 քմ', price: 185000, currency: '$', location: 'Երևան, Կենտրոն', sellerId: 'u11', badge: 'ՇՏԱՊ', date: 'Երեկ, 19:20', views: 470, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop', desc: 'Ընդարձակ հյուրասենյակ, 2 սանհանգույց, ստորգետնյա կայանատեղի։' },
  { id: 'r6', category: 'realestate', title: 'Առևտրային տարածք Մաշտոցի պողոտայում, 85 քմ', price: 290000, currency: '$', location: 'Երևան, Կենտրոն', sellerId: 'u11', badge: 'ՏՈՊ', date: 'Երեկ, 14:05', views: 690, image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop', desc: 'Առաջին գիծ, բարձր վաճառելիություն, հարմար է սրահի կամ գրասենյակի համար։' },
  { id: 'r7', category: 'realestate', title: 'Ամառանոց Ծաղկաձորում, 320 քմ հողատարածք', price: 165000, currency: '$', location: 'Արտաշատ', sellerId: 'u11', badge: '', date: '2 օր առաջ', views: 405, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop', desc: 'Մաքուր օդ, տաղավար, մանղալի գոտի և գեղեցիկ տեսարան։' },
  { id: 'r8', category: 'realestate', title: 'Հողամաս Աշտարակի խճուղում, 1000 քմ', price: 95000, currency: '$', location: 'Երևան, Աջափնյակ', sellerId: 'u11', badge: '', date: '3 օր առաջ', views: 225, image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop', desc: 'Բոլոր կոմունիկացիաները մոտ են, սեփականության վկայականով։' },

  { id: 'e3', category: 'electronics', title: 'Samsung Galaxy S24 Ultra 512GB Titanium Gray', price: 1040, currency: '$', location: 'Երևան, Արաբկիր', sellerId: 'u12', badge: 'ՏՈՊ', date: 'Այսօր, 13:15', views: 780, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=400&fit=crop', desc: 'Նոր, օրիգինալ, S-Pen գրիչով և պաշտոնական երաշխիքով։' },
  { id: 'e4', category: 'electronics', title: 'PlayStation 5 Slim Disc Edition + 2 DualSense', price: 560, currency: '$', location: 'Երևան, Կենտրոն', sellerId: 'u12', badge: 'ՇՏԱՊ', date: 'Երեկ, 20:00', views: 650, image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&h=400&fit=crop', desc: 'Գերազանց վիճակում, ներառում է 3 խաղ և լրացուցիչ ջոյսթիք։' },
  { id: 'e5', category: 'electronics', title: 'Sony WH-1000XM5 Wireless Headphones', price: 320, currency: '$', location: 'Երևան, Արաբկիր', sellerId: 'u12', badge: '', date: 'Երեկ, 12:40', views: 290, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=400&fit=crop', desc: 'Ակտիվ աղմուկի մեկուսացում, մինչև 30 ժամ աշխատանք։' },
  { id: 'e6', category: 'electronics', title: 'LG OLED C4 55" 4K Smart TV', price: 1190, currency: '$', location: 'Երևան, Նոր Նորք', sellerId: 'u12', badge: 'ՏՈՊ', date: '2 օր առաջ', views: 512, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=400&fit=crop', desc: '144Hz, Dolby Vision, իդեալական է կինոյի և խաղերի համար։' },
  { id: 'e7', category: 'electronics', title: 'Canon EOS R6 Mark II Body', price: 2150, currency: '$', location: 'Երևան, Կենտրոն', sellerId: 'u12', badge: '', date: '3 օր առաջ', views: 340, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop', desc: 'Պրոֆեսիոնալ ֆոտոխցիկ՝ լուսանկարչության և 4K վիդեոյի համար։' },
  { id: 'e8', category: 'electronics', title: 'iPad Pro 13" M4 256GB Wi-Fi', price: 1250, currency: '$', location: 'Երևան, Արաբկիր', sellerId: 'u12', badge: '', date: '4 օր առաջ', views: 395, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=400&fit=crop', desc: 'Ultra Retina XDR էկրան, նոր, փաթեթավորված։' },

  { id: 'h2', category: 'home', title: 'Խոհանոցային կահույք՝ MDF ֆասադներով', price: 1450000, currency: '֏', location: 'Երևան, Արաբկիր', sellerId: 'u4', badge: 'ՏՈՊ', date: 'Այսօր, 09:50', views: 410, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop', desc: 'Պատվերով պատրաստված, ներկառուցված տեխնիկայի տեղով։' },
  { id: 'h3', category: 'home', title: 'Bosch Serie 6 լվացքի մեքենա 9 կգ', price: 295000, currency: '֏', location: 'Երևան, Նոր Նորք', sellerId: 'u12', badge: '', date: 'Երեկ, 17:15', views: 270, image: 'https://images.unsplash.com/photo-1626806782286-611d36672a4c?w=600&h=400&fit=crop', desc: 'Ինվերտորային շարժիչ, շատ լուռ աշխատանք։' },
  { id: 'h4', category: 'home', title: 'Փայտե ճաշասեղ + 6 աթոռ', price: 360000, currency: '֏', location: 'Գյումրի', sellerId: 'u6', badge: 'ՇՏԱՊ', date: '2 օր առաջ', views: 190, image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&h=400&fit=crop', desc: 'Բնական կաղնու փայտ, անթերի վիճակ։' },
  { id: 'h5', category: 'home', title: 'Dyson V15 Detect անլար փոշեկուլ', price: 340000, currency: '֏', location: 'Երևան, Կենտրոն', sellerId: 'u12', badge: '', date: '3 օր առաջ', views: 325, image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600&h=400&fit=crop', desc: 'Լազերային սենսորով, լրիվ կոմպլեկտով։' },
  { id: 'h6', category: 'home', title: 'Այգու ռոտանգային կահույքի հավաքածու', price: 520000, currency: '֏', location: 'Արտաշատ', sellerId: 'u9', badge: '', date: '5 օր առաջ', views: 155, image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=400&fit=crop', desc: 'Եղանակակայուն նյութից, բարձիկներով։' },

  { id: 'j2', category: 'jobs', title: 'Full-Stack ծրագրավորող (React / Node.js)', price: 950000, currency: '֏', location: 'Երևան, Կենտրոն', sellerId: 'u12', badge: 'ՏՈՊ', date: 'Այսօր, 11:00', views: 620, image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop', desc: 'Հիբրիդային գրաֆիկ, առողջության ապահովագրություն, բոնուսային համակարգ։' },
  { id: 'j3', category: 'jobs', title: 'Ավտոմեխանիկ / Ախտորոշման մասնագետ', price: 550000, currency: '֏', location: 'Երևան, Մալաթիա-Սեբաստիա', sellerId: 'u3', badge: 'ՇՏԱՊ', date: 'Երեկ, 15:30', views: 410, image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7a2f?w=600&h=400&fit=crop', desc: 'Պահանջվում է փորձ հիբրիդ և բենզինային մեքենաների սպասարկման ոլորտում։' },
  { id: 'j4', category: 'jobs', title: 'Վաճառքի մենեջեր (Ավտոսրահ)', price: 450000, currency: '֏', location: 'Երևան, Կենտրոն', sellerId: 'u1', badge: '', date: '2 օր առաջ', views: 330, image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop', desc: 'Հաճախորդների սպասարկում, տոկոսային հավելավճար վաճառքից։' },
  { id: 'j5', category: 'jobs', title: 'Գրաֆիկ դիզայներ (Photoshop / CorelDRAW)', price: 480000, currency: '֏', location: 'Երևան, Արաբկիր', sellerId: 'u8', badge: '', date: '3 օր առաջ', views: 295, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop', desc: 'Ֆլայերների, բուկլետների և սոցցանցերի պաստառների ձևավորում։' },
  { id: 'j6', category: 'jobs', title: 'Բետոնախառնիչի վարորդ', price: 600000, currency: '֏', location: 'Արտաշատ', sellerId: 'u9', badge: '', date: '4 օր առաջ', views: 210, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop', desc: 'C/CE կարգի վարորդական իրավունք, մշտական աշխատանք։' },

  { id: 's1', category: 'services', title: 'Ավտոմեքենաների համակարգչային ախտորոշում', price: 10000, currency: '֏', location: 'Երևան, Շենգավիթ', sellerId: 'u7', badge: 'ՏՈՊ', date: 'Այսօր, 10:20', views: 370, image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&h=400&fit=crop', desc: 'Օրիգինալ սարքավորումներով ստուգում գնելուց առաջ։' },
  { id: 's2', category: 'services', title: 'Բեռնափոխադրումներ Երևանում և մարզերում', price: 15000, currency: '֏', location: 'Երևան, Կենտրոն', sellerId: 'u4', badge: '', date: 'Երեկ, 18:00', views: 245, image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&h=400&fit=crop', desc: 'Կահույքի և տեխնիկայի զգույշ տեղափոխում բեռնիչների հետ։' },
  { id: 's3', category: 'services', title: 'Բնակարանների վերանորոգում և սալիկապատում', price: 12000, currency: '֏', location: 'Երևան, Նոր Նորք', sellerId: 'u10', badge: 'ՇՏԱՊ', date: '2 օր առաջ', views: 310, image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop', desc: 'Բարձր որակ, սեղմ ժամկետներ, պայմանագրային աշխատանք։' },
  { id: 's4', category: 'services', title: 'Պրոֆեսիոնալ քիմմաքրում և փայլեցում', price: 35000, currency: '֏', location: 'Երևան, Արաբկիր', sellerId: 'u2', badge: '', date: '3 օր առաջ', views: 280, image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&h=400&fit=crop', desc: 'Սրահի խորը մաքրում և կերամիկական պաշտպանություն։' },
  { id: 's5', category: 'services', title: 'Վեբ կայքերի պատրաստում (React / Vite)', price: 180000, currency: '֏', location: 'Երևան, Կենտրոն', sellerId: 'u12', badge: '', date: '4 օր առաջ', views: 195, image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop', desc: 'Ժամանակակից, արագ և ադապտիվ կայքերի մշակում։' },

  { id: 'f1', category: 'fashion', title: 'Բնական կաշվե բաճկոն (Unisex)', price: 85000, currency: '֏', location: 'Երևան, Կենտրոն', sellerId: 'u8', badge: 'ՏՈՊ', date: 'Այսօր, 12:45', views: 260, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=400&fit=crop', desc: 'Չափս՝ L, նոր, պիտակով, իտալական որակ։' },
  { id: 'f2', category: 'fashion', title: 'Nike Air Max 90 սպորտային կոշիկներ', price: 48000, currency: '֏', location: 'Երևան, Արաբկիր', sellerId: 'u12', badge: '', date: 'Երեկ, 16:20', views: 340, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop', desc: 'Օրիգինալ, չափս՝ 42, շատ հարմարավետ։' },
  { id: 'f3', category: 'fashion', title: 'Ձմեռային տաք վերարկու', price: 62000, currency: '֏', location: 'Գյումրի', sellerId: 'u6', badge: 'ՇՏԱՊ', date: '2 օր առաջ', views: 175, image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=400&fit=crop', desc: 'Բրդյա խառնուրդ, չափս՝ M/L։' },
  { id: 'f4', category: 'fashion', title: 'Դասական ձեռքի պայուսակ', price: 39000, currency: '֏', location: 'Երևան, Կենտրոն', sellerId: 'u8', badge: '', date: '4 օր առաջ', views: 140, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=400&fit=crop', desc: 'Ոճային և տարողունակ, գրեթե չի օգտագործվել։' },

  { id: 'p1', category: 'pets', title: 'Գերմանական հովվաշան ձագեր (պատվաստված)', price: 180000, currency: '֏', location: 'Երևան, Նոր Նորք', sellerId: 'u4', badge: 'ՏՈՊ', date: 'Այսօր, 14:00', views: 590, image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=600&h=400&fit=crop', desc: '2 ամսական, անձնագրով, առողջ և ակտիվ ձագեր։' },
  { id: 'p2', category: 'pets', title: 'Բրիտանական կապույտ կատվի ձագ', price: 95000, currency: '֏', location: 'Երևան, Արաբկիր', sellerId: 'u8', badge: '', date: 'Երեկ, 17:45', views: 420, image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&h=400&fit=crop', desc: 'Վարժեցված է տնակին, շատ հանգիստ բնավորությամբ։' },
  { id: 'p3', category: 'pets', title: 'Լաբրադոր ռետրիվեր (փաստաթղթերով)', price: 210000, currency: '֏', location: 'Արտաշատ', sellerId: 'u9', badge: 'ՇՏԱՊ', date: '2 օր առաջ', views: 315, image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=400&fit=crop', desc: 'Հիանալի ընկեր ընտանիքի և երեխաների համար։' },
  { id: 'p4', category: 'pets', title: 'Ակվարիումի ամբողջական հավաքածու 120 լ', price: 110000, currency: '֏', location: 'Երևան, Շենգավիթ', sellerId: 'u7', badge: '', date: '4 օր առաջ', views: 185, image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76924?w=600&h=400&fit=crop', desc: 'Ֆիլտրով, LED լուսավորությամբ և ձկներով։' },
];

const CATEGORIES = [
  { id: 'all', name: 'Բոլորը', icon: Grid },
  { id: 'cars', name: 'Տրանսպորտ', icon: Car },
  { id: 'realestate', name: 'Անշարժ գույք', icon: Home },
  { id: 'electronics', name: 'Էլեկտրոնիկա', icon: Smartphone },
  { id: 'home', name: 'Տուն և այգի', icon: Sofa },
  { id: 'jobs', name: 'Աշխատանք', icon: Briefcase },
  { id: 'services', name: 'Ծառայություններ', icon: Wrench },
  { id: 'fashion', name: 'Նորաձևություն', icon: Shirt },
  { id: 'pets', name: 'Կենդանիներ', icon: Dog }
];

const MAKES = ['Բոլորը', 'Toyota', 'Mercedes-Benz', 'BMW', 'Tesla', 'Hyundai', 'Kia', 'Lexus', 'Porsche', 'Nissan', 'Honda', 'Ford', 'Chevrolet', 'Audi', 'Mazda', 'Volkswagen', 'Jeep', 'Subaru'];
const LOCATIONS = ['Բոլորը', 'Երևան, Կենտրոն', 'Երևան, Արաբկիր', 'Երևան, Նոր Նորք', 'Երևան, Շենգավիթ', 'Երևան, Մալաթիա-Սեբաստիա', 'Երևան, Աջափնյակ', 'Գյումրի', 'Վանաձոր', 'Արտաշատ'];

export default function App() {
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [selectedCategory, setSelectedCategory] = useState('cars');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMake, setSelectedMake] = useState('Բոլորը');
  const [selectedLocation, setSelectedLocation] = useState('Բոլորը');
  const [selectedTransmission, setSelectedTransmission] = useState('Բոլորը');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [favorites, setFavorites] = useState(['c1', 'c3', 'c4']);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Navigation Views
  const [activeListing, setActiveListing] = useState(null);
  const [activeSellerId, setActiveSellerId] = useState(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  // New Ad Form State
  const [newAd, setNewAd] = useState({
    title: '',
    price: '',
    category: 'cars',
    make: 'Toyota',
    year: '2022',
    location: 'Երևան, Կենտրոն',
    desc: '',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop'
  });

  const activeSeller = useMemo(() => {
    return SELLERS.find(s => s.id === activeSellerId) || null;
  }, [activeSellerId]);

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const openSeller = (sellerId, e) => {
    if (e) e.stopPropagation();
    setActiveListing(null);
    setActiveSellerId(sellerId);
    setShowFavoritesOnly(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openListing = (item) => {
    setActiveListing(item);
    setShowPhone(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetHome = () => {
    setActiveListing(null);
    setActiveSellerId(null);
    setShowFavoritesOnly(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddListing = (e) => {
    e.preventDefault();
    if (!newAd.title || !newAd.price) return;
    const item = {
      id: 'custom-' + Date.now(),
      category: newAd.category,
      title: newAd.title,
      price: Number(newAd.price),
      currency: '$',
      year: Number(newAd.year) || 2022,
      make: newAd.make,
      mileage: 'Նոր',
      fuel: 'Բենզին',
      transmission: 'Ավտոմատ',
      engine: '2.0 լ',
      location: newAd.location,
      sellerId: 'u2',
      badge: 'ՏՈՊ',
      date: 'Հենց հիմա',
      views: 1,
      image: newAd.image || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop',
      desc: newAd.desc || 'Մանրամասների համար զանգահարել։'
    };
    setListings([item, ...listings]);
    setShowPostModal(false);
    setNewAd({ title: '', price: '', category: 'cars', make: 'Toyota', year: '2022', location: 'Երևան, Կենտրոն', desc: '', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop' });
    setSelectedCategory(item.category);
    resetHome();
  };

  const filteredListings = useMemo(() => {
    let result = listings.filter(item => {
      if (showFavoritesOnly && !favorites.includes(item.id)) return false;
      if (!showFavoritesOnly && selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && !item.desc.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (selectedCategory === 'cars' && selectedMake !== 'Բոլորը' && item.make !== selectedMake) return false;
      if (selectedLocation !== 'Բոլորը' && item.location !== selectedLocation) return false;
      if (selectedCategory === 'cars' && selectedTransmission !== 'Բոլորը' && item.transmission !== selectedTransmission) return false;
      if (maxPrice && item.currency === '$' && item.price > Number(maxPrice)) return false;
      return true;
    });

    if (sortBy === 'price_asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price_desc') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'views') result.sort((a, b) => b.views - a.views);
    return result;
  }, [listings, selectedCategory, searchQuery, selectedMake, selectedLocation, selectedTransmission, maxPrice, showFavoritesOnly, favorites, sortBy]);

  const sellerListings = useMemo(() => {
    if (!activeSellerId) return [];
    return listings.filter(l => l.sellerId === activeSellerId);
  }, [listings, activeSellerId]);

  const formatPrice = (price, currency) => `${price.toLocaleString()} ${currency}`;

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1E242B] font-sans">
      {/* --- HEADER (LIST.AM SIGNATURE BLUE) --- */}
      <header className="sticky top-0 z-40 bg-[#0F65CC] text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button onClick={resetHome} className="flex items-center gap-2 shrink-0 hover:opacity-95 transition">
            <div className="bg-white text-[#0F65CC] font-black text-2xl px-2.5 py-0.5 rounded-lg tracking-tight leading-none">
              list<span className="text-[#FF7A00]">.</span>am
            </div>
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative hidden md:block">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setActiveListing(null); setActiveSellerId(null); }}
              placeholder="Որոնել հայտարարություններ (օր․ Toyota Camry, iPhone...)"
              className="w-full h-10 pl-4 pr-11 rounded-lg bg-white text-[#1E242B] placeholder-[#8A94A6] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
            />
            <Search className="w-5 h-5 text-[#5F6B7A] absolute right-3 top-2.5" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => { setShowFavoritesOnly(!showFavoritesOnly); setActiveListing(null); setActiveSellerId(null); }}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                showFavoritesOnly ? 'bg-white/25 text-white' : 'hover:bg-white/15 text-white/95'
              }`}
              title="Նախընտրածներ"
            >
              <Heart className={`w-5 h-5 ${showFavoritesOnly ? 'fill-white' : ''}`} />
              <span className="hidden lg:inline">Նախընտրած</span>
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#FF7A00] text-white text-[11px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center px-1">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setShowPostModal(true)}
              className="flex items-center gap-1.5 bg-[#FF7A00] hover:bg-[#e66e00] text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Տեղադրել հայտարարություն</span>
            </button>
          </div>
        </div>

        {/* Category Strip */}
        <div className="bg-white border-b border-[#E2E6EC] text-[#1E242B]">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto no-scrollbar py-2">
            {CATEGORIES.map(cat => {
              const Icon = cat.icon;
              const isActive = !showFavoritesOnly && !activeSellerId && !activeListing && selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => { setSelectedCategory(cat.id); setShowFavoritesOnly(false); setActiveListing(null); setActiveSellerId(null); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-[#E8F1FC] text-[#0F65CC]'
                      : 'text-[#5F6B7A] hover:bg-[#F0F2F5] hover:text-[#1E242B]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* VIEW 1: SELLER PROFILE */}
        {activeSeller && !activeListing && (
          <div className="space-y-6">
            <button onClick={resetHome} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F65CC] hover:underline cursor-pointer">
              <ArrowLeft className="w-4 h-4" /> Վերադառնալ հայտարարություններին
            </button>

            <div className="bg-white rounded-xl border border-[#E2E6EC] p-6 shadow-xs flex flex-col md:flex-row gap-6 items-start">
              <img src={activeSeller.avatar} alt={activeSeller.name} className="w-24 h-24 rounded-full object-cover border-2 border-[#0F65CC]/20" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-2xl font-bold text-[#1E242B]">{activeSeller.name}</h1>
                  {activeSeller.verified && (
                    <span className="inline-flex items-center gap-1 bg-[#E8F5EE] text-[#1E9E5A] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Ստուգված
                    </span>
                  )}
                  <span className="bg-[#F0F2F5] text-[#5F6B7A] text-xs font-medium px-2.5 py-0.5 rounded-full">{activeSeller.type}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-[#5F6B7A] mb-3">
                  <span className="flex items-center gap-1 text-[#FF7A00] font-semibold">
                    <Star className="w-4 h-4 fill-[#FF7A00]" /> {activeSeller.rating} ({activeSeller.reviewsCount} կարծիք)
                  </span>
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {activeSeller.location}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> List.am-ում է {activeSeller.memberSince}թ.-ից</span>
                </div>

                <p className="text-[#4A5568] text-sm max-w-2xl mb-4">{activeSeller.bio}</p>

                <div className="flex flex-wrap items-center gap-3">
                  <a href={`tel:${activeSeller.phone}`} className="inline-flex items-center gap-2 bg-[#1E9E5A] hover:bg-[#178249] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition">
                    <Phone className="w-4 h-4" /> {activeSeller.phone}
                  </a>
                  <button className="inline-flex items-center gap-2 border border-[#0F65CC] text-[#0F65CC] hover:bg-[#E8F1FC] px-5 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer">
                    <MessageCircle className="w-4 h-4" /> Գրել նամակ
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-4 text-[#1E242B]">
                Օգտատիրոջ ակտիվ հայտարարությունները ({sellerListings.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {sellerListings.map(item => (
                  <ListingCard key={item.id} item={item} isFav={favorites.includes(item.id)} onToggleFav={toggleFavorite} onOpen={() => openListing(item)} onOpenSeller={openSeller} formatPrice={formatPrice} seller={activeSeller} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: LISTING DETAIL */}
        {activeListing && (() => {
          const seller = SELLERS.find(s => s.id === activeListing.sellerId) || SELLERS[0];
          const isFav = favorites.includes(activeListing.id);
          return (
            <div className="space-y-4">
              <button onClick={() => setActiveListing(null)} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F65CC] hover:underline cursor-pointer">
                <ArrowLeft className="w-4 h-4" /> Վերադառնալ ցանկին
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Image & Specs */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-white rounded-xl border border-[#E2E6EC] overflow-hidden shadow-xs">
                    <div className="relative bg-black/5 aspect-[16/10]">
                      <img src={activeListing.image} alt={activeListing.title} className="w-full h-full object-cover" />
                      {activeListing.badge === 'ՏՈՊ' && (
                        <span className="absolute top-3 left-3 bg-[#FF7A00] text-white text-xs font-bold px-2.5 py-1 rounded-md shadow">ՏՈՊ</span>
                      )}
                      {activeListing.badge === 'ՇՏԱՊ' && (
                        <span className="absolute top-3 left-3 bg-[#E53935] text-white text-xs font-bold px-2.5 py-1 rounded-md shadow">ՇՏԱՊ</span>
                      )}
                      <button
                        onClick={(e) => toggleFavorite(e, activeListing.id)}
                        className="absolute top-3 right-3 bg-white/95 hover:bg-white p-2 rounded-full shadow cursor-pointer"
                      >
                        <Heart className={`w-5 h-5 ${isFav ? 'fill-[#E53935] text-[#E53935]' : 'text-[#5F6B7A]'}`} />
                      </button>
                    </div>

                    <div className="p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                        <h1 className="text-xl sm:text-2xl font-bold text-[#1E242B]">{activeListing.title}</h1>
                        <div className="text-2xl font-black text-[#0F65CC] whitespace-nowrap">
                          {formatPrice(activeListing.price, activeListing.currency)}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#5F6B7A] pb-4 border-b border-[#E2E6EC]">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {activeListing.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {activeListing.date}</span>
                        <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {activeListing.views} դիտում</span>
                      </div>

                      {activeListing.category === 'cars' && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-b border-[#E2E6EC]">
                          <div className="bg-[#F5F7FA] p-3 rounded-lg">
                            <div className="text-xs text-[#5F6B7A] mb-0.5">Տարեթիվ</div>
                            <div className="font-semibold text-sm">{activeListing.year}</div>
                          </div>
                          <div className="bg-[#F5F7FA] p-3 rounded-lg">
                            <div className="text-xs text-[#5F6B7A] mb-0.5">Վազքը</div>
                            <div className="font-semibold text-sm">{activeListing.mileage}</div>
                          </div>
                          <div className="bg-[#F5F7FA] p-3 rounded-lg">
                            <div className="text-xs text-[#5F6B7A] mb-0.5">Վառելիք</div>
                            <div className="font-semibold text-sm">{activeListing.fuel}</div>
                          </div>
                          <div className="bg-[#F5F7FA] p-3 rounded-lg">
                            <div className="text-xs text-[#5F6B7A] mb-0.5">Փոխանցման տուփ</div>
                            <div className="font-semibold text-sm">{activeListing.transmission}</div>
                          </div>
                        </div>
                      )}

                      <div className="pt-4">
                        <h3 className="font-bold text-sm text-[#1E242B] mb-2">Նկարագրություն</h3>
                        <p className="text-[#4A5568] text-sm leading-relaxed">{activeListing.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Seller Card */}
                <div className="space-y-4">
                  <div className="bg-white rounded-xl border border-[#E2E6EC] p-5 shadow-xs space-y-4">
                    <div
                      onClick={(e) => openSeller(seller.id, e)}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <img src={seller.avatar} alt={seller.name} className="w-14 h-14 rounded-full object-cover border border-[#E2E6EC]" />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-[#1E242B] group-hover:text-[#0F65CC] transition flex items-center gap-1 truncate">
                          {seller.name}
                          {seller.verified && <CheckCircle2 className="w-4 h-4 text-[#1E9E5A] shrink-0" />}
                        </div>
                        <div className="text-xs text-[#5F6B7A]">{seller.type} • {seller.memberSince}թ.-ից</div>
                        <div className="text-xs text-[#FF7A00] font-semibold flex items-center gap-1 mt-0.5">
                          <Star className="w-3.5 h-3.5 fill-[#FF7A00]" /> {seller.rating} ({seller.reviewsCount} կարծիք)
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#8A94A6] group-hover:text-[#0F65CC]" />
                    </div>

                    <button
                      onClick={() => setShowPhone(!showPhone)}
                      className="w-full bg-[#1E9E5A] hover:bg-[#178249] text-white font-semibold py-3 rounded-lg text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                    >
                      <Phone className="w-4 h-4" />
                      {showPhone ? seller.phone : 'Ցույց տալ հեռախոսահամարը'}
                    </button>

                    <button
                      onClick={(e) => openSeller(seller.id, e)}
                      className="w-full border border-[#0F65CC] text-[#0F65CC] hover:bg-[#E8F1FC] font-semibold py-2.5 rounded-lg text-sm transition cursor-pointer"
                    >
                      Տեսնել վաճառողի բոլոր հայտարարությունները
                    </button>

                    <div className="bg-[#F5F7FA] rounded-lg p-3 text-xs text-[#5F6B7A] flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#1E9E5A] shrink-0 mt-0.5" />
                      <span>Մի փոխանցեք կանխավճար մինչև ապրանքն անձամբ չտեսնեք և չստուգեք փաստաթղթերը։</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* VIEW 3: MAIN CATALOG */}
        {!activeListing && !activeSeller && (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-64 shrink-0 space-y-4">
              <div className="bg-white rounded-xl border border-[#E2E6EC] p-4 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-sm flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#0F65CC]" /> Ֆիլտրեր
                  </h2>
                  <button
                    onClick={() => { setSelectedMake('Բոլորը'); setSelectedLocation('Բոլորը'); setSelectedTransmission('Բոլորը'); setMaxPrice(''); setSearchQuery(''); }}
                    className="text-xs text-[#0F65CC] hover:underline cursor-pointer"
                  >
                    Մաքրել
                  </button>
                </div>

                {selectedCategory === 'cars' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#5F6B7A] mb-1.5">Մակնիշ</label>
                    <select
                      value={selectedMake}
                      onChange={(e) => setSelectedMake(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-lg border border-[#E2E6EC] text-sm bg-white focus:outline-none focus:border-[#0F65CC]"
                    >
                      {MAKES.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#5F6B7A] mb-1.5">Տարածաշրջան</label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-lg border border-[#E2E6EC] text-sm bg-white focus:outline-none focus:border-[#0F65CC]"
                  >
                    {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>

                {selectedCategory === 'cars' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#5F6B7A] mb-1.5">Փոխանցման տուփ</label>
                    <select
                      value={selectedTransmission}
                      onChange={(e) => setSelectedTransmission(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-lg border border-[#E2E6EC] text-sm bg-white focus:outline-none focus:border-[#0F65CC]"
                    >
                      <option value="Բոլորը">Բոլորը</option>
                      <option value="Ավտոմատ">Ավտոմատ</option>
                      <option value="Մեխանիկական">Մեխանիկական</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#5F6B7A] mb-1.5">Առավելագույն գին ($)</label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="օր․ 25000"
                    className="w-full h-9 px-3 rounded-lg border border-[#E2E6EC] text-sm focus:outline-none focus:border-[#0F65CC]"
                  />
                </div>
              </div>

              {/* Popular Sellers Mini Widget */}
              <div className="bg-white rounded-xl border border-[#E2E6EC] p-4 shadow-xs hidden lg:block">
                <h3 className="font-bold text-sm mb-3 text-[#1E242B]">Հայտնի ավտոսրահներ</h3>
                <div className="space-y-2.5">
                  {SELLERS.filter(s => s.type === 'Ավտոսրահ').slice(0, 4).map(seller => (
                    <button
                      key={seller.id}
                      onClick={() => openSeller(seller.id)}
                      className="w-full flex items-center gap-2.5 text-left hover:bg-[#F5F7FA] p-1.5 rounded-lg transition cursor-pointer"
                    >
                      <img src={seller.avatar} alt={seller.name} className="w-8 h-8 rounded-full object-cover" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#1E242B] truncate flex items-center gap-1">
                          {seller.name}
                          <CheckCircle2 className="w-3 h-3 text-[#1E9E5A] shrink-0" />
                        </div>
                        <div className="text-[11px] text-[#5F6B7A]">⭐ {seller.rating} • {seller.reviewsCount} կարծիք</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Listings Feed */}
            <section className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h1 className="text-lg font-bold text-[#1E242B]">
                  {showFavoritesOnly ? 'Նախընտրած հայտարարություններ' : (CATEGORIES.find(c => c.id === selectedCategory)?.name || 'Հայտարարություններ')}
                  <span className="text-sm font-normal text-[#5F6B7A] ml-2">({filteredListings.length})</span>
                </h1>

                <div className="flex items-center gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-9 px-3 rounded-lg border border-[#E2E6EC] bg-white text-xs font-medium text-[#1E242B] focus:outline-none focus:border-[#0F65CC]"
                  >
                    <option value="newest">Նորերը առաջինը</option>
                    <option value="price_asc">Նախ՝ էժանները</option>
                    <option value="price_desc">Նախ՝ թանկերը</option>
                    <option value="views">Ամենադիտվածները</option>
                  </select>

                  <div className="flex bg-white border border-[#E2E6EC] rounded-lg overflow-hidden">
                    <button onClick={() => setViewMode('grid')} className={`p-2 cursor-pointer ${viewMode === 'grid' ? 'bg-[#E8F1FC] text-[#0F65CC]' : 'text-[#5F6B7A]'}`}>
                      <Grid className="w-4 h-4" />
                    </button>
                    <button onClick={() => setViewMode('list')} className={`p-2 cursor-pointer ${viewMode === 'list' ? 'bg-[#E8F1FC] text-[#0F65CC]' : 'text-[#5F6B7A]'}`}>
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {filteredListings.length === 0 ? (
                <div className="bg-white rounded-xl border border-[#E2E6EC] p-12 text-center">
                  <Search className="w-10 h-10 text-[#CBD5E1] mx-auto mb-3" />
                  <p className="text-[#5F6B7A] font-medium">Արդյունքներ չեն գտնվել։ Փորձեք փոխել ֆիլտրերը։</p>
                </div>
              ) : (
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4' : 'space-y-3'}>
                  {filteredListings.map(item => {
                    const seller = SELLERS.find(s => s.id === item.sellerId) || SELLERS[0];
                    return (
                      <ListingCard
                        key={item.id}
                        item={item}
                        seller={seller}
                        viewMode={viewMode}
                        isFav={favorites.includes(item.id)}
                        onToggleFav={toggleFavorite}
                        onOpen={() => openListing(item)}
                        onOpenSeller={openSeller}
                        formatPrice={formatPrice}
                      />
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* --- POST AD MODAL --- */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl relative">
            <button onClick={() => setShowPostModal(false)} className="absolute top-4 right-4 text-[#5F6B7A] hover:text-[#1E242B] cursor-pointer">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold mb-4 text-[#1E242B]">Տեղադրել նոր հայտարարություն</h2>
            <form onSubmit={handleAddListing} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#5F6B7A] mb-1">Վերնագիր *</label>
                <input
                  required
                  value={newAd.title}
                  onChange={(e) => setNewAd({ ...newAd, title: e.target.value })}
                  placeholder="օր․ Toyota Camry 2021"
                  className="w-full h-10 px-3 rounded-lg border border-[#E2E6EC] text-sm focus:outline-none focus:border-[#0F65CC]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5F6B7A] mb-1">Գին ($) *</label>
                  <input
                    required
                    type="number"
                    value={newAd.price}
                    onChange={(e) => setNewAd({ ...newAd, price: e.target.value })}
                    placeholder="20000"
                    className="w-full h-10 px-3 rounded-lg border border-[#E2E6EC] text-sm focus:outline-none focus:border-[#0F65CC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5F6B7A] mb-1">Տարեթիվ</label>
                  <input
                    type="number"
                    value={newAd.year}
                    onChange={(e) => setNewAd({ ...newAd, year: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-[#E2E6EC] text-sm focus:outline-none focus:border-[#0F65CC]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5F6B7A] mb-1">Բաժին</label>
                  <select
                    value={newAd.category}
                    onChange={(e) => setNewAd({ ...newAd, category: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-lg border border-[#E2E6EC] text-sm bg-white"
                  >
                    <option value="cars">Տրանսպորտ</option>
                    <option value="realestate">Անշարժ գույք</option>
                    <option value="electronics">Էլեկտրոնիկա</option>
                    <option value="home">Տուն և այգի</option>
                    <option value="jobs">Աշխատանք</option>
                    <option value="services">Ծառայություններ</option>
                    <option value="fashion">Նորաձևություն</option>
                    <option value="pets">Կենդանիներ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5F6B7A] mb-1">Վայր</label>
                  <select
                    value={newAd.location}
                    onChange={(e) => setNewAd({ ...newAd, location: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-lg border border-[#E2E6EC] text-sm bg-white"
                  >
                    {LOCATIONS.filter(l => l !== 'Բոլորը').map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5F6B7A] mb-1">Նկարագրություն</label>
                <textarea
                  rows={3}
                  value={newAd.desc}
                  onChange={(e) => setNewAd({ ...newAd, desc: e.target.value })}
                  placeholder="Գրեք մանրամասները..."
                  className="w-full p-3 rounded-lg border border-[#E2E6EC] text-sm focus:outline-none focus:border-[#0F65CC]"
                />
              </div>
              <button type="submit" className="w-full bg-[#FF7A00] hover:bg-[#e66e00] text-white font-semibold py-2.5 rounded-lg text-sm transition cursor-pointer">
                Հրապարակել հայտարարությունը
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-[#E2E6EC] mt-12 py-6 text-center text-xs text-[#5F6B7A]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>© 2026 list.am կլոն — Ստեղծված է React-ով և Tailwind CSS-ով</div>
          <div className="flex items-center gap-4">
            <span className="hover:text-[#0F65CC] cursor-pointer">Կանոններ</span>
            <span className="hover:text-[#0F65CC] cursor-pointer">Օգնություն</span>
            <span className="hover:text-[#0F65CC] cursor-pointer">Հետադարձ կապ</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ListingCard({ item, seller, viewMode = 'grid', isFav, onToggleFav, onOpen, onOpenSeller, formatPrice }) {
  if (viewMode === 'list') {
    return (
      <div
        onClick={onOpen}
        className="bg-white rounded-xl border border-[#E2E6EC] hover:border-[#0F65CC]/50 hover:shadow-md transition overflow-hidden flex flex-col sm:flex-row cursor-pointer group"
      >
        <div className="relative w-full sm:w-56 h-44 sm:h-auto shrink-0 bg-gray-100">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300" />
          {item.badge === 'ՏՈՊ' && <span className="absolute top-2 left-2 bg-[#FF7A00] text-white text-[10px] font-bold px-2 py-0.5 rounded">ՏՈՊ</span>}
          {item.badge === 'ՇՏԱՊ' && <span className="absolute top-2 left-2 bg-[#E53935] text-white text-[10px] font-bold px-2 py-0.5 rounded">ՇՏԱՊ</span>}
        </div>
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-bold text-[#1E242B] group-hover:text-[#0F65CC] transition">{item.title}</h3>
              <button onClick={(e) => onToggleFav(e, item.id)} className="p-1 cursor-pointer">
                <Heart className={`w-5 h-5 ${isFav ? 'fill-[#E53935] text-[#E53935]' : 'text-[#8A94A6] hover:text-[#E53935]'}`} />
              </button>
            </div>
            <div className="text-lg font-black text-[#0F65CC] mt-1">{formatPrice(item.price, item.currency)}</div>
            <p className="text-xs text-[#5F6B7A] mt-2 line-clamp-2">{item.desc}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[#F0F2F5] text-xs text-[#5F6B7A]">
            <button onClick={(e) => onOpenSeller(seller.id, e)} className="flex items-center gap-1.5 hover:text-[#0F65CC] font-medium cursor-pointer">
              <img src={seller.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
              <span>{seller.name}</span>
              {seller.verified && <CheckCircle2 className="w-3.5 h-3.5 text-[#1E9E5A]" />}
            </button>
            <div className="flex items-center gap-3">
              <span>{item.location}</span>
              <span>{item.date}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onOpen}
      className="bg-white rounded-xl border border-[#E2E6EC] hover:border-[#0F65CC]/50 hover:shadow-md transition overflow-hidden flex flex-col cursor-pointer group"
    >
      <div className="relative h-44 bg-gray-100 overflow-hidden">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300" />
        {item.badge === 'ՏՈՊ' && <span className="absolute top-2 left-2 bg-[#FF7A00] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">ՏՈՊ</span>}
        {item.badge === 'ՇՏԱՊ' && <span className="absolute top-2 left-2 bg-[#E53935] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">ՇՏԱՊ</span>}
        <button
          onClick={(e) => onToggleFav(e, item.id)}
          className="absolute top-2 right-2 bg-white/90 hover:bg-white p-1.5 rounded-full shadow-xs cursor-pointer"
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-[#E53935] text-[#E53935]' : 'text-[#5F6B7A]'}`} />
        </button>
      </div>

      <div className="p-3.5 flex-1 flex flex-col">
        <div className="text-lg font-black text-[#1E242B] leading-tight">
          {formatPrice(item.price, item.currency)}
        </div>
        <h3 className="text-sm font-medium text-[#1E242B] group-hover:text-[#0F65CC] transition mt-1 line-clamp-1">
          {item.title}
        </h3>
        {item.category === 'cars' && (
          <div className="text-xs text-[#5F6B7A] mt-1">
            {item.year} • {item.mileage} • {item.fuel}
          </div>
        )}

        <div className="mt-auto pt-3 flex items-center justify-between gap-2 text-[11px] text-[#5F6B7A] border-t border-[#F0F2F5]">
          <button
            onClick={(e) => onOpenSeller(seller.id, e)}
            className="flex items-center gap-1.5 hover:text-[#0F65CC] font-medium truncate cursor-pointer"
          >
            <img src={seller.avatar} alt="" className="w-4.5 h-4.5 rounded-full object-cover shrink-0" />
            <span className="truncate">{seller.name}</span>
          </button>
          <span className="shrink-0">{item.date}</span>
        </div>
      </div>
    </div>
  );
}
