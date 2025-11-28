import "./visitingplace.css";
const visitingPlaces = {
  "Andhra Pradesh": [
    { name: "Tirupati Temple", img: "https://tse2.mm.bing.net/th/id/OIP.MpwwmoIH--kEuI6zrbMdGAHaE6?rs=1&pid=ImgDetMain&o=7&rm=3", desc: "Famous temple and pilgrimage site." },
    { name: "Araku Valley", img: "https://tse4.mm.bing.net/th/id/OIP.ksFLmGuz0tGTE6BTXFm_vAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", desc: "Beautiful hills and coffee plantations." },
    { name: "Borra Caves", img: "https://i0.wp.com/weekendyaari.in/wp-content/uploads/2024/09/caves-1.jpg?resize=800%2C530&ssl=1", desc: "Ancient limestone caves with stalactites and stalagmites." },
  { name: "Ramoji Film City", img: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Ramoji_Film_City.jpg", desc: "World’s largest film studio complex with theme park attractions." },
  { name: "Visakhapatnam Beach", img: "https://media.tripinvites.com/places/visakhapatnam/visakhapatnam-beach-views-featured.jpg", desc: "Popular beach destination with scenic coastline." },
  { name: "Kailasagiri", img: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Kailasagiri.jpg", desc: "Hilltop park with panoramic views of Visakhapatnam city and coast." },
  { name: "Sri Sailam Temple", img: "https://cdn.shopify.com/s/files/1/0946/3329/6157/files/Srisailam-1-1024x683.jpg?v=1753266306", desc: "Ancient temple dedicated to Lord Mallikarjuna on the banks of Krishna river." },
  { name: "Konaseema", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Prabhalu_Festival.jpg/1200px-Prabhalu_Festival.jpg", desc: "Lush green delta region with coconut groves and backwaters." },
  { name: "Simhachalam Temple", img: "https://holidaysdna.com/wp-content/uploads/simhachalam-temple-visakhapatnam-india-tourism-1.jpg", desc: "Historic hilltop temple near Visakhapatnam." },
  { name: "Maredumilli Forests", img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/14/fe/f8/29/the-beautiful-mountain.jpg?w=900&h=500&s=1", desc: "Dense forests ideal for eco-tourism and waterfalls." }

  ],
  "Arunachal Pradesh": [
    { name: "Tawang Monastery", img: "https://i.pinimg.com/736x/1f/03/7e/1f037e5a655beaa2eacdd1ff5d449982.jpg", desc: "Largest monastery in Arunachal Pradesh." },
    { name: "Ziro Valley", img: "https://i.pinimg.com/736x/60/e6/8d/60e68d00c36e3cc00b1770a52c22c888.jpg", desc: "Famous for rice fields and scenic beauty." },
    { name: "Bomdila", img: "https://upload.wikimedia.org/wikipedia/commons/3/32/Bomdila.jpg", desc: "Hill town known for apple orchards and monasteries." },
  { name: "Sela Pass", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaCZCXWk-QfUO2eY3eOuQSeeBJPaIwNMU9SF8jA3psY7-SbDfxc0_7PEGTqtAC1nMw6lw&usqp=CAU", desc: "High-altitude mountain pass with snow-capped views." },
  { name: "Namdapha National Park", img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh7HTp6fGoLiDGZ82z7BboPdMgFR8rjU3Iq6EVmhtYHyLsmBy7N0-0p7n8v7jC1_b8t27C6zpL2gSTLp66kqrs-lS2pVmy200DLobPTthyZ-Vz_aF1HNkjeOlvzW__iJ10JGF9QJOtk-tJn/s1600/1E1A5586.jpeg", desc: "Biodiverse park home to rare flora and fauna." },
  { name: "Mechuka Valley", img: "https://easternroutes.com/wp-content/uploads/2019/02/Mechuka_Arunachal_Pradesh.jpg", desc: "Secluded valley with picturesque landscapes." },
  { name: "Pangin", img: "https://www.tourmyindia.com/states/arunachalpradesh/images/pangin1.jpg", desc: "Riverside town with scenic views and tribal culture." },
  { name: "Itanagar", img: "https://www.esikkimtourism.in/wp-content/uploads/2018/07/Itanagar-Jawaharlal-Nehru-State-Museum.jpg", desc: "State capital with historical sites and museums." },
  { name: "Parshuram Kund", img: "https://static.toiimg.com/photo/94883598.cms", desc: "Sacred Hindu pilgrimage site along the Lohit river." },
  { name: "Tippi", img: "https://d3sftlgbtusmnv.cloudfront.net/blog/wp-content/uploads/2025/01/Tippi-Travel-Guide-840x425.jpg", desc: "Known for bamboo forests and traditional tribal life." }

  ],
  "Assam": [
    { name: "Kaziranga National Park", img: "https://www.tigersafariindia.com/wp-content/uploads/2023/11/elephants-playing-in-kaziranga-national-park.jpg", desc: "Home of the one-horned rhinoceros." },
    { name: "Majuli Island", img: "https://i.pinimg.com/1200x/97/c5/a4/97c5a4de65f1915315bf7afe40a4bc10.jpg", desc: "World's largest river island." },
    { name: "Manas National Park", img: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Manas_landscape_rhino.jpg", desc: "UNESCO World Heritage site with rich wildlife." },
{ name: "Sivasagar", img: "https://s7ap1.scene7.com/is/image/incredibleindia/shiva-dol-sivasagar-assam-2-attr-hero?qlt=82&ts=1751459547120", desc: "Historic town known for Ahom-era monuments and temples." },
{ name: "Guwahati – Kamakhya Temple", img: "https://s7ap1.scene7.com/is/image/incredibleindia/kamakhya-temple-dispur-assam-2-attr-hero?qlt=82&ts=1742179171313", desc: "Famous hilltop temple and pilgrimage site." },
{ name: "Haflong", img: "https://static.toiimg.com/photo/msid-66346220,width-96,height-65.cms", desc: "Scenic hill station with lakes and waterfalls." },
{ name: "Tezpur", img: "https://upload.wikimedia.org/wikipedia/commons/8/80/Agnigarh_Hill%2C_Tezpur.JPG", desc: "Cultural town with historical sites and riverfront views." },
{ name: "Dibrugarh", img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/14/07/82/4f/mai-temple.jpg?w=600&h=-1&s=1", desc: "Tea city surrounded by lush plantations." },
{ name: "Jorhat", img: "https://s7ap1.scene7.com/is/image/incredibleindia/lachit-borphukan-maidam-jorhat-assam-1-attr-hero?qlt=82&ts=1742174331361", desc: "Gateway to tea gardens and cultural heritage." },
{ name: "Diphu", img: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Diphu_hills.JPG", desc: "Hill town in Karbi Anglong district with tribal culture." }

  ],
  "Bihar": [
    { name: "Bodh Gaya", img: "https://i.pinimg.com/736x/a3/2c/71/a32c716e7edfcc56aa77770ac9f21d56.jpg", desc: "Place of enlightenment of Buddha." },
    { name: "Nalanda University", img: "https://i.pinimg.com/1200x/33/33/db/3333dbd078d093cce94a2d9b79e71ef9.jpg" , desc: "Historic city with hot springs and Buddhist sites." },
{ name: "Vaishali", img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/23/68/8a/caption.jpg?w=1200&h=-1&s=1", desc: "Ancient city associated with Mahavira and Buddha." },
{ name: "Patna Sahib Gurudwara", img: "https://hblimg.mmtcdn.com/content/hubble/img/patna/mmt/activities/m_activities_patna_takht_sri_patna_sahib_l_453_604.jpg", desc: "Important Sikh pilgrimage site in Patna." },
{ name: "Kesaria Stupa", img: "https://dy3rma73kowlp.cloudfront.net/uploads/2024/08/kesaria-buddha-stupa.jpg", desc: "Ancient Buddhist stupa, one of the tallest in the world." },
{ name: "Gaya", img: "https://static.wixstatic.com/media/4d32f3_94cf08eff5a94f8580aa7e5b3ffdc648~mv2.jpg/v1/fill/w_568,h_320,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/4d32f3_94cf08eff5a94f8580aa7e5b3ffdc648~mv2.jpg", desc: "Religious city famous for Vishnupad Temple." },
{ name: "Buxar Fort", img: "https://atmabuxar.in/public/assets/images/hp4.jpg", desc: "Historic fort with archaeological significance." },
{ name: "Sasaram", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHKkD2lzaOuM9uskZF_KKA6ytN2j0aIXCTYg&s", desc: "City with the grand tomb of Sher Shah Suri." },
{ name: "Bihar Sharif", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq9bDsIKH0WeQQFWGMCoMF4moONbNrhoOeKepB56tb7ctXeTNEKG-5W1z1bFmN9GoBygo&usqp=CAU", desc: "Town known for historical mosques and shrines." }

  ],
  "Chhattisgarh": [
    { name: "Chitrakote Falls", img: "https://s7ap1.scene7.com/is/image/incredibleindia/chitrakote-water-falls-jagdalpur-chhattisgarh-1-attr-hero?qlt=82&ts=1727011277081", desc: "Niagara of India." },
    { name: "Barnawapara Wildlife Sanctuary", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoByWY3s9caVgQJ0LQu1p2iSk_arTNmoo2Sw&s", desc: "Rich flora and fauna." },
    { name: "Bhoramdeo Temple", img: "https://puratattva.in/wp-content/uploads/2022/07/Chhapari_Bhoramdev-Temple_Chhattisgarh-135.jpeg", desc: "Ancient temple known as the 'Khajuraho of Chhattisgarh'." },
{ name: "Kanger Valley National Park", img: "https://static.toiimg.com/thumb/msid-118943591,width-1280,height-720,resizemode-72/118943591.jpg", desc: "Home to the famous Kutumsar and Kailash caves." },
{ name: "Raipur", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Jawahar_Bazar%2C_Raipur.jpg/1200px-Jawahar_Bazar%2C_Raipur.jpg", desc: "Capital city with cultural and historical landmarks." },
{ name: "Sirpur", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9QxWIZEdbHYi5cBk0lpbPRpiN9xJOulVca7wAoqVzcJPGaHji0O2pzCxIePH4ao-jJsA&usqp=CAU", desc: "Archaeological site with Buddhist and Hindu monuments." },
{ name: "Dantewada", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPFVUOJcHeNGfgan42WinMIwom8kQdou76dBTErJuKrgIO5i23wG-WiQJ0ymBwYcHBVy4&usqp=CAU", desc: "Town near the famous Danteshwari Temple." },
{ name: "Maitri Bagh Zoo", img: "https://chhattisgarhpedia.com/upload/blog/maitri-garden-or-maitri-bagh-zoo-bhilai-chhattisgarh.webp", desc: "Zoo and botanical garden in Bhilai." },
{ name: "Achanakmar Wildlife Sanctuary", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh6vHit3y9Y4McXuZnaKLiZ0mRg_KPZ8RmtA&s", desc: "Biodiverse forest area ideal for safaris." },
{ name: "Dongargarh", img: "https://s7ap1.scene7.com/is/image/incredibleindia/old-maa-bamleshwari-devi-dongargarh-rajnandgaon-chhattisgarh-3-attr-hero?qlt=82&ts=1754895220823", desc: "Famous for the Maa Bamleshwari Temple on a hilltop." }

  ],
  "Goa": [
    { name: "Baga Beach", img: "URL_HERE", desc: "Famous beach with nightlife." },
    { name: "Basilica of Bom Jesus", img: "URL_HERE", desc: "UNESCO World Heritage site." },
    

  ],
  "Gujarat": [
    { name: "Statue of Unity", img: "URL_HERE", desc: "Tallest statue in the world." },
    { name: "Gir National Park", img: "URL_HERE", desc: "Home of Asiatic lions." }
  ],
  "Haryana": [
    { name: "Kurukshetra", img: "URL_HERE", desc: "Historic city from Mahabharata." },
    { name: "Sultanpur Bird Sanctuary", img: "URL_HERE", desc: "Famous for migratory birds." }
  ],
  "Himachal Pradesh": [
    { name: "Manali", img: "URL_HERE", desc: "Popular hill station." },
    { name: "Shimla", img: "URL_HERE", desc: "Famous colonial town." }
  ],
  "Jharkhand": [
    { name: "Ranchi", img: "URL_HERE", desc: "Capital city with natural beauty." },
    { name: "Betla National Park", img: "URL_HERE", desc: "Wildlife sanctuary with forests." }
  ],
  "Karnataka": [
    { name: "Bengaluru", img: "URL_HERE", desc: "Silicon Valley of India." },
    { name: "Mysuru Palace", img: "URL_HERE", desc: "Famous royal palace." }
  ],
  "Kerala": [
    { name: "Munnar", img: "URL_HERE", desc: "Tea gardens and scenic beauty." },
    { name: "Alleppey Backwaters", img: "URL_HERE", desc: "Houseboat experience in Kerala." }
  ],
  "Madhya Pradesh": [
    { name: "Khajuraho Temples", img: "URL_HERE", desc: "UNESCO World Heritage site." },
    { name: "Kanha National Park", img: "URL_HERE", desc: "Famous wildlife sanctuary." }
  ],
  "Maharashtra": [
    { name: "Mumbai", img: "URL_HERE", desc: "Financial hub and Bollywood." },
    { name: "Ajanta & Ellora Caves", img: "URL_HERE", desc: "Ancient rock-cut monuments." }
  ],
  "Manipur": [
    { name: "Loktak Lake", img: "URL_HERE", desc: "Famous floating lake." },
    { name: "Imphal", img: "URL_HERE", desc: "Capital city with historical sites." }
  ],
  "Meghalaya": [
    { name: "Cherrapunji", img: "URL_HERE", desc: "Wettest place on Earth." },
    { name: "Living Root Bridges", img: "URL_HERE", desc: "Natural root bridges." }
  ],
  "Mizoram": [
    { name: "Aizawl", img: "URL_HERE", desc: "Capital city with hills." },
    { name: "Vantawng Falls", img: "URL_HERE", desc: "Tallest waterfall in Mizoram." }
  ],
  "Nagaland": [
    { name: "Kohima", img: "URL_HERE", desc: "Capital city with cultural heritage." },
    { name: "Dzukou Valley", img: "URL_HERE", desc: "Scenic valley and trekking." }
  ],
  "Odisha": [
    { name: "Konark Sun Temple", img: "URL_HERE", desc: "UNESCO World Heritage site." },
    { name: "Puri Beach", img: "URL_HERE", desc: "Famous seaside destination." }
  ],
  "Punjab": [
    { name: "Golden Temple", img: "URL_HERE", desc: "Sacred Sikh shrine." },
    { name: "Jallianwala Bagh", img: "URL_HERE", desc: "Historic site." }
  ],
  "Rajasthan": [
    { name: "Jaipur", img: "URL_HERE", desc: "Pink City and forts." },
    { name: "Udaipur", img: "URL_HERE", desc: "City of lakes." }
  ],
  "Sikkim": [
    { name: "Gangtok", img: "URL_HERE", desc: "Capital city in the hills." },
    { name: "Tsomgo Lake", img: "URL_HERE", desc: "Glacial lake surrounded by mountains." }
  ],
  "Tamil Nadu": [
    { name: "Meenakshi Temple", img: "URL_HERE", desc: "One of the oldest and most famous temples in India." },
    { name: "Ooty", img: "URL_HERE", desc: "Queen of hill stations." }
  ],
  "Telangana": [
    { name: "Charminar", img: "URL_HERE", desc: "Iconic monument in Hyderabad." },
    { name: "Golconda Fort", img: "URL_HERE", desc: "Historic fortress." }
  ],
  "Tripura": [
    { name: "Ujjayanta Palace", img: "URL_HERE", desc: "Royal palace in Agartala." },
    { name: "Neermahal", img: "URL_HERE", desc: "Palace in the middle of a lake." }
  ],
  "Uttar Pradesh": [
    { name: "Taj Mahal", img: "URL_HERE", desc: "Symbol of love and UNESCO site." },
    { name: "Varanasi", img: "URL_HERE", desc: "Spiritual city on the Ganges." }
  ],
  "Uttarakhand": [
    { name: "Rishikesh", img: "URL_HERE", desc: "Yoga capital of the world." },
    { name: "Nainital", img: "URL_HERE", desc: "Beautiful hill station." }
  ],
  "West Bengal": [
    { name: "Kolkata", img: "URL_HERE", desc: "City of joy with colonial architecture." },
    { name: "Darjeeling", img: "URL_HERE", desc: "Famous for tea gardens and mountains." }
  ]
};

export default visitingPlaces;
