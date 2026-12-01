const kingdoms = [
 {name:"Rose Kingdom",bn:"গোলাপের রাজ্য",capital:"Roseloria",power:"Heart Magic",desc:"রাজপরিবার, প্রাচীন গোলাপ এবং হৃদয়ের জাদুর আবাস।",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85"},
 {name:"Sunflower Kingdom",bn:"সূর্যমুখীর রাজ্য",capital:"Solaria",power:"Solar Light",desc:"সাহসী যোদ্ধা, সোনালি মাঠ এবং সূর্যের শক্তির রাজ্য।",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85"},
 {name:"Lavender Kingdom",bn:"ল্যাভেন্ডারের রাজ্য",capital:"Dreamora",power:"Dream & Memory",desc:"স্বপ্ন, স্মৃতি ও সময়ের রহস্যে ঘেরা এক জগৎ।",image:"https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=900&q=85"},
 {name:"Lily Kingdom",bn:"লিলির রাজ্য",capital:"Luminara",power:"Truth & Wisdom",desc:"প্রাচীন গ্রন্থাগার, স্ফটিক হ্রদ এবং জ্ঞানের রাজ্য।",image:"https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85"},
 {name:"Tulip Kingdom",bn:"টিউলিপের রাজ্য",capital:"Tulipora",power:"Creation",desc:"রঙ, সংগীত, শিল্প এবং সৃষ্টিশীলতার রাজ্য।",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85"},
 {name:"Orchid Kingdom",bn:"অর্কিডের রাজ্য",capital:"Orchelia",power:"Ancient Magic",desc:"নীল জলপ্রপাত ও হারানো জাদুর জ্ঞান এখানে লুকানো।",image:"https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=85"},
 {name:"Shadow Flower Kingdom",bn:"ছায়া ফুলের রাজ্য",capital:"Noctaria",power:"Shadow & Balance",desc:"কালো গোলাপ, নির্বাসিত ইতিহাস এবং অন্ধকারের রহস্য।",image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85"}
];
const characters = [
 {name:"Prince Arian",role:"THE ROSE PRINCE",bn:"গোলাপের রাজপুত্র",desc:"সাহসী উত্তরাধিকারী। তার হাতে রয়েছে Rose Heart Magic-এর রহস্য।",image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80"},
 {name:"Princess Elora",role:"THE FLOWER HEIR",bn:"ফুলের জাদুর উত্তরাধিকারী",desc:"ফুলের স্মৃতি শুনতে পারে। তার জন্মের সঙ্গে অষ্টম ফুলের যোগ রয়েছে।",image:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80"},
 {name:"Kael",role:"THE SUN KNIGHT",bn:"সূর্যের যোদ্ধা",desc:"বিশ্বস্ত যোদ্ধা। বাবার নামের ওপর থেকে অপবাদ দূর করতে চায়।",image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80"},
 {name:"Luvina",role:"THE DREAM SORCERESS",bn:"স্বপ্নের জাদুকরী",desc:"স্বপ্ন ও অতীতের স্মৃতি দেখতে পারে, কিন্তু নিজের ভবিষ্যৎ নয়।",image:"https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=500&q=80"},
 {name:"Miro",role:"THE LITTLE GUARDIAN",bn:"ছোট্ট ফুলপরী",desc:"তার কাছে আছে হারানো রাজ্যের মানচিত্র এবং অষ্টম ফুলের সূত্র।",image:"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80"},
 {name:"Lord Veyron",role:"THE SHADOW LORD",bn:"অন্ধকারের অধিপতি",desc:"এক রহস্যময় শাসক, যার অতীত Rose Kingdom-এর সঙ্গে জড়িত।",image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80"}
];
const chapters = [
 {title:"The Beginning of a Lost Kingdom",bn:"হারানো রাজ্যের শুরু",desc:"Floravia-র পরিচয়, প্রাচীন ভবিষ্যদ্বাণী এবং রাজপুত্রের যাত্রার সূচনা।",episodes:[
 ["The Kingdom of Flowers","ফুলের রাজ্যের পরিচয়","Floravia-র সাত রাজ্যে উৎসবের প্রস্তুতি চলছে। Rose Kingdom-এর প্রাচীন গোলাপ গাছ থেকে হঠাৎ একটি কালো পাপড়ি ঝরে পড়ে। রাজা Aurelius বুঝতে পারেন, বহু যুগের পুরোনো বিপদ আবার ফিরে এসেছে।"],
 ["The Secret Chamber","রাজপ্রাসাদের গোপন কক্ষ","প্রাসাদের পুরোনো করিডোরে আরিয়ান দেয়ালের পেছনে একটি গোপন দরজা খুঁজে পায়। এলোর‍ার সাহায্যে দরজাটি খুলে তারা সাতটি ফুলের প্রতীক আঁকা এক রহস্যময় কক্ষে প্রবেশ করে।"],
 ["The Prophecy of Seven Petals","সাত পাপড়ির ভবিষ্যদ্বাণী","প্রাচীন বইয়ে লেখা আছে—সাতটি পাপড়ি হারিয়ে গেলে Floravia-র ভারসাম্য নষ্ট হবে। আরিয়ান জানতে পারে, প্রতিটি পাপড়ি রয়েছে আলাদা রাজ্যে।"],
 ["The First Shadow","অন্ধকারের প্রথম ছায়া","রাজ্যের ফুলগুলো রং হারাতে শুরু করে। রাতের আকাশে দেখা যায় কালো চাঁদ, আর প্রাসাদের এক প্রহরী নিখোঁজ হয়। তার কক্ষে পড়ে থাকে কালো গোলাপের পাপড়ি।"],
 ["The Prince's Promise","রাজপুত্রের প্রতিজ্ঞা","আরিয়ান অভিযানে যাওয়ার সিদ্ধান্ত নেয়। রানি Seraphina তাকে একটি পুরোনো চিঠি দেন, যেখানে লেখা—সপ্তম পাপড়ি জেগে উঠলে নিজের সত্যিকারের পরিচয় মনে রেখো।"]]},
 {title:"The Forest of Roses",bn:"গোলাপের বন",desc:"নিষিদ্ধ বন, কাঁটার প্রহরী এবং প্রথম জাদুকরী পাপড়ির সন্ধান।",episodes:[
 ["The Forbidden Rose Forest","নিষিদ্ধ গোলাপ বন","বন্ধুরা এমন এক বনে প্রবেশ করে, যেখানে গাছেরা কথা বলে এবং পথ নিজে থেকেই বদলে যায়। একটি অচেনা গোলাপ আরিয়ানের নাম ধরে ডাকে।"],
 ["The Thorn Guardian","কাঁটার প্রহরী","বনের প্রহরী তাদের পথ আটকে দেয়। সামনে যেতে হলে প্রত্যেককে নিজের অতীতের কঠিন সত্যের মুখোমুখি হতে হবে।"],
 ["The Lost Rose Key","হারানো গোলাপের চাবি","এলোর‍া একটি প্রাচীন গাছের ভেতর রাজপরিবারের প্রতীক খোদাই করা চাবি খুঁজে পায়।"],
 ["The Tears of Roses","গোলাপের কান্না","বনের ফুলগুলো জানায়, একসময় Rose Kingdom-এ ভয়ংকর বিশ্বাসঘাতকতা ঘটেছিল, যার সঙ্গে Veyron-এর নাম জড়িয়ে আছে।"],
 ["The First Petal","প্রথম পাপড়ির সন্ধান","বনের কেন্দ্রে বিশাল গোলাপের ভেতর প্রথম পাপড়ি পাওয়া যায়। সেটি স্পর্শ করতেই আরিয়ান একটি অজানা কণ্ঠ শুনতে পায়।"]]},
 {title:"The Empire of Sunflowers",bn:"সূর্যমুখীর সাম্রাজ্য",desc:"সোনালি রাজ্য, নতুন বন্ধু কায়েল এবং আলোর পরীক্ষা।",episodes:[
 ["Beyond the Golden Gate","সোনালি দরজার ওপারে","দলটি Sunflower Kingdom-এ পৌঁছে দেখে রাজ্যের মানুষ রাজকীয় সেনাবাহিনীর ওপর ক্ষুব্ধ।"],
 ["The Arrival of Kael","যোদ্ধা কায়েলের আগমন","এক প্রতিযোগিতায় আরিয়ান ও কায়েলের দেখা হয়। প্রতিদ্বন্দ্বিতা থেকে তাদের মধ্যে বন্ধুত্বের শুরু।"],
 ["The Trial of Light","আলোর পরীক্ষা","সূর্য মন্দিরে প্রবেশের জন্য সাহস, সততা ও আত্মত্যাগের তিনটি পরীক্ষা দিতে হয়।"],
 ["The Morning Without Sun","সূর্যহীন সকাল","রাজ্যের আকাশ থেকে সূর্যের আলো হারিয়ে যায়। কায়েল তার বাবার পুরোনো নথিতে একটি গোপন সংকেত খুঁজে পায়।"],
 ["The Second Petal","দ্বিতীয় পাপড়ির শক্তি","দ্বিতীয় পাপড়ি উদ্ধার হয়। কায়েল অভিযাত্রী দলে যোগ দেয় এবং আরিয়ান তার মায়ের অতীতের নতুন সূত্র পায়।"]]},
 {title:"The Lavender Dreamland",bn:"স্বপ্নের ল্যাভেন্ডার রাজ্য",desc:"স্বপ্নের দরজা, লুভিনার আবির্ভাব এবং ভুলে যাওয়া স্মৃতি।",episodes:[
 ["The Door of Dreams","স্বপ্নের দরজা","কুয়াশায় ঢাকা পাহাড়ে এমন একটি দরজা পাওয়া যায়, যা কেবল স্বপ্নের মধ্যে দেখা যায়।"],
 ["The Sorceress Luvina","জাদুকরী লুভিনা","লুভিনা জানায়, সে বহুদিন ধরে পাপড়িগুলোর সন্ধান করছে। তার স্মৃতিতে আরিয়ানকে অদ্ভুত এক জায়গায় দেখা যায়।"],
 ["The Forgotten Memory","ভুলে যাওয়া স্মৃতি","এলোর‍া নিজের শৈশবের এমন একটি ঘটনা দেখতে পায়, যা তার মনে ছিল না।"],
 ["The Dream Maze","স্বপ্নের গোলকধাঁধা","বন্ধুরা আলাদা স্বপ্নে আটকে যায়। প্রত্যেককে নিজের ভয় অতিক্রম করে অন্যদের খুঁজে নিতে হয়।"],
 ["The Third Petal","তৃতীয় পাপড়ির রহস্য","তৃতীয় পাপড়ি পাওয়ার পর লুভিনা এমন এক ভবিষ্যৎ দেখে, যেখানে সাতটি রাজ্যই ধ্বংস হয়ে গেছে।"]]},
 {title:"The Secret History of White Lilies",bn:"সাদা লিলির গোপন ইতিহাস",desc:"স্ফটিক হ্রদ, নীরব রানি এবং হাজার বছরের চিঠি।",episodes:[
 ["The Kingdom of Crystal Lake","স্ফটিক হ্রদের রাজ্য","দলটি Lily Kingdom-এ পৌঁছে হ্রদের নিচে লুকানো প্রাচীন গ্রন্থাগারের সন্ধান পায়।"],
 ["The Silent Queen","নীরব রানি","রানি Isadora পাপড়ি নিয়ে কথা বলতে চান না। পরে জানা যায়, এক পুরোনো প্রতিশ্রুতির কারণে তিনি নীরব।"],
 ["The Letter of a Thousand Years","হাজার বছরের চিঠি","একটি চিঠিতে জানা যায়, Veyron একসময় সাত রাজ্যের রক্ষক ছিলেন, কিন্তু তাকে নির্বাসিত করা হয়েছিল।"],
 ["Who Is the Traitor?","বিশ্বাসঘাতক কে?","দলের গুরুত্বপূর্ণ মানচিত্র হারিয়ে যায়। সবাই একে অন্যকে সন্দেহ করতে শুরু করে।"],
 ["The Fourth Petal","চতুর্থ পাপড়ির জাগরণ","প্রাচীন মন্দিরে চতুর্থ পাপড়ি পাওয়া যায়। এলোর‍া সেখানে নিজের পরিবারের গোপন প্রতীক দেখতে পায়।"]]},
 {title:"The Lost City of Tulips",bn:"টিউলিপের হারানো শহর",desc:"হারানো মানচিত্র, রঙের উৎসব এবং মিরোর অতীত।",episodes:[
 ["Map of the Lost City","হারানো শহরের মানচিত্র","মিরোর মানচিত্রে এমন একটি শহরের অবস্থান দেখা যায়, যা বর্তমান মানচিত্রে নেই।"],
 ["The Festival of Colors","রঙের উৎসব","Tulip Kingdom-এর উৎসবে রাজকন্যা Mirella তাদের একটি গোপন সংকেত দেয়।"],
 ["Miro's Hidden Past","মিরোর অতীত","মিরো জানতে পারে, সে অষ্টম ফুলের বাগানের প্রাচীন রক্ষকদের বংশধর।"],
 ["The Broken Friendship","ভাঙা বন্ধুত্ব","কায়েল একটি পুরোনো দলিলে তার বাবার নাম Veyron-এর সঙ্গে যুক্ত দেখতে পায়। সে আরিয়ানের ওপর বিশ্বাস হারায়।"],
 ["The Fifth Petal","পঞ্চম পাপড়ির সন্ধান","বন্ধুরা ভুল বোঝাবুঝি কাটিয়ে পঞ্চম পাপড়ি উদ্ধার করে। মানচিত্রে নতুন এক রাজ্যের নাম দেখা যায়।"]]},
 {title:"The Ancient Mystery of Orchids",bn:"অর্কিডের প্রাচীন রহস্য",desc:"নীল জলপ্রপাত, প্রাচীন জাদুর বই এবং অষ্টম ফুলের কিংবদন্তি।",episodes:[
 ["The Blue Waterfall","নীল জলপ্রপাত","এক জলপ্রপাতের পেছনে অর্কিড রাজ্যের গোপন প্রবেশপথ পাওয়া যায়।"],
 ["The Book of Ancient Magic","প্রাচীন জাদুর বই","Crystal Temple-এর বইয়ে সাত পাপড়ির প্রকৃত ক্ষমতার বিবরণ পাওয়া যায়।"],
 ["The Legend of the Eighth Flower","অষ্টম ফুলের কিংবদন্তি","জানা যায়, সাত রাজ্যের প্রথম মিলনের সময় অষ্টম ফুলের জন্ম হয়েছিল, কিন্তু ইতিহাস থেকে তার নাম মুছে দেওয়া হয়।"],
 ["Veyron's True Purpose","ভেইরনের আসল উদ্দেশ্য","দলটি বুঝতে পারে, Veyron শুধু রাজ্য দখল করতে নয়, অষ্টম ফুলের সন্ধানেও পাপড়িগুলো খুঁজছে।"],
 ["The Sixth Petal","ষষ্ঠ পাপড়ির শক্তি","ষষ্ঠ পাপড়ি উদ্ধার হয়। গোপন কক্ষে আরিয়ানের মায়ের একটি প্রতিকৃতি পাওয়া যায়।"]]},
 {title:"The Kingdom of Shadow Flowers",bn:"অন্ধকার ফুলের রাজ্য",desc:"Noctaria-র সীমান্ত, কালো গোলাপের প্রাসাদ এবং হারানো রাজপুত্র।",episodes:[
 ["The Border of Darkness","অন্ধকারের সীমান্ত","দলটি এমন রাজ্যে প্রবেশ করে যেখানে সূর্যের আলো পৌঁছায় না এবং কালো গোলাপের বন চারদিকে ছড়িয়ে আছে।"],
 ["The Black Rose Palace","কালো গোলাপের প্রাসাদ","Veyron-এর প্রাসাদে পুরোনো রাজপরিবারের প্রতীক দেখে আরিয়ান বিস্মিত হয়।"],
 ["The Lost Prince","হারানো রাজপুত্র","Veyron জানায়, সে একসময় Rose Kingdom-এর রাজপরিবারের অংশ ছিল।"],
 ["The Night Before the Final Battle","শেষ যুদ্ধের আগের রাত","বন্ধুরা নিজেদের ভবিষ্যৎ নিয়ে কথা বলে। এলোর‍া নিজের গোপন ক্ষমতার কথা জানাতে চায়।"],
 ["The Seventh Petal","সপ্তম পাপড়ির সন্ধান","সপ্তম পাপড়ি পাওয়া যায়। এলোর‍া বুঝতে পারে, পাপড়িটির সঙ্গে তার নিজের জীবনের গভীর সম্পর্ক রয়েছে।"]]},
 {title:"The War of Seven Petals",bn:"সাত পাপড়ির যুদ্ধ",desc:"সাত রাজ্যের সমাবেশ, Veyron-এর ঘোষণা এবং চূড়ান্ত সংঘর্ষ।",episodes:[
 ["The Final Gathering","শেষ সমাবেশ","সাত রাজ্যের শাসক ও প্রতিনিধিরা একত্রিত হয়ে Veyron-এর বিরুদ্ধে পরিকল্পনা করে।"],
 ["Veyron's Declaration","ভেইরনের ঘোষণা","Veyron জানায়, সাত রাজ্যের প্রতিষ্ঠাতারা হাজার বছর আগে একটি ভয়ংকর ভুল করেছিলেন।"],
 ["The Final Trial of Friendship","বন্ধুদের শেষ পরীক্ষা","আরিয়ানকে রাজ্যের নিরাপত্তা ও বন্ধুদের ভবিষ্যতের মধ্যে কঠিন সিদ্ধান্ত নিতে হয়।"],
 ["The Union of Seven Petals","সাত পাপড়ির মিলন","সাতটি পাপড়ি একত্র হলে প্রত্যাশিত আলোর বদলে একটি অজানা প্রতীক তৈরি হয়।"],
 ["The Fall of Darkness","অন্ধকারের পতন","Floravia-র সবচেয়ে বড় সংঘর্ষ ঘটে এবং Veyron-এর পরিচয়ের নতুন সত্য প্রকাশ পায়।"]]},
 {title:"The Birth of a New Flower",bn:"নতুন ফুলের জন্ম",desc:"শেষ সত্য, Eternal Bloom এবং নতুন এক জগতের দরজা।",episodes:[
 ["The Final Truth","শেষ সত্যের প্রকাশ","প্রাচীন বইয়ের শেষ পৃষ্ঠা খুলে যায়। সাত পাপড়ি আসলে জাদুকরী ভারসাম্যের চাবি।"],
 ["The Birth of the Eighth Flower","অষ্টম ফুলের জন্ম","এলোর‍ার সঙ্গে সাত পাপড়ির জাদুর সংযোগ তৈরি হয়। জন্ম নেয় Eternal Bloom।"],
 ["Veyron's Redemption","ভেইরনের মুক্তি","Veyron-এর অতীতের সম্পূর্ণ সত্য প্রকাশিত হয় এবং সে নিজের ভবিষ্যৎ নিয়ে নতুন সিদ্ধান্ত নেয়।"],
 ["A New Dawn for the Kingdom","ফুলের রাজ্যের নতুন সকাল","সাত রাজ্যে আবার ফুল ফুটতে শুরু করে। পুরোনো শত্রুতার অবসান হয়।"],
 ["The Beginning of a New Story","একটি নতুন গল্পের শুরু","Eternal Bloom-এর কেন্দ্রে নীল আলো জ্বলে ওঠে। আকাশের ওপারে অজানা রাজ্যের দরজা খুলে যায়।"]]}
];
const powers=[["🌹","Rose","হৃদয় ও ভালোবাসা"],["🌻","Sun","আলো ও সাহস"],["💜","Dream","স্বপ্ন ও স্মৃতি"],["🤍","Lily","সত্য ও জ্ঞান"],["🌷","Tulip","সৃষ্টি ও আনন্দ"],["🪻","Orchid","প্রাচীন জাদু"],["🥀","Shadow","ছায়া ও ভারসাম্য"]];
const translations={
 en:{
 navHome:"Home",navKingdoms:"Kingdoms",navCharacters:"Characters",navStories:"Stories",navAbout:"About",readNow:"Read the story ↗",
 heroEyebrow:"A WORLD BEYOND IMAGINATION",heroSubtitle:"Behind every flower, there is a story.",heroDescription:"Seven magical kingdoms, seven lost petals, and a prophecy that could change the fate of an entire world.",beginJourney:"Begin the Journey",exploreWorld:"Explore the World",heroNote:"THE FIRST PETAL HAS AWAKENED",
 introOverline:"A TALE WRITTEN IN PETALS",introTitle:"A world where<br><em>flowers speak</em>",introText:"Thousands of years ago, hidden from ordinary eyes, there was a magical world called Floravia. Flowers had their own language, memories and powers. Seven ancient petals held the seven kingdoms together. Now that balance is beginning to break.",introText2:"Prince Arian and his companions begin a journey to uncover a truth that could change the history of the kingdom.",discoverStory:"Discover the story",
 kingdomOverline:"SEVEN REALMS · ONE DESTINY",kingdomTitle:"The Seven <em>Kingdoms</em>",kingdomDesc:"Every realm has its own beauty, power and hidden history.",quote:"“The flower that learns to bloom in darkness carries the brightest light within.”",
 charactersOverline:"HEROES · GUARDIANS · SECRETS",charactersTitle:"Those Who Hold <em>Destiny</em>",charactersDesc:"Each carries a past, a dream, a fear and a secret that may change the course of the story.",
 storyOverline:"THE COMPLETE FIRST SAGA",storyTitle:"A 50-Episode <em>Epic</em>",storyDesc:"A long adventure told across ten chapters. Choose a chapter and begin your journey.",searchPlaceholder:"Search episodes...",chaptersLabel:"THE CHAPTERS",
 petalsOverline:"SEVEN POWERS · ONE ANCIENT SECRET",petalsTitle:"The Power of Seven <em>Petals</em>",petalsDesc:"Each petal holds one of Floravia's ancient powers. Together, they may awaken a secret that has slept for ages.",
 ctaOverline:"YOUR ADVENTURE BEGINS HERE",ctaTitle:"Let the first petal<br><em>tell its story</em>",ctaText:"The gates of Floravia are open. Turn the first page of the mystery.",ctaButton:"Start Reading",footerText:"A world of imagination, where every petal tells a story.",readerNote:"Episode summaries are included as starter content. You can add the complete story text here."
 },
 bn:{
 navHome:"হোম",navKingdoms:"রাজ্যসমূহ",navCharacters:"চরিত্র",navStories:"গল্প",navAbout:"পরিচিতি",readNow:"গল্প পড়ুন ↗",
 heroEyebrow:"কল্পনার সীমানা পেরিয়ে এক জগৎ",heroSubtitle:"প্রতিটি ফুলের পেছনে একটি গল্প, প্রতিটি গল্পের পেছনে একটি রহস্য।",heroDescription:"সাতটি জাদুকরী রাজ্য, হারিয়ে যাওয়া সাতটি পাপড়ি এবং এমন এক ভবিষ্যদ্বাণী—যা বদলে দিতে পারে পুরো পৃথিবীর ভাগ্য।",beginJourney:"যাত্রা শুরু করো",exploreWorld:"রাজ্য ঘুরে দেখো",heroNote:"প্রথম পাপড়ি জেগে উঠেছে",
 introOverline:"পাপড়িতে লেখা এক উপকথা",introTitle:"যেখানে ফুলেরা<br><em>কথা বলে</em>",introText:"অনেক হাজার বছর আগে, সাধারণ মানুষের চোখের আড়ালে ছিল Floravia নামের এক জাদুকরী পৃথিবী। সেখানে ফুলের নিজস্ব ভাষা, স্মৃতি এবং শক্তি রয়েছে। সাতটি রাজ্যকে একসূত্রে বেঁধে রেখেছে সাতটি প্রাচীন পাপড়ি। কিন্তু সেই ভারসাম্য ভেঙে পড়ছে।",introText2:"রাজপুত্র আরিয়ান ও তার সঙ্গীদের যাত্রা শুরু হবে এমন এক সত্যের খোঁজে, যা রাজ্যের ইতিহাসকেও বদলে দিতে পারে।",discoverStory:"গল্পটি আবিষ্কার করো",
 kingdomOverline:"সাত রাজ্য · এক ভাগ্য",kingdomTitle:"সাতটি ফুলের <em>রাজ্য</em>",kingdomDesc:"প্রতিটি রাজ্যের রয়েছে নিজস্ব সৌন্দর্য, শক্তি এবং লুকানো ইতিহাস।",quote:"“যে ফুল অন্ধকারেও ফুটতে জানে, তার ভেতরেই লুকিয়ে থাকে সবচেয়ে উজ্জ্বল আলো।”",
 charactersOverline:"নায়ক · রক্ষক · রহস্য",charactersTitle:"যাদের হাতে <em>ভাগ্য</em>",charactersDesc:"প্রত্যেকের রয়েছে নিজস্ব অতীত, স্বপ্ন, ভয় এবং এমন এক সত্য—যা গল্পের গতিপথ বদলে দেবে।",
 storyOverline:"প্রথম কাহিনির সম্পূর্ণ রূপ",storyTitle:"পঞ্চাশ পর্বের <em>মহাকাব্য</em>",storyDesc:"দশটি অধ্যায়ে ছড়িয়ে থাকা এক দীর্ঘ অভিযান। একটি অধ্যায় বেছে নিয়ে যাত্রা শুরু করো।",searchPlaceholder:"পর্ব খুঁজুন...",chaptersLabel:"অধ্যায়সমূহ",
 petalsOverline:"সাত শক্তি · এক প্রাচীন রহস্য",petalsTitle:"সাত পাপড়ির <em>শক্তি</em>",petalsDesc:"প্রতিটি পাপড়ি ধারণ করে Floravia-র এক একটি মৌলিক শক্তি। একত্র হলে তারা জাগিয়ে তুলতে পারে এমন এক রহস্য, যা যুগ যুগ ধরে ঘুমিয়ে আছে।",
 ctaOverline:"তোমার অভিযান এখানেই শুরু",ctaTitle:"প্রথম পাপড়ির<br><em>গল্প শুরু হোক</em>",ctaText:"Floravia-র দরজা তোমার জন্য খোলা। রহস্যের প্রথম পাতাটি উল্টে দাও।",ctaButton:"গল্প পড়া শুরু করো",footerText:"একটি কল্পনার জগৎ, যেখানে প্রতিটি পাপড়ি একটি গল্প বলে।",readerNote:"এখানে নমুনা হিসেবে পর্বের সারাংশ দেওয়া হয়েছে। পরে সম্পূর্ণ গল্পের লেখা যোগ করতে পারবে।"
 }};
let currentLanguage="bn",selectedChapter=0,currentEpisode=0;
const $=s=>document.querySelector(s);
function renderKingdoms(){ $("#kingdomGrid").innerHTML=kingdoms.map((k,i)=>`<article class="kingdom-card"><img src="${k.image}" alt="${k.bn}" loading="lazy"><div class="kingdom-info"><span class="kingdom-number">REALM 0${i+1} · ${k.capital}</span><h3>${currentLanguage==="bn"?k.bn:k.name}</h3><p>${currentLanguage==="bn"?k.desc:k.power+" · "+k.desc}</p></div></article>`).join("");}
function renderCharacters(){ $("#characterGrid").innerHTML=characters.map(c=>`<article class="character-card"><img src="${c.image}" alt="${c.name}" loading="lazy"><div><span class="role">${c.role}</span><h3>${c.name}</h3><p>${currentLanguage==="bn"?c.desc:c.bn+" · "+c.desc}</p></div></article>`).join("");}
function renderChapterList(){ $("#chapterList").innerHTML=chapters.map((c,i)=>`<button class="chapter-item ${i===selectedChapter?"active":""}" data-chapter="${i}"><span>${String(i+1).padStart(2,"0")}</span>${currentLanguage==="bn"?c.bn:c.title}</button>`).join("");$("#chapterFilter").innerHTML='<option value="all">All Chapters / সব অধ্যায়</option>'+chapters.map((c,i)=>`<option value="${i}">${String(i+1).padStart(2,"0")} · ${currentLanguage==="bn"?c.bn:c.title}</option>`).join("");}
function renderEpisodes(){const c=chapters[selectedChapter];$("#selectedChapterNumber").textContent=`CHAPTER ${String(selectedChapter+1).padStart(2,"0")}`;$("#selectedChapterTitle").textContent=currentLanguage==="bn"?c.bn:c.title;$("#selectedChapterDescription").textContent=c.desc;$("#episodeCount").textContent="05 EPISODES";const q=$("#searchInput").value.trim().toLowerCase();const filtered=c.episodes.map((ep,i)=>({ep,i})).filter(({ep})=>!q||ep.join(" ").toLowerCase().includes(q));$("#episodeList").innerHTML=filtered.length?filtered.map(({ep,i})=>`<article class="episode-row"><span class="episode-number">${String(selectedChapter*5+i+1).padStart(2,"0")}</span><div><h4>${currentLanguage==="bn"?ep[1]:ep[0]}</h4><p>${currentLanguage==="bn"?ep[0]:ep[1]}</p></div><button class="episode-open" data-episode="${i}">${currentLanguage==="bn"?"পড়ুন ↗":"READ ↗"}</button></article>`).join(""):'<p class="no-results">কোনো পর্ব পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন।</p>';}
function renderPowers(){$("#petalPowers").innerHTML=powers.map(p=>`<div class="power-item"><span class="power-icon">${p[0]}</span><b>${p[1]}</b><small>${p[2]}</small></div>`).join("");}
function applyLanguage(){document.documentElement.lang=currentLanguage;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[currentLanguage][key])el.innerHTML=translations[currentLanguage][key]});document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const key=el.dataset.i18nPlaceholder;el.placeholder=translations[currentLanguage][key]||""});$("#languageToggle").textContent=currentLanguage==="bn"?"English":"বাংলা";renderKingdoms();renderCharacters();renderChapterList();renderEpisodes();renderPowers();}
function openReader(chapterIndex,episodeIndex){selectedChapter=chapterIndex;currentEpisode=episodeIndex;const ep=chapters[chapterIndex].episodes[episodeIndex];$("#readerChapter").textContent=`CHAPTER ${String(chapterIndex+1).padStart(2,"0")} · ${currentLanguage==="bn"?chapters[chapterIndex].bn:chapters[chapterIndex].title}`;$("#readerEpisode").textContent=`EPISODE ${String(chapterIndex*5+episodeIndex+1).padStart(2,"0")}`;$("#readerTitle").textContent=currentLanguage==="bn"?ep[1]:ep[0];$("#readerSubtitle").textContent=currentLanguage==="bn"?ep[0]:ep[1];$("#readerBody").textContent=ep[2];$("#readerModal").classList.add("open");$("#readerModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#previousEpisode").disabled=chapterIndex===0&&episodeIndex===0;$("#nextEpisode").textContent=chapterIndex===9&&episodeIndex===4?(currentLanguage==="bn"?"শেষ পর্ব":"Final Episode"):(currentLanguage==="bn"?"পরের পর্ব →":"Next Episode →");}
function closeReader(){$("#readerModal").classList.remove("open");$("#readerModal").setAttribute("aria-hidden","true");document.body.style.overflow="";}
function moveEpisode(direction){let c=selectedChapter,e=currentEpisode+direction;if(e<0){if(c===0)return;c--;e=4}else if(e>4){if(c===9)return;c++;e=0}openReader(c,e);}
$("#chapterList").addEventListener("click",e=>{const b=e.target.closest("[data-chapter]");if(!b)return;selectedChapter=Number(b.dataset.chapter);renderChapterList();renderEpisodes();});
$("#episodeList").addEventListener("click",e=>{const b=e.target.closest("[data-episode]");if(b)openReader(selectedChapter,Number(b.dataset.episode));});
$("#chapterFilter").addEventListener("change",e=>{if(e.target.value!=="all"){selectedChapter=Number(e.target.value);renderChapterList();renderEpisodes()}});
$("#searchInput").addEventListener("input",renderEpisodes);
$("#languageToggle").addEventListener("click",()=>{currentLanguage=currentLanguage==="bn"?"en":"bn";applyLanguage()});
$("#readerClose").addEventListener("click",closeReader);$("#readerBackdrop").addEventListener("click",closeReader);$("#previousEpisode").addEventListener("click",()=>moveEpisode(-1));$("#nextEpisode").addEventListener("click",()=>moveEpisode(1));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeReader()});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));$("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#mainNav").classList.remove("open")});
window.addEventListener("scroll",()=>$("#backToTop").classList.toggle("visible",window.scrollY>500));$("#backToTop").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
$("#year").textContent=new Date().getFullYear();
applyLanguage();
