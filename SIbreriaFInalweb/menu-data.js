/* Data menu SIBRERIA. Format baris: *Nama|deskripsi|harga  (tanda * = andalan) */
const MENU = {
kopi:{judul:"Kopi",warna:"#7A4524",foto:"img/kopi.jpg",pos:"50% 40%",ket:"Dari espresso klasik sampai kopi susu kekinian.",data:`
Espresso|Shot tunggal, pekat dan bersih|15.000
Doppio|Espresso ganda untuk yang butuh tenaga|20.000
Americano|Espresso dengan air panas|20.000
Long Black|Crema tebal, rasa tegas|22.000
*COCOFFEE Latte|Latte dengan latte art, andalan kami|28.000
Caffè Latte|Espresso dan susu lembut|27.000
Cappuccino|Busa susu tebal, seimbang|27.000
Flat White|Susu mikro halus, kopi lebih terasa|28.000
Macchiato|Espresso dengan noda busa susu|22.000
Piccolo|Espresso mini dengan susu hangat|22.000
Cortado|Espresso dan susu sama banyak|25.000
Mocha|Kopi, cokelat, dan susu|30.000
*Kopi Susu SIBRERIA|Kopi susu gula aren racikan rumah|22.000
Es Kopi Susu|Kopi susu dingin yang segar|20.000
Kopi Susu Gula Aren|Manis alami gula aren|22.000
Affogato|Es krim vanila disiram espresso|32.000
Vanilla Latte|Latte dengan sirup vanila|30.000
Caramel Latte|Latte manis dengan karamel|30.000
Hazelnut Latte|Aroma kacang hazelnut|30.000
Butterscotch Latte|Manis gurih butterscotch|31.000
Salted Caramel Latte|Karamel dengan sentuhan asin|32.000
Pandan Latte|Latte beraroma pandan|30.000
Coconut Latte|Latte dengan susu kelapa|30.000
Tiramisu Latte|Rasa tiramisu dalam secangkir|32.000
Mocha Hazelnut|Cokelat dan hazelnut|33.000
Kopi Tubruk|Seduh tradisional, diseduh langsung|12.000
Kopi Kayu Manis|Kopi dengan aroma kayu manis|18.000
Kopi Rempah|Kopi hangat dengan rempah|18.000
V60 Manual Brew|Seduh tangan, rasa jernih|30.000
Japanese Iced Coffee|Diseduh panas, didinginkan langsung|28.000
Cold Brew|Seduh dingin 12 jam|28.000
Cold Brew Tonic|Cold brew dengan tonic water|32.000
Espresso Tonic|Espresso, tonic, dan lemon|30.000
Es Americano Lemon|Americano dingin dengan lemon|24.000
Kopi Cokelat|Kopi dengan cokelat pekat|26.000
Dalgona Coffee|Busa kopi manis di atas susu|28.000
Es Kopi Pandan|Kopi susu dengan sirup pandan|28.000
Es Kopi Karamel|Kopi susu dingin, saus karamel|27.000
Es Kopi Hazelnut|Kopi susu dingin aroma hazelnut|27.000
Es Kopi Vanila|Kopi susu dingin vanila|26.000
Es Kopi Kelapa|Kopi susu dengan santan kelapa|27.000
Es Kopi Mocha|Kopi, cokelat, dan susu dingin|28.000
Iced Latte|Espresso dan susu dingin|26.000
Iced Cappuccino|Espresso, susu, busa dingin|27.000
Iced Mocha|Mocha dingin dengan es batu|29.000
Iced Flat White|Flat white versi dingin|29.000
Frappe Kopi|Kopi blend dingin dengan es|30.000
Frappe Mocha|Mocha blend dengan krim|32.000
Kopi Jahe|Kopi dengan jahe hangat|20.000
Kopi Gula Merah|Kopi hitam gula merah|18.000
Kopi Susu Panas|Kopi susu klasik hangat|20.000
Kopi Telur|Kopi dengan kuning telur kocok|24.000
Affogato Caramel|Es krim, espresso, saus karamel|35.000
Magic|Espresso ristretto dan susu hangat|26.000
Latte Art Special|Latte dengan gambar pilihan barista|32.000
Single Origin Pour Over|Biji pilihan, seduh manual|35.000
`},
roti:{judul:"Roti",warna:"#B8742F",foto:"img/roti.jpg",pos:"50% 50%",ket:"Bakery segar setiap hari, manis maupun gurih.",data:`
Roti Tawar Panggang|Tebal, renyah di luar, empuk di dalam|12.000
Roti Bakar Cokelat Keju|Klasik yang selalu laris|18.000
Roti Bakar Srikaya|Selai srikaya dan mentega|15.000
Roti Sobek Original|Lembut dan mudah disobek|15.000
Roti Sobek Cokelat|Isi cokelat leleh|18.000
Roti Sobek Keju|Taburan keju gurih|18.000
*Cinnamon Roll Kucing|Roti gulung berwajah kucing lucu|22.000
Cinnamon Roll Original|Kayu manis dan glaze gula|20.000
Croissant Butter|Berlapis, harum mentega|22.000
Croissant Almond|Isi krim almond|28.000
Pain au Chocolat|Croissant dengan batang cokelat|26.000
Danish Buah|Pastry dengan topping buah|24.000
Danish Keju|Pastry krim keju|24.000
Roti Isi Cokelat|Isian cokelat melimpah|10.000
Roti Isi Keju|Isian keju lembut|10.000
Roti Isi Kacang Merah|Manis legit kacang merah|10.000
Roti Isi Pandan|Krim pandan harum|10.000
Roti Isi Pisang Cokelat|Pisang dan cokelat|12.000
Roti Isi Sosis|Sosis dalam roti empuk|12.000
Roti Abon|Abon sapi dan mayones|12.000
Roti Meses|Taburan meses cokelat|10.000
Roti Keju Manis|Keju dan sedikit gula|12.000
Roti Kopi|Roti dengan olesan mocha|13.000
Bagel Plain|Padat dan kenyal|18.000
Bagel Cream Cheese|Bagel dengan krim keju|28.000
Focaccia Rosemary|Roti Italia, minyak zaitun dan rosemary|30.000
Baguette Garlic Butter|Renyah dengan mentega bawang putih|25.000
Roti Bawang Keju|Garlic bread gurih|18.000
Brioche|Mentega kaya, sangat lembut|22.000
Milk Bun|Roti susu yang manis lembut|12.000
Pretzel Garam|Kulit mengilap, taburan garam|22.000
Roti Pisang Cokelat|Roti dengan potongan pisang|14.000
Roti Gandum Utuh|Pilihan lebih sehat|18.000
Roti Kismis Gandum|Gandum dengan kismis|16.000
Roti Pandan Kelapa|Wangi pandan, parutan kelapa|12.000
Roti Kayu Manis Gula|Roti manis berbumbu|12.000
Roti Bakar Keju Susu|Keju dan susu kental manis|18.000
Roti Bakar Kacang|Selai kacang dan mentega|16.000
Roti Bakar Stroberi|Selai stroberi manis|16.000
Roti Bakar Tiramisu|Krim tiramisu dan cokelat|22.000
Roti Bakar Matcha|Krim matcha dan kacang merah|22.000
Roti Bantal|Roti tebal, empuk, isi cokelat|15.000
Roti Gambang|Rempah kayu manis khas|12.000
Roti Unyil (3 pcs)|Roti mini aneka isi|15.000
Roti Pisang Keju|Pisang dan keju parut|14.000
Roti Isi Ayam Pedas|Ayam suwir pedas|14.000
Roti Isi Telur Mayo|Telur dan mayones|13.000
Roti Isi Tuna|Tuna mayones|15.000
Roti Isi Daging Asap|Smoked beef dan keju|16.000
Roti Sandwich Panggang|Roti tawar isi keju dan ham|22.000
Croissant Keju|Croissant isi keju leleh|26.000
Croissant Sosis|Croissant dengan sosis|25.000
Croissant Matcha|Krim matcha di dalam|28.000
Cinnamon Roll Cokelat|Cinnamon roll saus cokelat|24.000
Sourdough Plain|Roti asam alami|30.000
Scone Keju|Scone gurih dengan keju|20.000
`},
hotdog:{judul:"Hotdog",warna:"#C9372C",foto:"img/hotdog.jpg",pos:"50% 50%",ket:"Sosis juicy dalam roti empuk, dengan banyak varian saus.",data:`
Classic Hotdog|Sosis, saus tomat, dan mustard|15.000
Cheese Hotdog|Dengan saus keju meleleh|18.000
Jumbo Hotdog|Sosis ekstra besar|25.000
Double Sausage Dog|Dua sosis dalam satu roti|28.000
Beef Hotdog|Sosis sapi gurih|22.000
Chicken Sausage Dog|Sosis ayam yang ringan|18.000
Smoked Beef Dog|Daging asap dan mayones|25.000
Mozzarella Dog|Keju mozzarella melar|27.000
Chili Dog|Saus cabai bertekstur daging|24.000
BBQ Dog|Saus barbeque manis asap|22.000
Teriyaki Dog|Saus teriyaki dan wijen|22.000
Black Pepper Dog|Saus lada hitam|23.000
Mushroom Cream Dog|Krim jamur gurih|24.000
Spicy Sambal Dog|Sambal pedas khas rumah|20.000
Sambal Matah Dog|Segar dengan sambal matah|22.000
Rendang Dog|Isian rendang berbumbu|28.000
Egg Mayo Dog|Telur dan mayones lembut|20.000
Tuna Mayo Dog|Tuna mayones gurih|22.000
Chicken Katsu Dog|Ayam katsu renyah|26.000
Hawaiian Dog|Nanas dan keju|24.000
Jalapeño Dog|Pedas segar jalapeño|23.000
Onion Crispy Dog|Bawang goreng renyah|22.000
Truffle Mayo Dog|Saus mayones truffle|30.000
Pizza Dog|Saus pizza dan keju|25.000
Taco Dog|Salsa dan jagung|26.000
Kimchi Dog|Kimchi pedas asam|26.000
Cheddar Melt Dog|Keju cheddar panggang|25.000
*Puppy Dog Bun|Roti hotdog berbentuk anjing, favorit anak|22.000
Teddy Dog Bun|Roti hotdog berbentuk beruang|22.000
Mini Hotdog (3 pcs)|Porsi kecil untuk camilan|18.000
Corn Dog|Sosis berbalut tepung jagung|15.000
Cheese Corn Dog|Corn dog isi keju|20.000
Hotdog Cheese Fries|Hotdog dengan kentang keju|30.000
Hotdog Combo Es Teh|Paket hotdog dan es teh|25.000
Hotdog Kids Meal|Porsi anak dan susu|22.000
Hotdog Vegetarian|Sosis nabati dan sayur|22.000
Hotdog Keju Leleh|Keju cheddar dan mozzarella|28.000
Hotdog Sapi Panggang|Sosis sapi dipanggang arang|26.000
Hotdog Cabai Rawit|Sambal cabai rawit|22.000
Hotdog Saus Keju Pedas|Saus keju dan cabai|24.000
Hotdog Bulgogi|Daging bulgogi manis|30.000
Hotdog Honey Mustard|Mustard madu manis|22.000
Hotdog Bawang Karamel|Bawang karamel manis|23.000
Hotdog Bacon|Daging asap renyah|28.000
Hotdog Nanas Teriyaki|Nanas dan teriyaki|25.000
Hotdog Salad|Selada, tomat, mayones|22.000
Hotdog Chicken Cheese|Sosis ayam, saus keju|23.000
Hotdog Mini Combo|Tiga hotdog mini|28.000
Hotdog Jumbo Cheese|Jumbo dengan keju|30.000
Hotdog Anak Kucing|Roti bentuk kucing, isi sosis|22.000
`},
cake:{judul:"Cake",warna:"#7A3E48",foto:"img/cake.jpg",pos:"50% 55%",ket:"Cake, muffin, dan kue manis untuk menemani ngopi.",data:`
*Chocolate Chip Muffin|Muffin cokelat dengan choco chip|15.000
Double Choc Muffin|Cokelat di dalam dan luar|17.000
Blueberry Muffin|Lembut dengan blueberry|17.000
Banana Muffin|Pisang manis alami|14.000
Cheese Muffin|Muffin gurih dengan keju|15.000
Red Velvet Cake|Krim keju lembut|32.000
Tiramisu Cake|Kopi dan mascarpone|35.000
Cheesecake Original|Klasik, creamy|32.000
Blueberry Cheesecake|Saus blueberry di atasnya|35.000
Oreo Cheesecake|Remahan Oreo|35.000
Basque Burnt Cheesecake|Gosong di atas, lumer di dalam|38.000
Chocolate Lava Cake|Cokelat cair di tengahnya|35.000
Brownies Fudge|Padat, cokelat pekat|20.000
Brownies Almond|Taburan almond sangrai|24.000
Carrot Cake|Wortel dan krim keju|30.000
Banana Cake|Pisang matang, lembut|22.000
Lemon Cake|Segar asam manis|25.000
Pandan Cake|Wangi pandan khas|20.000
Mocha Cake|Perpaduan kopi dan cokelat|30.000
Matcha Cake|Matcha dengan krim ringan|30.000
Taro Cake|Ungu lembut rasa talas|28.000
Mille Crepe Cokelat|Lapisan crepe tipis|35.000
Mille Crepe Matcha|Crepe matcha berlapis|38.000
Strawberry Shortcake|Stroberi dan krim segar|35.000
Black Forest|Cokelat, ceri, dan krim|33.000
Chiffon Vanilla|Sangat ringan dan empuk|18.000
Chiffon Pandan|Chiffon wangi pandan|18.000
Cupcake Vanilla|Frosting vanila|15.000
Cupcake Cokelat|Cokelat dengan buttercream|16.000
Cupcake Red Velvet|Red velvet mungil|18.000
Cupcake Oreo|Frosting Oreo|18.000
Pound Cake Butter|Padat, mentega harum|20.000
Marble Cake|Perpaduan vanila dan cokelat|20.000
Bolu Kukus Mekar|Lembut dan manis|10.000
Cake Cokelat Keju|Cokelat dengan keju parut|25.000
Cookies Cake Slice|Cake rasa cookies, potongan besar|22.000
Cheesecake Stroberi|Saus stroberi segar|35.000
Cheesecake Matcha|Krim keju rasa matcha|36.000
Cheesecake Cokelat|Cokelat pekat dan krim keju|36.000
Cheesecake Lemon|Segar asam manis|34.000
Brownies Keju|Brownies cokelat parutan keju|24.000
Brownies Kacang|Taburan kacang tanah|22.000
Brownies Oreo|Remahan Oreo|25.000
Red Velvet Cupcake Mini|Tiga cupcake mini|28.000
Rainbow Cake|Lapisan warna-warni|35.000
Opera Cake|Kopi, cokelat, almond|38.000
Chocolate Mud Cake|Padat, cokelat pekat|32.000
Coffee Cake|Cake kopi dengan walnut|30.000
Sponge Cake Vanila|Lembut dan ringan|18.000
Butter Cake|Mentega harum|18.000
Tart Buah|Tart dengan buah segar|35.000
Tart Cokelat|Tart cokelat gelap|32.000
Roll Cake Cokelat|Gulung krim cokelat|25.000
Roll Cake Pandan|Gulung krim pandan|24.000
Tiramisu Slice|Potongan tiramisu klasik|35.000
Muffin Matcha|Muffin matcha putih cokelat|18.000
`},
snack:{judul:"Snack",warna:"#C98A1B",foto:"img/snack.jpg",pos:"50% 55%",ket:"Camilan gurih untuk teman ngobrol dan ngopi.",data:`
French Fries|Kentang goreng renyah|18.000
Cheese Fries|Kentang dengan saus keju|23.000
Sweet Potato Fries|Ubi goreng renyah|20.000
Truffle Fries|Kentang goreng aroma truffle|28.000
Onion Rings|Bawang berbalut tepung|20.000
Chicken Nugget|Nugget ayam renyah|22.000
Chicken Popcorn|Ayam potong kecil krispi|22.000
Chicken Wings|Sayap ayam bumbu|28.000
Spicy Wings|Sayap ayam pedas|30.000
Sosis Bakar|Dibakar dengan saus|15.000
Sosis Goreng Keju|Sosis isi keju lumer|18.000
Pisang Goreng Original|Manis, renyah di luar|15.000
Pisang Goreng Cokelat Keju|Camilan manis gurih|20.000
Roti Maryam Cokelat|Dengan susu dan cokelat|18.000
Tahu Crispy|Tahu goreng tepung|15.000
Tempe Mendoan|Tipis, setengah matang|15.000
Cireng Isi Ayam|Cireng isi ayam pedas|17.000
Cireng Bumbu Rujak|Cireng dengan bumbu rujak|15.000
Singkong Goreng|Singkong empuk, bumbu gurih|15.000
Bakwan Jagung|Jagung manis berbalut adonan|15.000
Risoles Mayo|Isi sayur dan mayo|17.000
Risoles Ragout|Isi ragout ayam|17.000
Lumpia Goreng|Isi sayur dan ayam|16.000
Pastel Goreng|Isi bihun dan sayur|15.000
Dimsum Ayam|Kukus, isi ayam|22.000
Siomay Goreng|Ikan dan tepung, digoreng|20.000
Tahu Bakso|Tahu goreng isi bakso|18.000
Mozzarella Sticks|Keju melar berbalut tepung|28.000
Cheese Roll|Kulit renyah, keju lumer|18.000
Spring Roll|Gulung sayur renyah|18.000
Nachos Cheese|Tortilla chips dengan keju|25.000
Popcorn Caramel|Popcorn manis karamel|15.000
Popcorn Butter|Popcorn gurih mentega|13.000
Keripik Pisang|Renyah, manis gurih|12.000
Otak-otak Bakar|Ikan dibakar daun pisang|18.000
Kentang Bumbu Cabai|Kentang goreng bumbu pedas|20.000
Kroket Kentang|Isi daging dan kentang|15.000
Kroket Keju|Kroket dengan keju lumer|17.000
Samosa Sapi|Isi daging dan bumbu|18.000
Chicken Karaage|Ayam goreng gaya Jepang|26.000
Fish and Chips|Ikan goreng tepung, kentang|35.000
Calamari Ring|Cumi goreng tepung|30.000
Udang Goreng Tepung|Udang krispi|32.000
Chicken Skin Crispy|Kulit ayam krispi|22.000
Onion Cheese Ball|Bola bawang berisi keju|22.000
Jalapeño Poppers|Cabai isi keju|25.000
Wedges Potato|Kentang wedges berbumbu|22.000
Tahu Walik|Tahu isi sayur|16.000
Tahu Isi Sayur|Tahu goreng isi sayur|15.000
Bola Ubi Keju|Ubi goreng isi keju|16.000
Molen Pisang Keju|Molen pisang dan keju|18.000
Combro|Oncom pedas dalam singkong|14.000
Misro|Gula merah dalam singkong|14.000
Lontong Isi|Isi sayur dan abon|15.000
Batagor Mini|Ikan dan tahu, saus kacang|20.000
Siomay Kukus|Ikan, saus kacang|22.000
`},
dessert:{judul:"Dessert",warna:"#B5527A",foto:"img/dessert.jpg",pos:"50% 60%",ket:"Penutup manis: waffle, es krim, pudding, dan jajanan manis.",data:`
Waffle Madu|Waffle hangat dengan madu|28.000
Waffle Es Krim|Waffle dengan es krim vanila|35.000
Waffle Cokelat|Saus cokelat dan meses|30.000
Pancake Maple|Tumpukan pancake, sirup maple|30.000
Pancake Buah|Pancake dengan buah segar|35.000
Pancake Cokelat|Pancake dan saus cokelat|30.000
Crepe Cokelat|Crepe tipis isi cokelat|25.000
Crepe Stroberi|Crepe dengan stroberi dan krim|28.000
Churros Cokelat|Churros dengan saus cokelat|25.000
Churros Karamel|Churros dengan saus karamel|25.000
Pudding Karamel|Lembut, saus karamel|18.000
Pudding Cokelat|Cokelat lembut|18.000
Panna Cotta|Krim Italia dengan saus buah|30.000
Crème Brûlée|Kulit karamel renyah|35.000
Tiramisu Cup|Tiramisu dalam gelas|28.000
Es Krim Vanila|Dua scoop vanila|20.000
Es Krim Cokelat|Dua scoop cokelat|20.000
Es Krim Stroberi|Dua scoop stroberi|20.000
Sundae Cokelat|Es krim, saus cokelat, kacang|28.000
Banana Split|Pisang dan tiga scoop es krim|35.000
Brownies Sundae|Brownies hangat dan es krim|35.000
Es Cendol|Cendol, santan, gula aren|18.000
Es Teler|Alpukat, kelapa, nangka|22.000
Es Campur|Aneka buah dan sirup|22.000
Kolak Pisang|Pisang, santan, gula merah|18.000
Bubur Sumsum|Lembut, kuah gula merah|15.000
Dadar Gulung|Isi kelapa dan gula merah|12.000
Cookies Choco Chip|Renyah dan lumer|15.000
Oatmeal Cookies|Oat dan kismis|15.000
Scone & Selai|Scone hangat|22.000
Macaron (3 pcs)|Kue Prancis aneka rasa|35.000
Eclair Cokelat|Choux isi krim cokelat|22.000
Choux Cream|Isi vla vanila|15.000
Donat Gula|Empuk, taburan gula|10.000
Mochi Es Krim|Mochi isi es krim|22.000
Salad Buah Yoghurt|Buah segar dan yoghurt|25.000
Es Krim Matcha|Dua scoop matcha|22.000
Es Krim Kopi|Dua scoop kopi|22.000
Es Krim Durian|Dua scoop durian|28.000
Gelato Pistachio|Gelato pistachio|30.000
Gelato Stracciatella|Gelato dengan serpihan cokelat|30.000
Es Krim Float|Float es krim dan soda|26.000
Es Doger|Santan, roti, kacang|20.000
Es Pisang Ijo|Pisang ijo dan sirup|22.000
Es Kacang Merah|Kacang merah dan susu|18.000
Es Podeng|Puding dan susu|18.000
Cendol Durian|Cendol dengan durian|28.000
Kue Cubit|Kue cubit hangat|15.000
Kue Lumpur|Kue lumpur lembut|15.000
Pukis Cokelat|Pukis hangat saus cokelat|16.000
Martabak Mini Cokelat Keju|Martabak manis mini|25.000
Martabak Mini Kacang|Martabak mini kacang dan gula|23.000
Roti Kukus Cokelat|Roti kukus lembut|16.000
Bubur Kacang Hijau|Hangat, santan, ketan|16.000
Wedang Ronde|Ronde dan jahe hangat|18.000
Cheese Tart Mini|Tart keju mini|25.000
`},
lain:{judul:"Lainnya",warna:"#4F7F27",foto:"img/lainnya.jpg",pos:"50% 45%",ket:"Minuman non-kopi dan makanan berat untuk bersantai.",data:`
Matcha Latte|Matcha dan susu|30.000
Taro Latte|Talas manis creamy|28.000
Red Velvet Latte|Krim keju dan susu|28.000
Chocolate Hot|Cokelat panas pekat|25.000
Es Cokelat|Cokelat dingin segar|25.000
Thai Tea|Teh Thailand, susu|20.000
Teh Tarik|Teh susu berbusa|18.000
Es Teh Lemon|Segar dan asam manis|15.000
Lychee Tea|Teh dengan leci|22.000
Peach Tea|Teh buah persik|22.000
Es Jeruk Peras|Jeruk peras segar|18.000
Lemonade|Lemon, madu, dan soda|22.000
Smoothie Mangga|Mangga dan yoghurt|28.000
Smoothie Stroberi|Stroberi dingin|28.000
Susu Segar|Dingin atau hangat|15.000
Air Mineral|Botol dingin|8.000
Sandwich Telur|Telur dan sayur|25.000
Sandwich Tuna|Tuna mayones|28.000
Chicken Sandwich|Ayam panggang, selada|32.000
Spaghetti Aglio Olio|Bawang putih, cabai|35.000
Spaghetti Carbonara|Saus krim dan daging|38.000
Nasi Goreng Kampung|Pedas gurih sederhana|28.000
Mie Goreng Telur|Mie goreng dan telur|25.000
Chicken Katsu Rice|Nasi, ayam katsu, saus|35.000
Mac and Cheese|Makaroni keju panggang|35.000
Beef Burger|Roti burger, daging sapi, keju|45.000
Club Sandwich|Tiga lapis isi lengkap|45.000
Teh Panas|Teh seduh hangat|10.000
Jasmine Tea|Teh melati harum|18.000
Earl Grey Tea|Teh bergamot klasik|20.000
Chamomile Tea|Menenangkan, tanpa kafein|20.000
Soda Gembira|Soda, susu, sirup|22.000
Milkshake Vanilla|Es krim vanila dan susu|28.000
Milkshake Cokelat|Cokelat pekat dan susu|28.000
Spaghetti Bolognese|Saus daging tomat|38.000
Fettuccine Alfredo|Saus krim keju|40.000
Chicken Teriyaki Rice|Nasi, ayam saus teriyaki|35.000
Beef Rice Bowl|Nasi dan daging sapi iris|42.000
Chicken Katsu Curry|Nasi, katsu, kari Jepang|40.000
Nasi Omelette|Nasi dan telur dadar|25.000
Hot Matcha|Matcha hangat|22.000
Iced Matcha|Matcha dingin|24.000
Hot Chocolate Marshmallow|Cokelat panas marshmallow|28.000
Chai Latte|Teh rempah susu|26.000
Es Teh Manis|Teh dingin manis|8.000
Es Teh Tawar|Teh dingin tanpa gula|6.000
Lemon Tea Panas|Teh lemon hangat|14.000
Peppermint Tea|Teh peppermint|18.000
Jus Alpukat|Alpukat dan cokelat|24.000
Jus Mangga|Mangga segar|22.000
Jus Jambu|Jambu merah segar|20.000
Jus Semangka|Semangka segar|18.000
Jus Jeruk|Jeruk segar|20.000
Yoghurt Smoothie Berry|Yoghurt dan buah beri|28.000
Yoghurt Smoothie Mangga|Yoghurt dan mangga|28.000
Air Kelapa Muda|Kelapa muda dingin|22.000
Es Susu Gula Aren|Susu dan gula aren|22.000
Susu Jahe|Susu hangat dan jahe|16.000
Nasi Ayam Geprek|Ayam krispi sambal geprek|30.000
Nasi Ayam Bakar|Ayam bakar bumbu kecap|32.000
Nasi Telur Balado|Telur balado dan nasi|24.000
Nasi Cumi Hitam|Cumi saus hitam|38.000
Soto Ayam|Soto ayam hangat|28.000
Bakso Ayam|Bakso ayam kuah|25.000
`}
};
const URUT = ["kopi","roti","hotdog","cake","snack","dessert","lain"];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rp = n => "Rp" + n.toLocaleString("id-ID");
const parse = k => MENU[k].data.trim().split("\n").map(l => {
  const [n,d,h] = l.split("|"); const a = n.startsWith("*");
  return {kat:k,nama:a?n.slice(1):n,desk:d||"",h:parseInt((h||"0").replace(/\./g,""),10),andalan:a};
});
const SEMUA = Object.fromEntries(URUT.map(k => [k, parse(k)]));
const CARI = {}; URUT.forEach(k => SEMUA[k].forEach(m => CARI[m.nama] = m));
