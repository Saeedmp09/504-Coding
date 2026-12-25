window.CITY_LOCATIONS = [{"id":"home","name":"خانه","icon":"🏠","desc":"خانه دنج و چهاربخشی شما با پارکینگ اختصاصی","mapX":29,"mapY":75,"unlockReq":null,"rooms":[{"id":"home_living","name":"پذیرایی","icon":"🛋️","bg":"./assets/bg-home.webp"},{"id":"home_bedroom","name":"اتاق خواب","icon":"🛏️","bg":"./assets/bg-home.webp","defaultFilter":"hue-rotate(-14deg) saturate(0.95)"},{"id":"home_kitchen","name":"آشپزخانه","icon":"🍳","bg":"./assets/bg-kitchen.webp"},{"id":"home_garage","name":"پارکینگ","icon":"🚗","bg":"./assets/bg-garage.webp"}]},{"id":"office","name":"اداره","icon":"💼","desc":"ساختمان اداری مدرن با ۴ فضای تخصصی و شغلی","mapX":28,"mapY":37,"unlockReq":{"locId":"home","level":5},"rooms":[{"id":"office_personal","name":"دفتر شخصی","icon":"👔","bg":"./assets/bg-office.webp"},{"id":"office_waiting","name":"اتاق انتظار","icon":"🪑","bg":"./assets/bg-office.webp","defaultFilter":"brightness(1.03) sepia(0.08)"},{"id":"office_conference","name":"اتاق کنفرانس","icon":"📽️","bg":"./assets/bg-office.webp","defaultFilter":"contrast(1.04) saturate(1.05)"},{"id":"office_meeting","name":"اتاق جلسات","icon":"🤝","bg":"./assets/bg-office.webp","defaultFilter":"hue-rotate(10deg) brightness(1.02)"}]},{"id":"cafe","name":"کافه-کتاب","icon":"☕","desc":"کافه و کتابخانه دنج برای مطالعه و آرامش","mapX":73,"mapY":57,"unlockReq":{"locId":"office","level":5},"rooms":[{"id":"cafe_hall","name":"سالن اصلی","icon":"☕","bg":"./assets/bg-cafe.webp"},{"id":"cafe_library","name":"بخش مطالعه","icon":"📚","bg":"./assets/bg-cafe.webp","defaultFilter":"sepia(0.14) contrast(1.03)"},{"id":"cafe_bar","name":"بار قهوه","icon":"🧁","bg":"./assets/bg-cafe.webp","defaultFilter":"brightness(0.98) saturate(1.12)"},{"id":"cafe_terrace","name":"تراس دنج","icon":"🌸","bg":"./assets/bg-villa.webp"}]},{"id":"villa","name":"ویلا","icon":"🌿","desc":"ویلای مدرن با استخر، سینما و حیاط اختصاصی","mapX":70,"mapY":21,"unlockReq":{"locId":"cafe","level":5},"rooms":[{"id":"villa_lounge","name":"سالن ویلا","icon":"🏛️","bg":"./assets/bg-villa.webp"},{"id":"villa_pool","name":"استخر و حیاط","icon":"🏊","bg":"./assets/bg-pool.webp"},{"id":"villa_cinema","name":"اتاق سینما و گیم","icon":"🎮","bg":"./assets/bg-office.webp","defaultFilter":"brightness(0.76) contrast(1.15) saturate(1.15)"},{"id":"villa_gazebo","name":"آلاچیق و تراس","icon":"🔥","bg":"./assets/bg-pool.webp","defaultFilter":"sepia(0.16) saturate(1.12)"}]}];
window.LEVEL_THRESHOLDS = [0, 180, 420, 750, 1200, 1800, 2600, 3600, 4800, 6500];
window.OUTFITS = [{"id":"girl_casual","gender":"girl","name":"استایل کژوال سرمه‌ای","desc":"کت سرمه‌ای، دامن پلیسه و هدبند سفید","price":0,"img":"./assets/char-girl-casual.webp"},{"id":"girl_office","gender":"girl","name":"استایل اداری و عینک","desc":"کت و شلوار کرم رسمی با عینک طلایی و کیف دستی","price":3800,"img":"./assets/char-girl-office.webp"},{"id":"girl_dress","gender":"girl","name":"استایل مجلسی و آرایش صورتی","desc":"پیراهن پلیسه یاسی، آرایش مجلسی و موی دم‌اسبی مرواریدی","price":4800,"img":"./assets/char-girl-dress.webp"},{"id":"girl_doctor","gender":"girl","name":"روپوش پزشکی و موی کاراملی","desc":"روپوش سفید پزشکی، گوشی پزشکی و موی موج‌دار کاراملی","price":5500,"img":"./assets/char-girl-doctor.webp"},{"id":"boy_casual","gender":"boy","name":"استایل هودی کژوال","desc":"هودی دو لایه سرمه‌ای و کفش اسپرت","price":0,"img":"./assets/char-boy-casual.webp"},{"id":"boy_suit","gender":"boy","name":"کت‌وشلوار رسمی","desc":"کت‌وشلوار ذغالی با کراوات آبی و کفش رسمی","price":4200,"img":"./assets/char-boy-suit.webp"},{"id":"boy_doctor","gender":"boy","name":"روپوش پزشکی و عینک","desc":"روپوش سفید پزشکی با گوشی پزشکی و عینک فریم نقره‌ای","price":5500,"img":"./assets/char-boy-doctor.webp"}];
window.ROOM_THEMES = [{"id":"theme_default","name":"طرح اصلی اتاق","price":0,"decor":0,"filter":"none","overlay":"none","swatch":"linear-gradient(135deg,#e0f2fe,#fef3c7)"},{"id":"theme_warm_wood","name":"چوب گرم و آفتابی","price":650,"decor":65,"filter":"sepia(0.18) saturate(1.15) brightness(1.02)","overlay":"linear-gradient(180deg, rgba(251,191,36,0.10), rgba(180,83,9,0.08))","swatch":"linear-gradient(135deg,#fde68a,#d97706)"},{"id":"theme_sky_blue","name":"کاغذدیواری آبی اقیانوسی","price":800,"decor":80,"filter":"hue-rotate(-8deg) saturate(1.18)","overlay":"repeating-linear-gradient(90deg, rgba(59,130,246,0.08) 0 18px, rgba(255,255,255,0.04) 18px 36px)","swatch":"linear-gradient(135deg,#93c5fd,#2563eb)"},{"id":"theme_rose_pastel","name":"کاغذدیواری رز پاستلی","price":950,"decor":95,"filter":"hue-rotate(115deg) saturate(0.88) brightness(1.03)","overlay":"linear-gradient(180deg, rgba(244,114,182,0.12), rgba(255,255,255,0.04))","swatch":"linear-gradient(135deg,#fbcfe8,#ec4899)"},{"id":"theme_mint_fresh","name":"سبز نعنایی آرامش‌بخش","price":1100,"decor":110,"filter":"hue-rotate(-42deg) saturate(1.05)","overlay":"linear-gradient(180deg, rgba(52,211,153,0.10), rgba(16,185,129,0.05))","swatch":"linear-gradient(135deg,#a7f3d0,#10b981)"},{"id":"theme_golden_sunset","name":"نور طلایی غروب","price":1350,"decor":130,"filter":"sepia(0.28) saturate(1.32) contrast(1.04)","overlay":"linear-gradient(135deg, rgba(251,146,60,0.20), rgba(244,63,94,0.12))","swatch":"linear-gradient(135deg,#fdba74,#f97316)"},{"id":"theme_marble_lux","name":"سنگ مرمر و طوسی لوکس","price":1600,"decor":155,"filter":"saturate(0.35) contrast(1.08) brightness(1.05)","overlay":"linear-gradient(180deg, rgba(226,232,240,0.16), rgba(148,163,184,0.10))","swatch":"linear-gradient(135deg,#f8fafc,#94a3b8)"},{"id":"theme_royal_night","name":"نورپردازی شبانه مدرن","price":1950,"decor":185,"filter":"brightness(0.72) contrast(1.18) saturate(1.18)","overlay":"radial-gradient(circle at 50% 20%, rgba(96,165,250,0.22), rgba(15,23,42,0.38))","swatch":"linear-gradient(135deg,#1e3a8a,#0f172a)"},{"id":"theme_lavender_dream","name":"کاغذدیواری یاسی مدرن","price":2200,"decor":210,"filter":"hue-rotate(68deg) saturate(1.08)","overlay":"linear-gradient(180deg, rgba(167,139,250,0.14), rgba(139,92,246,0.06))","swatch":"linear-gradient(135deg,#ddd6fe,#7c3aed)"},{"id":"theme_gold_palace","name":"دکور طلایی VIP","price":2800,"decor":260,"filter":"sepia(0.22) contrast(1.08) saturate(1.25)","overlay":"repeating-linear-gradient(135deg, rgba(250,204,21,0.10) 0 12px, rgba(255,255,255,0.02) 12px 24px)","swatch":"linear-gradient(135deg,#fef08a,#ca8a04)"}];
window.FURNITURE_CATALOG = [{"id":"hl_sofa_blue","roomId":"home_living","name":"مبل سه‌نفره آبی مدرن","price":750,"decor":75,"kind":"sofa","c1":"#2563eb","c2":"#1d4ed8","w":30,"wall":false},{"id":"hl_sofa_cream","roomId":"home_living","name":"مبل ال کرم لاکچری","price":1450,"decor":140,"kind":"lsofa","c1":"#f5e6d3","c2":"#c8a98a","w":34,"wall":false},{"id":"hl_table","roomId":"home_living","name":"میز جلو مبلی چوبی","price":480,"decor":50,"kind":"coffee_table","c1":"#b45309","c2":"#78350f","w":21,"wall":false},{"id":"hl_tv","roomId":"home_living","name":"تلویزیون ۶۵ اینچ + میز","price":1650,"decor":155,"kind":"tv_stand","c1":"#1e293b","c2":"#92400e","w":28,"wall":false},{"id":"hl_rug","roomId":"home_living","name":"فرش مدرن آبی و کرم","price":550,"decor":55,"kind":"rug","c1":"#3b82f6","c2":"#dbeafe","w":34,"wall":false},{"id":"hl_bookshelf","roomId":"home_living","name":"کتابخانه چوبی ۵۰۴","price":950,"decor":95,"kind":"bookshelf","c1":"#92400e","c2":"#d97706","w":20,"wall":false},{"id":"hl_lamp","roomId":"home_living","name":"آباژور ایستاده مدرن","price":420,"decor":45,"kind":"floor_lamp","c1":"#fbbf24","c2":"#475569","w":13,"wall":false},{"id":"hl_plant","roomId":"home_living","name":"گلدان فیکوس بزرگ","price":380,"decor":40,"kind":"plant","c1":"#16a34a","c2":"#b45309","w":14,"wall":false},{"id":"hl_art","roomId":"home_living","name":"تابلوی نقاشی مدرن","price":620,"decor":60,"kind":"wall_art","c1":"#0ea5e9","c2":"#f59e0b","w":20,"wall":true},{"id":"hl_fireplace","roomId":"home_living","name":"شومینه برقی لوکس","price":2100,"decor":195,"kind":"fireplace","c1":"#e2e8f0","c2":"#f97316","w":24,"wall":false},{"id":"hb_bed_modern","roomId":"home_bedroom","name":"تخت خواب دو نفره مدرن","price":1250,"decor":120,"kind":"bed","c1":"#3b82f6","c2":"#1e3a8a","w":34,"wall":false},{"id":"hb_bed_royal","roomId":"home_bedroom","name":"تخت خواب رویال کرم و طلایی","price":2200,"decor":200,"kind":"bed","c1":"#f5d0fe","c2":"#a855f7","w":36,"wall":false},{"id":"hb_desk","roomId":"home_bedroom","name":"میز مطالعه و لپ‌تاپ","price":980,"decor":95,"kind":"desk_pc","c1":"#b45309","c2":"#38bdf8","w":25,"wall":false},{"id":"hb_chair","roomId":"home_bedroom","name":"صندلی مطالعه ارگونومیک","price":640,"decor":65,"kind":"office_chair","c1":"#2563eb","c2":"#1e293b","w":15,"wall":false},{"id":"hb_wardrobe","roomId":"home_bedroom","name":"کمد لباس چوبی بزرگ","price":1350,"decor":130,"kind":"wardrobe","c1":"#a16207","c2":"#713f12","w":23,"wall":false},{"id":"hb_vanity","roomId":"home_bedroom","name":"میز آرایش با آینه نوردار","price":1150,"decor":110,"kind":"vanity","c1":"#f9a8d4","c2":"#f472b6","w":22,"wall":false},{"id":"hb_nightstand","roomId":"home_bedroom","name":"پاتختی با چراغ خواب","price":440,"decor":45,"kind":"nightstand","c1":"#92400e","c2":"#fde047","w":14,"wall":false},{"id":"hb_rug","roomId":"home_bedroom","name":"فرش گرد پشمی نرم","price":520,"decor":55,"kind":"round_rug","c1":"#93c5fd","c2":"#eff6ff","w":28,"wall":false},{"id":"hb_clock","roomId":"home_bedroom","name":"ساعت دیواری مینیمال","price":360,"decor":38,"kind":"wall_clock","c1":"#1d4ed8","c2":"#f8fafc","w":13,"wall":true},{"id":"hk_cabinet","roomId":"home_kitchen","name":"کابینت و سینک مدرن","price":1450,"decor":135,"kind":"kitchen_counter","c1":"#f8fafc","c2":"#94a3b8","w":34,"wall":false},{"id":"hk_fridge","roomId":"home_kitchen","name":"یخچال ساید بای ساید نقره‌ای","price":1850,"decor":175,"kind":"fridge","c1":"#cbd5e1","c2":"#64748b","w":19,"wall":false},{"id":"hk_stove","roomId":"home_kitchen","name":"اجاق گاز فردار و هود","price":1350,"decor":125,"kind":"stove","c1":"#475569","c2":"#94a3b8","w":20,"wall":false},{"id":"hk_dining","roomId":"home_kitchen","name":"میز ناهارخوری ۴ نفره","price":1200,"decor":115,"kind":"dining_set","c1":"#b45309","c2":"#2563eb","w":30,"wall":false},{"id":"hk_island","roomId":"home_kitchen","name":"جزیره آشپزخانه مرمر","price":1950,"decor":185,"kind":"island","c1":"#f1f5f9","c2":"#cbd5e1","w":30,"wall":false},{"id":"hk_espresso","roomId":"home_kitchen","name":"اسپرسوساز خانگی حرفه‌ای","price":780,"decor":75,"kind":"espresso","c1":"#dc2626","c2":"#1e293b","w":14,"wall":false},{"id":"hk_microwave","roomId":"home_kitchen","name":"مایکروویو و قفسه استیل","price":690,"decor":68,"kind":"microwave","c1":"#334155","c2":"#38bdf8","w":16,"wall":false},{"id":"hk_spice","roomId":"home_kitchen","name":"قفسه دیواری ادویه و ظروف","price":460,"decor":48,"kind":"wall_shelf","c1":"#b45309","c2":"#fbbf24","w":20,"wall":true},{"id":"hk_plant","roomId":"home_kitchen","name":"گلدان گیاهان معطر آشپزخانه","price":350,"decor":36,"kind":"plant","c1":"#22c55e","c2":"#d97706","w":13,"wall":false},{"id":"hg_veloster","roomId":"home_garage","name":"هیوندای ولستر زرد اسپرت","price":9500,"decor":450,"kind":"img","c1":"#facc15","c2":"#111827","w":44,"wall":false,"img":"./assets/car-veloster.webp"},{"id":"hg_benz_amg","roomId":"home_garage","name":"مرسدس بنز AMG GT نقره‌ای","price":18000,"decor":750,"kind":"img","c1":"#cbd5e1","c2":"#1e293b","w":46,"wall":false,"img":"./assets/car-benz-amg.webp"},{"id":"hg_benz_g","roomId":"home_garage","name":"مرسدس بنز G-Class مشکی","price":25000,"decor":1000,"kind":"img","c1":"#1e293b","c2":"#0f172a","w":46,"wall":false,"img":"./assets/car-benz-g.webp"},{"id":"hg_benz_maybach","roomId":"home_garage","name":"مرسدس بنز S-Class مایباخ","price":35000,"decor":1400,"kind":"img","c1":"#f8fafc","c2":"#64748b","w":48,"wall":false,"img":"./assets/car-benz-maybach.webp"},{"id":"hg_toolbox","roomId":"home_garage","name":"کمد ابزار حرفه‌ای قرمز","price":880,"decor":85,"kind":"toolbox","c1":"#dc2626","c2":"#991b1b","w":19,"wall":false},{"id":"hg_charger","roomId":"home_garage","name":"شارژر دیواری هوشمند خودرو","price":1250,"decor":120,"kind":"ev_charger","c1":"#0ea5e9","c2":"#0f172a","w":14,"wall":true},{"id":"hg_tires","roomId":"home_garage","name":"قفسه رینگ و لاستیک اسپرت","price":740,"decor":72,"kind":"tire_rack","c1":"#1e293b","c2":"#94a3b8","w":18,"wall":false},{"id":"hg_vip_sign","roomId":"home_garage","name":"تابلوی نئون پارکینگ VIP","price":920,"decor":90,"kind":"plaque","c1":"#1d4ed8","c2":"#38bdf8","w":22,"wall":true,"label":"VIP GARAGE"},{"id":"hg_workbench","roomId":"home_garage","name":"میز کار فنی و ابزار","price":1150,"decor":110,"kind":"workbench","c1":"#64748b","c2":"#b45309","w":24,"wall":false},{"id":"hg_bike","roomId":"home_garage","name":"دوچرخه کوهستان اسپرت","price":1600,"decor":150,"kind":"bicycle","c1":"#2563eb","c2":"#0f172a","w":24,"wall":false},{"id":"hg_washer","roomId":"home_garage","name":"دستگاه کارواش خانگی فشارقوی","price":960,"decor":92,"kind":"car_washer","c1":"#eab308","c2":"#1e293b","w":15,"wall":false},{"id":"op_exec_desk","roomId":"office_personal","name":"میز مدیریت چوب گردو","price":1800,"decor":165,"kind":"exec_desk","c1":"#78350f","c2":"#451a03","w":32,"wall":false},{"id":"op_leather_chair","roomId":"office_personal","name":"صندلی چرم ریاست","price":1250,"decor":115,"kind":"office_chair","c1":"#1e293b","c2":"#475569","w":17,"wall":false},{"id":"op_dual_pc","roomId":"office_personal","name":"سیستم دو مانیتوره حرفه‌ای","price":2100,"decor":190,"kind":"desk_pc","c1":"#0f172a","c2":"#38bdf8","w":24,"wall":false},{"id":"op_sign_med","roomId":"office_personal","name":"تابلوی مطب و نظام پزشکی ⚕️","price":1500,"decor":150,"kind":"plaque_med","c1":"#0284c7","c2":"#38bdf8","w":22,"wall":true,"label":"دکتر • مطب"},{"id":"op_med_gear","roomId":"office_personal","name":"تجهیزات و قفسه پزشکی","price":2300,"decor":210,"kind":"med_cabinet","c1":"#f8fafc","c2":"#0284c7","w":22,"wall":false},{"id":"op_sign_law","roomId":"office_personal","name":"تابلو و نشان دفتر وکالت ⚖️","price":1500,"decor":150,"kind":"plaque_law","c1":"#78350f","c2":"#facc15","w":22,"wall":true,"label":"دفتر وکالت"},{"id":"op_law_gear","roomId":"office_personal","name":"قفسه کتب حقوقی و ترازو","price":2400,"decor":220,"kind":"law_shelf","c1":"#7c2d12","c2":"#f59e0b","w":22,"wall":false},{"id":"op_sign_arch","roomId":"office_personal","name":"تابلو و میز معماری 📐","price":1900,"decor":175,"kind":"arch_desk","c1":"#1e40af","c2":"#60a5fa","w":26,"wall":false},{"id":"op_sign_dev","roomId":"office_personal","name":"رک سرور و تابلوی برنامه‌نویسی 💻","price":2200,"decor":200,"kind":"server_rack","c1":"#0f172a","c2":"#22c55e","w":18,"wall":false},{"id":"op_safe","roomId":"office_personal","name":"گاوصندوق دیجیتال رمزدار","price":1750,"decor":160,"kind":"safe_box","c1":"#334155","c2":"#94a3b8","w":16,"wall":false},{"id":"op_bookcase","roomId":"office_personal","name":"کتابخانه اسناد و مدارک","price":1350,"decor":125,"kind":"bookshelf","c1":"#78350f","c2":"#b45309","w":21,"wall":false},{"id":"ow_sofa","roomId":"office_waiting","name":"مبل انتظار چرم ۳ نفره","price":1350,"decor":125,"kind":"sofa","c1":"#334155","c2":"#1e293b","w":30,"wall":false},{"id":"ow_reception","roomId":"office_waiting","name":"کانتر پذیرش و منشی","price":2200,"decor":205,"kind":"reception","c1":"#1d4ed8","c2":"#f8fafc","w":32,"wall":false},{"id":"ow_mag_table","roomId":"office_waiting","name":"میز مجلات و کاتالوگ","price":680,"decor":68,"kind":"coffee_table","c1":"#64748b","c2":"#cbd5e1","w":20,"wall":false},{"id":"ow_dispenser","roomId":"office_waiting","name":"آبسردکن و چای‌ساز اداری","price":920,"decor":88,"kind":"water_cooler","c1":"#e2e8f0","c2":"#38bdf8","w":14,"wall":false},{"id":"ow_tv","roomId":"office_waiting","name":"نمایشگر اطلاع‌رسانی دیواری","price":1450,"decor":135,"kind":"wall_screen","c1":"#0f172a","c2":"#3b82f6","w":24,"wall":true},{"id":"ow_brochure","roomId":"office_waiting","name":"استند بروشور و معرفی","price":560,"decor":55,"kind":"stand_rack","c1":"#1d4ed8","c2":"#93c5fd","w":14,"wall":false},{"id":"ow_bamboo","roomId":"office_waiting","name":"گلدان بامبوی بلند دکوری","price":620,"decor":62,"kind":"plant","c1":"#15803d","c2":"#e2e8f0","w":15,"wall":false},{"id":"ow_clock","roomId":"office_waiting","name":"ساعت دیواری رسمی","price":490,"decor":50,"kind":"wall_clock","c1":"#0f172a","c2":"#f8fafc","w":14,"wall":true},{"id":"oc_table","roomId":"office_conference","name":"میز کنفرانس بزرگ مدیریتی","price":2800,"decor":260,"kind":"conf_table","c1":"#78350f","c2":"#1e293b","w":40,"wall":false},{"id":"oc_projector","roomId":"office_conference","name":"پرده نمایش و پروژکتور HD","price":2100,"decor":195,"kind":"wall_screen","c1":"#1e293b","c2":"#0ea5e9","w":30,"wall":true},{"id":"oc_podium","roomId":"office_conference","name":"تریبون سخنرانی با میکروفون","price":1350,"decor":125,"kind":"podium","c1":"#92400e","c2":"#334155","w":16,"wall":false},{"id":"oc_whiteboard","roomId":"office_conference","name":"وایت‌برد شیشه‌ای بزرگ","price":1150,"decor":110,"kind":"whiteboard","c1":"#f8fafc","c2":"#3b82f6","w":26,"wall":true},{"id":"oc_audio","roomId":"office_conference","name":"سیستم صوتی و اسپیکر سالن","price":1550,"decor":145,"kind":"speaker_tower","c1":"#0f172a","c2":"#38bdf8","w":14,"wall":false},{"id":"oc_chairs","roomId":"office_conference","name":"ست صندلی‌های کنفرانس","price":1650,"decor":155,"kind":"office_chair","c1":"#1d4ed8","c2":"#0f172a","w":17,"wall":false},{"id":"oc_chart","roomId":"office_conference","name":"تابلوی نمودار رشد و آمار","price":890,"decor":85,"kind":"wall_art","c1":"#10b981","c2":"#2563eb","w":22,"wall":true},{"id":"oc_trophy","roomId":"office_conference","name":"ویترین جوایز و تندیس‌ها","price":1950,"decor":185,"kind":"trophy_case","c1":"#ca8a04","c2":"#78350f","w":20,"wall":false},{"id":"om_round_table","roomId":"office_meeting","name":"میز گرد جلسات تیمی","price":1750,"decor":165,"kind":"round_table","c1":"#92400e","c2":"#cbd5e1","w":28,"wall":false},{"id":"om_smart_tv","roomId":"office_meeting","name":"نمایشگر هوشمند ویدئوکنفرانس","price":2250,"decor":210,"kind":"wall_screen","c1":"#0f172a","c2":"#22c55e","w":26,"wall":true},{"id":"om_coffee","roomId":"office_meeting","name":"دستگاه قهوه‌ساز اداری","price":1150,"decor":110,"kind":"espresso","c1":"#1e293b","c2":"#d97706","w":15,"wall":false},{"id":"om_binder_shelf","roomId":"office_meeting","name":"قفسه زونکن و بایگانی","price":1050,"decor":100,"kind":"bookshelf","c1":"#475569","c2":"#3b82f6","w":20,"wall":false},{"id":"om_board","roomId":"office_meeting","name":"تابلوی برنامه‌ریزی پروژه","price":940,"decor":90,"kind":"whiteboard","c1":"#eff6ff","c2":"#f59e0b","w":24,"wall":true},{"id":"om_chair","roomId":"office_meeting","name":"صندلی جلسه چرخدار","price":820,"decor":80,"kind":"office_chair","c1":"#0284c7","c2":"#1e293b","w":15,"wall":false},{"id":"om_purifier","roomId":"office_meeting","name":"دستگاه تصفیه‌کننده هوا","price":980,"decor":95,"kind":"purifier","c1":"#f1f5f9","c2":"#38bdf8","w":13,"wall":false},{"id":"om_plant","roomId":"office_meeting","name":"گلدان سانسوریا مدرن","price":580,"decor":58,"kind":"plant","c1":"#16a34a","c2":"#334155","w":14,"wall":false},{"id":"ch_cafe_table","roomId":"cafe_hall","name":"میز و صندلی چوبی کافه","price":1250,"decor":120,"kind":"cafe_table","c1":"#92400e","c2":"#d97706","w":24,"wall":false},{"id":"ch_booth","roomId":"cafe_hall","name":"مبل راحتی چرم کافه","price":1850,"decor":175,"kind":"sofa","c1":"#9a3412","c2":"#7c2d12","w":30,"wall":false},{"id":"ch_menu","roomId":"cafe_hall","name":"تابلوی منوی گچی دیواری","price":920,"decor":90,"kind":"plaque","c1":"#1e293b","c2":"#fef08a","w":24,"wall":true,"label":"COFFEE MENU"},{"id":"ch_gramophone","roomId":"cafe_hall","name":"گرامافون کلاسیک برنجی","price":1950,"decor":185,"kind":"gramophone","c1":"#ca8a04","c2":"#78350f","w":17,"wall":false},{"id":"ch_lamp","roomId":"cafe_hall","name":"آباژور نور گرم کافه","price":780,"decor":75,"kind":"floor_lamp","c1":"#f59e0b","c2":"#78350f","w":14,"wall":false},{"id":"ch_art","roomId":"cafe_hall","name":"تابلوی هنری دانه قهوه","price":720,"decor":70,"kind":"wall_art","c1":"#92400e","c2":"#fbbf24","w":20,"wall":true},{"id":"ch_plant","roomId":"cafe_hall","name":"گلدان برگ انجیری دنج","price":650,"decor":65,"kind":"plant","c1":"#15803d","c2":"#b45309","w":15,"wall":false},{"id":"ch_rug","roomId":"cafe_hall","name":"فرش کلاسیک گرم","price":1050,"decor":100,"kind":"rug","c1":"#b45309","c2":"#fef3c7","w":34,"wall":false},{"id":"cl_tall_shelf","roomId":"cafe_library","name":"کتابخانه قدی چوب بلوط","price":2100,"decor":200,"kind":"bookshelf","c1":"#78350f","c2":"#b45309","w":24,"wall":false},{"id":"cl_study_desk","roomId":"cafe_library","name":"میز مطالعه با چراغ سبز کلاسیک","price":1550,"decor":145,"kind":"study_desk","c1":"#78350f","c2":"#16a34a","w":26,"wall":false},{"id":"cl_armchair","roomId":"cafe_library","name":"صندلی مطالعه مخملی","price":1350,"decor":130,"kind":"armchair","c1":"#0f766e","c2":"#134e4a","w":20,"wall":false},{"id":"cl_globe","roomId":"cafe_library","name":"کره جغرافیایی کلاسیک","price":1150,"decor":110,"kind":"globe","c1":"#0284c7","c2":"#ca8a04","w":15,"wall":false},{"id":"cl_clock","roomId":"cafe_library","name":"ساعت ایستاده کلاسیک چوبی","price":1950,"decor":185,"kind":"grandfather_clock","c1":"#78350f","c2":"#facc15","w":15,"wall":false},{"id":"cl_eng_rack","roomId":"cafe_library","name":"قفسه رمان‌ها و کتاب ۵۰۴","price":1650,"decor":155,"kind":"bookshelf","c1":"#1e3a8a","c2":"#92400e","w":22,"wall":false},{"id":"cl_group_table","roomId":"cafe_library","name":"میز مطالعه گروهی","price":1850,"decor":175,"kind":"dining_set","c1":"#92400e","c2":"#0f766e","w":30,"wall":false},{"id":"cl_lamp","roomId":"cafe_library","name":"چراغ ایستاده مطالعه","price":840,"decor":82,"kind":"floor_lamp","c1":"#fde047","c2":"#78350f","w":13,"wall":false},{"id":"cb_counter","roomId":"cafe_bar","name":"کانتر چوبی بار کافه","price":2400,"decor":225,"kind":"cafe_counter","c1":"#78350f","c2":"#f5e6d3","w":36,"wall":false},{"id":"cb_espresso_pro","roomId":"cafe_bar","name":"دستگاه اسپرسو ۲ گروپ صنعتی","price":2900,"decor":270,"kind":"espresso","c1":"#dc2626","c2":"#cbd5e1","w":20,"wall":false},{"id":"cb_pastry","roomId":"cafe_bar","name":"ویترین شیشه‌ای کیک و شیرینی","price":2150,"decor":200,"kind":"pastry_case","c1":"#f59e0b","c2":"#e0f2fe","w":26,"wall":false},{"id":"cb_grinder","roomId":"cafe_bar","name":"آسیاب قهوه حرفه‌ای","price":1100,"decor":105,"kind":"coffee_grinder","c1":"#1e293b","c2":"#b45309","w":13,"wall":false},{"id":"cb_mug_shelf","roomId":"cafe_bar","name":"قفسه ماگ و فنجان‌های رنگی","price":980,"decor":95,"kind":"wall_shelf","c1":"#92400e","c2":"#38bdf8","w":22,"wall":true},{"id":"cb_neon","roomId":"cafe_bar","name":"تابلوی نئون ☕ COFFEE","price":1350,"decor":130,"kind":"plaque","c1":"#7c2d12","c2":"#fb923c","w":22,"wall":true,"label":"FRESH COFFEE"},{"id":"cb_fridge","roomId":"cafe_bar","name":"یخچال ویترینی نوشیدنی","price":1750,"decor":165,"kind":"fridge","c1":"#0ea5e9","c2":"#1e293b","w":18,"wall":false},{"id":"cb_pos","roomId":"cafe_bar","name":"صندوق فروشگاهی لمسی","price":1250,"decor":120,"kind":"pos_register","c1":"#334155","c2":"#38bdf8","w":16,"wall":false},{"id":"ct_umbrella_set","roomId":"cafe_terrace","name":"میز و صندلی چتری فضای باز","price":1650,"decor":155,"kind":"patio_umbrella","c1":"#dc2626","c2":"#f8fafc","w":28,"wall":false},{"id":"ct_swing","roomId":"cafe_terrace","name":"تاب ریلکسی بافتنی","price":1950,"decor":185,"kind":"swing_chair","c1":"#d97706","c2":"#fef3c7","w":20,"wall":false},{"id":"ct_lantern","roomId":"cafe_terrace","name":"چراغ ایستاده تراس","price":880,"decor":85,"kind":"floor_lamp","c1":"#fbbf24","c2":"#1e293b","w":13,"wall":false},{"id":"ct_flowerbox","roomId":"cafe_terrace","name":"فلاورباکس گل‌های بهاری","price":790,"decor":78,"kind":"flowerbox","c1":"#ec4899","c2":"#92400e","w":22,"wall":false},{"id":"ct_heater","roomId":"cafe_terrace","name":"هیتر قارچی فضای باز","price":1450,"decor":135,"kind":"patio_heater","c1":"#64748b","c2":"#f97316","w":14,"wall":false},{"id":"ct_rattan_sofa","roomId":"cafe_terrace","name":"مبل حصیری مدرن تراس","price":2100,"decor":195,"kind":"sofa","c1":"#b45309","c2":"#fef3c7","w":30,"wall":false},{"id":"ct_bench","roomId":"cafe_terrace","name":"نیمکت چوبی کلاسیک","price":1150,"decor":110,"kind":"bench","c1":"#92400e","c2":"#334155","w":24,"wall":false},{"id":"ct_lights","roomId":"cafe_terrace","name":"تابلوی ریسه نور دنج","price":950,"decor":92,"kind":"string_lights","c1":"#fde047","c2":"#f59e0b","w":32,"wall":true},{"id":"vl_royal_sofa","roomId":"villa_lounge","name":"مبل لاکچری ویلایی","price":2900,"decor":270,"kind":"lsofa","c1":"#1e3a8a","c2":"#93c5fd","w":36,"wall":false},{"id":"vl_piano","roomId":"villa_lounge","name":"پیانو رویال مشکی براق","price":4500,"decor":400,"kind":"piano","c1":"#0f172a","c2":"#f8fafc","w":30,"wall":false},{"id":"vl_billiard","roomId":"villa_lounge","name":"میز بیلیارد حرفه‌ای","price":3800,"decor":340,"kind":"billiard","c1":"#15803d","c2":"#78350f","w":36,"wall":false},{"id":"vl_aquarium","roomId":"villa_lounge","name":"آکواریوم آب شور بزرگ","price":3200,"decor":295,"kind":"aquarium","c1":"#0284c7","c2":"#38bdf8","w":28,"wall":false},{"id":"vl_fireplace","roomId":"villa_lounge","name":"شومینه سنگی مدرن","price":2700,"decor":250,"kind":"fireplace","c1":"#64748b","c2":"#f97316","w":25,"wall":false},{"id":"vl_chandelier","roomId":"villa_lounge","name":"لوستر کریستال بزرگ","price":2400,"decor":225,"kind":"chandelier","c1":"#fef08a","c2":"#ca8a04","w":22,"wall":true},{"id":"vl_art","roomId":"villa_lounge","name":"تابلوی هنری گالری ویلا","price":1850,"decor":175,"kind":"wall_art","c1":"#7c3aed","c2":"#38bdf8","w":24,"wall":true},{"id":"vl_rug","roomId":"villa_lounge","name":"فرش ابریشمی فیروزه‌ای","price":2100,"decor":195,"kind":"rug","c1":"#0284c7","c2":"#e0f2fe","w":38,"wall":false},{"id":"vp_lounger","roomId":"villa_pool","name":"تخت آفتاب‌گیر دو نفره","price":1950,"decor":185,"kind":"sun_lounger","c1":"#0ea5e9","c2":"#f8fafc","w":28,"wall":false},{"id":"vp_umbrella","roomId":"villa_pool","name":"چتر ساحلی لوکس سفید","price":1450,"decor":135,"kind":"patio_umbrella","c1":"#0284c7","c2":"#ffffff","w":26,"wall":false},{"id":"vp_flamingo","roomId":"villa_pool","name":"فلامینگو بادی استخر","price":1100,"decor":105,"kind":"flamingo","c1":"#f472b6","c2":"#ec4899","w":18,"wall":false},{"id":"vp_pool_bar","roomId":"villa_pool","name":"بار نوشیدنی کنار استخر","price":3100,"decor":285,"kind":"cafe_counter","c1":"#0ea5e9","c2":"#f8fafc","w":32,"wall":false},{"id":"vp_palm","roomId":"villa_pool","name":"درخت نخل زینتی در گلدان","price":1350,"decor":125,"kind":"palm_pot","c1":"#16a34a","c2":"#d97706","w":20,"wall":false},{"id":"vp_chair","roomId":"villa_pool","name":"صندلی ریلکسی کنار آب","price":1650,"decor":155,"kind":"swing_chair","c1":"#38bdf8","c2":"#f8fafc","w":20,"wall":false},{"id":"vp_fountain","roomId":"villa_pool","name":"آبنمای سنگی دکوری","price":2600,"decor":240,"kind":"fountain","c1":"#94a3b8","c2":"#38bdf8","w":22,"wall":false},{"id":"vp_flower","roomId":"villa_pool","name":"باکس گل استوایی","price":1200,"decor":115,"kind":"flowerbox","c1":"#f97316","c2":"#16a34a","w":24,"wall":false},{"id":"vc_screen","roomId":"villa_cinema","name":"پرده سینمای خانگی ۱۲۰ اینچ","price":3900,"decor":355,"kind":"wall_screen","c1":"#0f172a","c2":"#ef4444","w":38,"wall":true},{"id":"vc_recliner","roomId":"villa_cinema","name":"مبل سینمایی چرم لوکس","price":3100,"decor":285,"kind":"sofa","c1":"#991b1b","c2":"#450a0a","w":34,"wall":false},{"id":"vc_gaming_desk","roomId":"villa_cinema","name":"میز گیمینگ RGB حرفه‌ای","price":3400,"decor":310,"kind":"gaming_desk","c1":"#1e1b4b","c2":"#a855f7","w":28,"wall":false},{"id":"vc_console","roomId":"villa_cinema","name":"کنسول بازی نسل جدید و میز","price":2800,"decor":260,"kind":"tv_stand","c1":"#f8fafc","c2":"#2563eb","w":26,"wall":false},{"id":"vc_speakers","roomId":"villa_cinema","name":"سیستم صوتی ساراند دالبی","price":2200,"decor":205,"kind":"speaker_tower","c1":"#1e293b","c2":"#a855f7","w":15,"wall":false},{"id":"vc_popcorn","roomId":"villa_cinema","name":"دستگاه پاپ‌کورن سینمایی","price":1750,"decor":165,"kind":"popcorn","c1":"#dc2626","c2":"#fde047","w":17,"wall":false},{"id":"vc_posters","roomId":"villa_cinema","name":"پوستر فیلم‌های کلاسیک","price":1250,"decor":120,"kind":"wall_art","c1":"#f59e0b","c2":"#dc2626","w":22,"wall":true},{"id":"vc_minifridge","roomId":"villa_cinema","name":"مینی‌یخچال نوشیدنی گیمینگ","price":1600,"decor":150,"kind":"fridge","c1":"#1e293b","c2":"#38bdf8","w":15,"wall":false},{"id":"vg_gazebo","roomId":"villa_gazebo","name":"آلاچیق چوبی مدرن ویلا","price":4200,"decor":380,"kind":"gazebo","c1":"#92400e","c2":"#fef3c7","w":40,"wall":false},{"id":"vg_bbq","roomId":"villa_gazebo","name":"باربیکیو سنگی حرفه‌ای","price":2650,"decor":245,"kind":"bbq_grill","c1":"#475569","c2":"#f97316","w":22,"wall":false},{"id":"vg_firepit","roomId":"villa_gazebo","name":"آتشکده مدرن حیاط","price":2400,"decor":225,"kind":"firepit","c1":"#64748b","c2":"#fb923c","w":22,"wall":false},{"id":"vg_dining","roomId":"villa_gazebo","name":"میز شام ۶ نفره فضای باز","price":2850,"decor":265,"kind":"dining_set","c1":"#78350f","c2":"#f8fafc","w":32,"wall":false},{"id":"vg_swing","roomId":"villa_gazebo","name":"تاب دو نفره باغی","price":2500,"decor":235,"kind":"garden_swing","c1":"#92400e","c2":"#38bdf8","w":28,"wall":false},{"id":"vg_sofa","roomId":"villa_gazebo","name":"ست مبل باغی ضدآب","price":2750,"decor":255,"kind":"sofa","c1":"#475569","c2":"#e0f2fe","w":32,"wall":false},{"id":"vg_lights","roomId":"villa_gazebo","name":"ریسه چراغ گرم شبانه","price":1450,"decor":140,"kind":"string_lights","c1":"#fde047","c2":"#fb923c","w":34,"wall":true},{"id":"vg_palm","roomId":"villa_gazebo","name":"گلدان نخل و گیاهان باغی","price":1300,"decor":125,"kind":"palm_pot","c1":"#15803d","c2":"#92400e","w":19,"wall":false}];
window.DEFAULT_IDIOMS = [{"id":"id_1","phrase":"Break a leg!","meaning":"موفق باشی! (بترکونی!)","note":"قبل از اجرا، امتحان یا مصاحبه برای آرزوی موفقیت می‌گن.","example":"You're going to be amazing on stage tonight. Break a leg!","source":"فیلم و سریال"},{"id":"id_2","phrase":"Piece of cake","meaning":"مثل آب خوردن / خیلی آسون","note":"وقتی یه کار خیلی راحت و بی‌دردسر باشه.","example":"Don't worry about the exam, it's going to be a piece of cake.","source":"فیلم و سریال"},{"id":"id_3","phrase":"Hit the sack","meaning":"رفتن به رختخواب / کپیدن","note":"اصطلاح خودمونی برای خوابیدن موقع خستگی شدید.","example":"I'm exhausted after that long day. I'm going to hit the sack.","source":"فیلم و سریال"},{"id":"id_4","phrase":"Spill the beans","meaning":"لو دادن راز / همه چیز رو رو کردن","note":"وقتی کسی یه خبر مخفی یا سورپرایز رو لو می‌ده.","example":"Come on, spill the beans! Who got the promotion?","source":"فیلم و سریال"},{"id":"id_5","phrase":"Under the weather","meaning":"کسالت داشتن / یکم ناخوش بودن","note":"وقتی حالت خوب نیست یا سرما خوردی.","example":"I'm feeling a bit under the weather today, so I'll stay home.","source":"فیلم و سریال"},{"id":"id_6","phrase":"Once in a blue moon","meaning":"هر از گاهی / خیلی به ندرت","note":"برای اتفاقی که سالی یه بار یا خیلی کم میفته.","example":"He lives abroad now, so we only see him once in a blue moon.","source":"فیلم و سریال"},{"id":"id_7","phrase":"Bite the bullet","meaning":"دل به دریا زدن / سختی رو به جون خریدن","note":"وقتی مجبوری یه کار سخت یا ناخوشایند رو بالاخره انجام بدی.","example":"I hate going to the dentist, but I have to bite the bullet.","source":"فیلم و سریال"},{"id":"id_8","phrase":"Cut corners","meaning":"از سر و ته کار زدن / کم‌کاری کردن","note":"وقتی کسی برای صرفه‌جویی تو وقت یا پول، کیفیت کار رو میاره پایین.","example":"Don't cut corners on this project; quality matters.","source":"فیلم و سریال"},{"id":"id_9","phrase":"Get out of hand","meaning":"از کنترل خارج شدن","note":"وقتی اوضاع دیگه قابل جمع کردن نیست.","example":"The party got completely out of hand after midnight.","source":"فیلم و سریال"},{"id":"id_10","phrase":"Call it a day","meaning":"برای امروز بس کردن / تعطیل کردن کار","note":"آخر روز کاری یا مطالعه وقتی دیگه می‌خوای تمومش کنی.","example":"We've reviewed three lessons already. Let's call it a day!","source":"فیلم و سریال"},{"id":"id_11","phrase":"On the same page","meaning":"هم‌نظر بودن / حرف هم رو کامل فهمیدن","note":"تو جلسات و مکالمات وقتی همه روی یه موضوع توافق دارن.","example":"Let's have a quick meeting to make sure we're all on the same page.","source":"فیلم و سریال"},{"id":"id_12","phrase":"Cost an arm and a leg","meaning":"خیلی گرون بودن / خونِ باباش رو خواستن!","note":"برای چیزهای فوق‌العاده گرون‌قیمت.","example":"That luxury car must have cost an arm and a leg.","source":"فیلم و سریال"}];

window.renderFurnitureGraphic = function(it) {
  if (it.kind === 'img' && it.img) {
    return `<img src="${it.img}" alt="${it.name}" draggable="false" style="width:100%;height:auto;display:block;filter:drop-shadow(0 8px 10px rgba(15,23,42,0.38));pointer-events:none;">`;
  }
  const c1 = it.c1 || '#2563eb';
  const c2 = it.c2 || '#1e40af';
  const lbl = it.label || '';
  const sh = 'filter:drop-shadow(0 6px 8px rgba(15,23,42,0.28));width:100%;height:auto;display:block;pointer-events:none;';
  const wrap = (vb, body) => `<svg viewBox="${vb}" style="${sh}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

  switch (it.kind) {
    case 'sofa':
      return wrap('0 0 180 105', `
        <ellipse cx="90" cy="96" rx="76" ry="7" fill="rgba(15,23,42,0.2)"/>
        <rect x="18" y="84" width="10" height="12" rx="3" fill="#451a03"/>
        <rect x="152" y="84" width="10" height="12" rx="3" fill="#451a03"/>
        <rect x="20" y="18" width="140" height="52" rx="16" fill="${c2}"/>
        <rect x="24" y="22" width="132" height="44" rx="13" fill="${c1}"/>
        <rect x="26" y="48" width="128" height="36" rx="10" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <line x1="68" y1="48" x2="68" y2="83" stroke="${c2}" stroke-width="2" opacity="0.5"/>
        <line x1="112" y1="48" x2="112" y2="83" stroke="${c2}" stroke-width="2" opacity="0.5"/>
        <rect x="8" y="38" width="22" height="48" rx="10" fill="${c2}"/>
        <rect x="150" y="38" width="22" height="48" rx="10" fill="${c2}"/>
        <rect x="34" y="34" width="24" height="20" rx="6" fill="#fef3c7" transform="rotate(-8 46 44)"/>
        <rect x="122" y="34" width="24" height="20" rx="6" fill="#e0f2fe" transform="rotate(8 134 44)"/>
      `);
    case 'lsofa':
      return wrap('0 0 210 115', `
        <ellipse cx="105" cy="105" rx="92" ry="8" fill="rgba(15,23,42,0.2)"/>
        <rect x="14" y="20" width="182" height="46" rx="14" fill="${c2}"/>
        <rect x="18" y="24" width="174" height="38" rx="11" fill="${c1}"/>
        <rect x="14" y="52" width="182" height="36" rx="10" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <rect x="132" y="64" width="64" height="38" rx="11" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <rect x="6" y="38" width="20" height="52" rx="9" fill="${c2}"/>
        <rect x="184" y="38" width="20" height="62" rx="9" fill="${c2}"/>
        <rect x="32" y="32" width="24" height="20" rx="6" fill="#38bdf8" transform="rotate(-7 44 42)"/>
        <rect x="146" y="32" width="24" height="20" rx="6" fill="#fbbf24" transform="rotate(7 158 42)"/>
      `);
    case 'armchair':
      return wrap('0 0 120 110', `
        <ellipse cx="60" cy="100" rx="46" ry="7" fill="rgba(15,23,42,0.2)"/>
        <rect x="24" y="88" width="9" height="12" rx="3" fill="#451a03"/>
        <rect x="87" y="88" width="9" height="12" rx="3" fill="#451a03"/>
        <rect x="20" y="14" width="80" height="54" rx="18" fill="${c2}"/>
        <rect x="25" y="19" width="70" height="44" rx="14" fill="${c1}"/>
        <rect x="22" y="52" width="76" height="36" rx="11" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <rect x="10" y="42" width="18" height="46" rx="9" fill="${c2}"/>
        <rect x="92" y="42" width="18" height="46" rx="9" fill="${c2}"/>
        <rect x="44" y="34" width="32" height="20" rx="6" fill="#fef3c7"/>
      `);
    case 'coffee_table':
      return wrap('0 0 150 85', `
        <ellipse cx="75" cy="76" rx="62" ry="6" fill="rgba(15,23,42,0.18)"/>
        <rect x="22" y="40" width="9" height="36" rx="3" fill="${c2}"/>
        <rect x="119" y="40" width="9" height="36" rx="3" fill="${c2}"/>
        <rect x="28" y="56" width="94" height="7" rx="3" fill="${c2}" opacity="0.8"/>
        <polygon points="10,40 24,22 126,22 140,40" fill="${c1}"/>
        <rect x="10" y="38" width="130" height="11" rx="4" fill="${c2}"/>
        <rect x="42" y="25" width="26" height="10" rx="2" fill="#e0f2fe"/>
        <circle cx="102" cy="29" r="6" fill="#ffffff"/>
        <circle cx="102" cy="29" r="3.5" fill="#78350f"/>
      `);
    case 'tv_stand':
      return wrap('0 0 180 130', `
        <ellipse cx="90" cy="122" rx="74" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="22" y="8" width="136" height="74" rx="8" fill="#0f172a"/>
        <rect x="27" y="13" width="126" height="64" rx="4" fill="#1e293b"/>
        <polygon points="27,13 95,13 60,77 27,77" fill="rgba(56,189,248,0.18)"/>
        <rect x="82" y="82" width="16" height="10" fill="#334155"/>
        <rect x="16" y="90" width="148" height="30" rx="6" fill="${c2}"/>
        <rect x="22" y="96" width="42" height="18" rx="3" fill="rgba(255,255,255,0.15)"/>
        <rect x="69" y="96" width="42" height="18" rx="3" fill="#0f172a"/>
        <rect x="116" y="96" width="42" height="18" rx="3" fill="rgba(255,255,255,0.15)"/>
      `);
    case 'rug':
      return wrap('0 0 200 72', `
        <polygon points="24,10 176,10 194,62 6,62" fill="${c1}" stroke="${c2}" stroke-width="4"/>
        <polygon points="36,18 164,18 178,54 22,54" fill="${c2}" opacity="0.45"/>
        <polygon points="56,26 144,26 154,46 46,46" fill="${c1}" opacity="0.7"/>
      `);
    case 'round_rug':
      return wrap('0 0 180 70', `
        <ellipse cx="90" cy="36" rx="82" ry="26" fill="${c1}" stroke="${c2}" stroke-width="4"/>
        <ellipse cx="90" cy="36" rx="58" ry="18" fill="${c2}" opacity="0.5"/>
        <ellipse cx="90" cy="36" rx="30" ry="9" fill="${c1}"/>
      `);
    case 'bookshelf':
      return wrap('0 0 120 165', `
        <ellipse cx="60" cy="158" rx="50" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="12" y="8" width="96" height="148" rx="6" fill="${c1}" stroke="#451a03" stroke-width="2"/>
        <rect x="18" y="16" width="84" height="28" fill="#fef3c7" opacity="0.25"/>
        <rect x="18" y="52" width="84" height="28" fill="#fef3c7" opacity="0.25"/>
        <rect x="18" y="88" width="84" height="28" fill="#fef3c7" opacity="0.25"/>
        <rect x="18" y="124" width="84" height="24" fill="#fef3c7" opacity="0.25"/>
        <rect x="22" y="20" width="10" height="24" rx="1" fill="#ef4444"/>
        <rect x="34" y="22" width="9" height="22" rx="1" fill="#3b82f6"/>
        <rect x="45" y="19" width="11" height="25" rx="1" fill="#10b981"/>
        <rect x="58" y="23" width="8" height="21" rx="1" fill="#f59e0b"/>
        <rect x="24" y="56" width="12" height="24" rx="1" fill="#6366f1"/>
        <rect x="38" y="58" width="10" height="22" rx="1" fill="#ec4899"/>
        <rect x="74" y="55" width="12" height="25" rx="1" fill="#0ea5e9"/>
        <rect x="26" y="92" width="10" height="24" rx="1" fill="#f97316"/>
        <rect x="38" y="94" width="14" height="22" rx="1" fill="#2563eb"/>
        <rect x="70" y="96" width="24" height="20" rx="3" fill="${c2}"/>
      `);
    case 'floor_lamp':
      return wrap('0 0 80 165', `
        <ellipse cx="40" cy="156" rx="22" ry="6" fill="rgba(15,23,42,0.2)"/>
        <ellipse cx="40" cy="152" rx="18" ry="5" fill="${c2}"/>
        <rect x="37" y="50" width="6" height="102" fill="${c2}"/>
        <polygon points="20,16 60,16 70,54 10,54" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <ellipse cx="40" cy="54" rx="28" ry="6" fill="#fef08a" opacity="0.65"/>
      `);
    case 'plant':
      return wrap('0 0 100 140', `
        <ellipse cx="50" cy="132" rx="28" ry="6" fill="rgba(15,23,42,0.2)"/>
        <polygon points="28,92 72,92 65,130 35,130" fill="${c2}"/>
        <rect x="24" y="86" width="52" height="9" rx="4" fill="${c2}" stroke="rgba(0,0,0,0.15)" stroke-width="1.5"/>
        <path d="M50,88 C30,72 14,50 24,34 C38,42 46,60 50,86 Z" fill="${c1}"/>
        <path d="M50,88 C70,72 86,50 76,34 C62,42 54,60 50,86 Z" fill="${c1}"/>
        <path d="M50,88 C36,60 36,24 50,12 C64,24 64,60 50,88 Z" fill="#22c55e"/>
        <path d="M50,88 C20,82 10,64 16,54 C28,58 40,72 50,86 Z" fill="#15803d"/>
        <path d="M50,88 C80,82 90,64 84,54 C72,58 60,72 50,86 Z" fill="#15803d"/>
      `);
    case 'palm_pot':
      return wrap('0 0 130 165', `
        <ellipse cx="65" cy="156" rx="34" ry="7" fill="rgba(15,23,42,0.2)"/>
        <polygon points="40,114 90,114 82,154 48,154" fill="${c2}"/>
        <rect x="61" y="56" width="8" height="60" rx="3" fill="#78350f"/>
        <path d="M65,60 Q28,36 10,58 Q36,52 65,66 Z" fill="${c1}"/>
        <path d="M65,60 Q102,36 120,58 Q94,52 65,66 Z" fill="${c1}"/>
        <path d="M65,58 Q34,16 18,24 Q42,32 65,60 Z" fill="#22c55e"/>
        <path d="M65,58 Q96,16 112,24 Q88,32 65,60 Z" fill="#22c55e"/>
        <path d="M65,56 Q56,12 65,6 Q74,12 65,56 Z" fill="#16a34a"/>
      `);
    case 'wall_art':
      return wrap('0 0 140 100', `
        <rect x="6" y="6" width="128" height="88" rx="6" fill="#78350f" stroke="#451a03" stroke-width="2"/>
        <rect x="14" y="14" width="112" height="72" rx="3" fill="#f8fafc"/>
        <circle cx="46" cy="40" r="16" fill="${c2}"/>
        <path d="M14,86 L54,48 L82,70 L104,42 L126,86 Z" fill="${c1}"/>
      `);
    case 'fireplace':
      return wrap('0 0 160 130', `
        <ellipse cx="80" cy="123" rx="68" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="14" y="16" width="132" height="106" rx="6" fill="${c1}" stroke="#94a3b8" stroke-width="2"/>
        <rect x="6" y="10" width="148" height="14" rx="4" fill="#cbd5e1"/>
        <rect x="40" y="48" width="80" height="72" rx="8" fill="#1e293b"/>
        <path d="M80,62 C64,84 62,102 80,112 C98,102 96,84 80,62 Z" fill="${c2}"/>
        <path d="M80,78 C71,92 72,104 80,110 C88,104 89,92 80,78 Z" fill="#fde047"/>
      `);
    case 'bed':
      return wrap('0 0 200 120', `
        <ellipse cx="100" cy="112" rx="88" ry="7" fill="rgba(15,23,42,0.2)"/>
        <rect x="14" y="16" width="172" height="62" rx="12" fill="${c2}"/>
        <rect x="18" y="48" width="164" height="58" rx="10" fill="#ffffff" stroke="${c2}" stroke-width="2"/>
        <rect x="26" y="34" width="66" height="26" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="108" y="34" width="66" height="26" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="18" y="64" width="164" height="44" rx="9" fill="${c1}"/>
        <rect x="18" y="64" width="164" height="12" fill="rgba(255,255,255,0.25)"/>
      `);
    case 'desk_pc':
    case 'study_desk':
    case 'gaming_desk':
      return wrap('0 0 175 125', `
        <ellipse cx="88" cy="117" rx="74" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="18" y="58" width="12" height="58" rx="3" fill="${c1}"/>
        <rect x="145" y="58" width="12" height="58" rx="3" fill="${c1}"/>
        <rect x="118" y="62" width="32" height="48" rx="4" fill="${c1}" opacity="0.88"/>
        <rect x="10" y="52" width="155" height="12" rx="4" fill="${c1}" stroke="rgba(0,0,0,0.2)" stroke-width="1.5"/>
        <rect x="44" y="12" width="84" height="36" rx="5" fill="#0f172a"/>
        <rect x="48" y="16" width="76" height="28" rx="3" fill="${c2}"/>
        <rect x="80" y="48" width="12" height="6" fill="#475569"/>
        <rect x="54" y="54" width="46" height="4" rx="2" fill="#e2e8f0"/>
      `);
    case 'office_chair':
      return wrap('0 0 100 135', `
        <ellipse cx="50" cy="127" rx="32" ry="6" fill="rgba(15,23,42,0.2)"/>
        <line x1="50" y1="92" x2="50" y2="120" stroke="#334155" stroke-width="6"/>
        <line x1="22" y1="122" x2="78" y2="122" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
        <circle cx="24" cy="126" r="4" fill="#0f172a"/><circle cx="76" cy="126" r="4" fill="#0f172a"/>
        <rect x="24" y="12" width="52" height="62" rx="14" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <rect x="18" y="70" width="64" height="20" rx="8" fill="${c2}"/>
        <rect x="14" y="50" width="8" height="26" rx="4" fill="#334155"/>
        <rect x="78" y="50" width="8" height="26" rx="4" fill="#334155"/>
      `);
    case 'wardrobe':
      return wrap('0 0 125 170', `
        <ellipse cx="62" cy="162" rx="52" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="12" y="10" width="101" height="150" rx="7" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>
        <line x1="62" y1="12" x2="62" y2="158" stroke="${c2}" stroke-width="2.5"/>
        <rect x="52" y="76" width="5" height="20" rx="2" fill="#fef08a"/>
        <rect x="68" y="76" width="5" height="20" rx="2" fill="#fef08a"/>
      `);
    case 'vanity':
      return wrap('0 0 140 155', `
        <ellipse cx="70" cy="148" rx="54" ry="6" fill="rgba(15,23,42,0.18)"/>
        <ellipse cx="70" cy="44" rx="34" ry="34" fill="#e0f2fe" stroke="${c2}" stroke-width="5"/>
        <circle cx="48" cy="22" r="3" fill="#fef08a"/><circle cx="70" cy="12" r="3" fill="#fef08a"/><circle cx="92" cy="22" r="3" fill="#fef08a"/>
        <rect x="18" y="84" width="104" height="24" rx="6" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <rect x="24" y="108" width="9" height="40" rx="3" fill="${c2}"/>
        <rect x="107" y="108" width="9" height="40" rx="3" fill="${c2}"/>
      `);
    case 'nightstand':
      return wrap('0 0 95 110', `
        <ellipse cx="47" cy="103" rx="36" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="16" y="48" width="63" height="52" rx="6" fill="${c1}"/>
        <rect x="22" y="55" width="51" height="17" rx="3" fill="rgba(255,255,255,0.2)"/>
        <rect x="22" y="77" width="51" height="17" rx="3" fill="rgba(255,255,255,0.2)"/>
        <rect x="44" y="32" width="7" height="16" fill="#475569"/>
        <polygon points="32,12 63,12 70,34 25,34" fill="${c2}"/>
      `);
    case 'wall_clock':
      return wrap('0 0 90 90', `
        <circle cx="45" cy="45" r="38" fill="${c2}" stroke="${c1}" stroke-width="6"/>
        <line x1="45" y1="45" x2="45" y2="22" stroke="${c1}" stroke-width="4" stroke-linecap="round"/>
        <line x1="45" y1="45" x2="62" y2="45" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
        <circle cx="45" cy="45" r="4" fill="${c1}"/>
      `);
    case 'kitchen_counter':
    case 'island':
    case 'cafe_counter':
    case 'reception':
      return wrap('0 0 200 110', `
        <ellipse cx="100" cy="102" rx="88" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="12" y="34" width="176" height="66" rx="7" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <rect x="6" y="24" width="188" height="14" rx="5" fill="${c2}"/>
        <rect x="22" y="46" width="44" height="44" rx="4" fill="rgba(255,255,255,0.22)"/>
        <rect x="78" y="46" width="44" height="44" rx="4" fill="rgba(255,255,255,0.22)"/>
        <rect x="134" y="46" width="44" height="44" rx="4" fill="rgba(255,255,255,0.22)"/>
      `);
    case 'fridge':
      return wrap('0 0 105 165', `
        <ellipse cx="52" cy="158" rx="42" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="14" y="10" width="77" height="146" rx="10" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>
        <line x1="53" y1="12" x2="53" y2="154" stroke="${c2}" stroke-width="2"/>
        <rect x="44" y="54" width="4" height="32" rx="2" fill="${c2}"/>
        <rect x="58" y="54" width="4" height="32" rx="2" fill="${c2}"/>
        <rect x="20" y="42" width="18" height="28" rx="3" fill="#0f172a"/>
      `);
    case 'stove':
      return wrap('0 0 115 155', `
        <ellipse cx="57" cy="148" rx="44" ry="6" fill="rgba(15,23,42,0.2)"/>
        <polygon points="36,8 79,8 96,36 19,36" fill="${c2}"/>
        <rect x="18" y="64" width="79" height="82" rx="6" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <rect x="28" y="84" width="59" height="44" rx="5" fill="#0f172a"/>
        <circle cx="32" cy="74" r="4" fill="#e2e8f0"/><circle cx="48" cy="74" r="4" fill="#e2e8f0"/>
        <circle cx="64" cy="74" r="4" fill="#e2e8f0"/><circle cx="80" cy="74" r="4" fill="#e2e8f0"/>
      `);
    case 'dining_set':
    case 'cafe_table':
      return wrap('0 0 185 110', `
        <ellipse cx="92" cy="102" rx="76" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="14" y="44" width="26" height="54" rx="6" fill="${c2}"/>
        <rect x="145" y="44" width="26" height="54" rx="6" fill="${c2}"/>
        <rect x="46" y="52" width="9" height="48" fill="${c1}"/>
        <rect x="130" y="52" width="9" height="48" fill="${c1}"/>
        <rect x="34" y="42" width="117" height="14" rx="5" fill="${c1}" stroke="rgba(0,0,0,0.2)" stroke-width="1.5"/>
        <circle cx="92" cy="36" r="8" fill="#fde047"/>
      `);
    case 'espresso':
    case 'coffee_grinder':
    case 'pos_register':
      return wrap('0 0 100 105', `
        <ellipse cx="50" cy="98" rx="38" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="16" y="18" width="68" height="76" rx="10" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>
        <rect x="26" y="42" width="48" height="36" rx="5" fill="${c2}"/>
        <rect x="40" y="58" width="20" height="16" rx="3" fill="#ffffff"/>
        <circle cx="34" cy="30" r="4" fill="#fde047"/><circle cx="50" cy="30" r="4" fill="#38bdf8"/>
      `);
    case 'microwave':
    case 'safe_box':
      return wrap('0 0 115 95', `
        <ellipse cx="57" cy="88" rx="44" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="12" y="14" width="91" height="70" rx="8" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>
        <rect x="20" y="24" width="54" height="48" rx="4" fill="#0f172a"/>
        <circle cx="88" cy="48" r="10" fill="${c2}"/>
      `);
    case 'wall_shelf':
      return wrap('0 0 155 75', `
        <rect x="8" y="46" width="139" height="12" rx="4" fill="${c1}"/>
        <rect x="22" y="18" width="18" height="28" rx="4" fill="${c2}"/>
        <rect x="48" y="24" width="16" height="22" rx="4" fill="#ef4444"/>
        <rect x="74" y="16" width="20" height="30" rx="4" fill="#10b981"/>
        <circle cx="118" cy="34" r="12" fill="#f59e0b"/>
      `);
    case 'toolbox':
    case 'workbench':
      return wrap('0 0 140 120', `
        <ellipse cx="70" cy="112" rx="58" ry="6" fill="rgba(15,23,42,0.22)"/>
        <rect x="16" y="22" width="108" height="86" rx="7" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>
        <rect x="24" y="32" width="92" height="16" rx="3" fill="rgba(255,255,255,0.22)"/>
        <rect x="24" y="54" width="92" height="16" rx="3" fill="rgba(255,255,255,0.22)"/>
        <rect x="24" y="76" width="92" height="22" rx="3" fill="rgba(255,255,255,0.22)"/>
        <rect x="54" y="38" width="32" height="4" rx="2" fill="#e2e8f0"/>
        <rect x="54" y="60" width="32" height="4" rx="2" fill="#e2e8f0"/>
      `);
    case 'ev_charger':
      return wrap('0 0 90 125', `
        <rect x="18" y="12" width="54" height="86" rx="12" fill="${c2}" stroke="${c1}" stroke-width="3"/>
        <rect x="28" y="26" width="34" height="24" rx="4" fill="${c1}"/>
        <path d="M47,30 L40,40 L46,40 L43,48 L52,37 L46,37 Z" fill="#fef08a"/>
        <path d="M72,56 Q86,78 70,104" fill="none" stroke="${c1}" stroke-width="5" stroke-linecap="round"/>
      `);
    case 'tire_rack':
      return wrap('0 0 130 120', `
        <ellipse cx="65" cy="112" rx="52" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="14" y="18" width="102" height="90" rx="6" fill="none" stroke="${c2}" stroke-width="6"/>
        <circle cx="44" cy="48" r="20" fill="${c1}"/><circle cx="44" cy="48" r="9" fill="${c2}"/>
        <circle cx="86" cy="48" r="20" fill="${c1}"/><circle cx="86" cy="48" r="9" fill="${c2}"/>
        <circle cx="44" cy="88" r="18" fill="${c1}"/><circle cx="44" cy="88" r="8" fill="${c2}"/>
        <circle cx="86" cy="88" r="18" fill="${c1}"/><circle cx="86" cy="88" r="8" fill="${c2}"/>
      `);
    case 'bicycle':
      return wrap('0 0 160 105', `
        <ellipse cx="80" cy="96" rx="64" ry="6" fill="rgba(15,23,42,0.18)"/>
        <circle cx="38" cy="70" r="24" fill="none" stroke="${c2}" stroke-width="6"/>
        <circle cx="122" cy="70" r="24" fill="none" stroke="${c2}" stroke-width="6"/>
        <path d="M38,70 L72,40 L108,40 L122,70 M72,40 L82,70 L38,70 M108,40 L114,24 L126,24" fill="none" stroke="${c1}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="60" y1="36" x2="78" y2="36" stroke="${c2}" stroke-width="6" stroke-linecap="round"/>
      `);
    case 'car_washer':
      return wrap('0 0 95 120', `
        <ellipse cx="47" cy="112" rx="34" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="24" y="30" width="47" height="68" rx="12" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>
        <rect x="34" y="14" width="27" height="18" rx="5" fill="${c2}"/>
        <circle cx="28" cy="98" r="10" fill="${c2}"/><circle cx="67" cy="98" r="10" fill="${c2}"/>
        <rect x="34" y="44" width="27" height="22" rx="4" fill="${c2}"/>
      `);
    case 'exec_desk':
    case 'conf_table':
      return wrap('0 0 210 105', `
        <ellipse cx="105" cy="96" rx="92" ry="7" fill="rgba(15,23,42,0.22)"/>
        <rect x="16" y="34" width="178" height="60" rx="6" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <rect x="8" y="24" width="194" height="14" rx="5" fill="${c2}"/>
        <rect x="64" y="46" width="82" height="36" rx="4" fill="rgba(255,255,255,0.12)"/>
        <rect x="88" y="12" width="34" height="14" rx="3" fill="#0f172a"/>
      `);
    case 'plaque':
    case 'plaque_med':
    case 'plaque_law':
      return wrap('0 0 170 76', `
        <rect x="6" y="6" width="158" height="64" rx="12" fill="${c1}" stroke="${c2}" stroke-width="4"/>
        <rect x="14" y="14" width="142" height="48" rx="8" fill="rgba(255,255,255,0.12)"/>
        <text x="85" y="46" text-anchor="middle" fill="#ffffff" font-family="Vazirmatn,sans-serif" font-weight="800" font-size="18">${lbl || 'OFFICE'}</text>
      `);
    case 'med_cabinet':
      return wrap('0 0 125 160', `
        <ellipse cx="62" cy="152" rx="48" ry="6" fill="rgba(15,23,42,0.18)"/>
        <rect x="14" y="10" width="97" height="140" rx="8" fill="${c1}" stroke="${c2}" stroke-width="3"/>
        <rect x="24" y="22" width="77" height="62" rx="5" fill="#e0f2fe"/>
        <rect x="57" y="36" width="11" height="34" rx="2" fill="#ef4444"/>
        <rect x="46" y="47" width="33" height="11" rx="2" fill="#ef4444"/>
        <rect x="24" y="96" width="77" height="42" rx="4" fill="${c2}" opacity="0.25"/>
      `);
    case 'law_shelf':
      return wrap('0 0 130 160', `
        <ellipse cx="65" cy="152" rx="50" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="14" y="10" width="102" height="140" rx="7" fill="${c1}" stroke="#451a03" stroke-width="2.5"/>
        <line x1="65" y1="24" x2="65" y2="54" stroke="${c2}" stroke-width="4"/>
        <line x1="40" y1="32" x2="90" y2="32" stroke="${c2}" stroke-width="3"/>
        <circle cx="40" cy="44" r="8" fill="${c2}"/><circle cx="90" cy="44" r="8" fill="${c2}"/>
        <rect x="24" y="70" width="82" height="24" rx="3" fill="#991b1b"/>
        <rect x="24" y="102" width="82" height="24" rx="3" fill="#1e3a8a"/>
      `);
    case 'arch_desk':
      return wrap('0 0 165 125', `
        <ellipse cx="82" cy="117" rx="68" ry="6" fill="rgba(15,23,42,0.2)"/>
        <line x1="28" y1="60" x2="20" y2="114" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
        <line x1="137" y1="60" x2="145" y2="114" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
        <polygon points="16,58 34,20 148,20 156,58" fill="#f8fafc" stroke="${c1}" stroke-width="3"/>
        <rect x="44" y="28" width="80" height="24" rx="2" fill="${c2}" opacity="0.5"/>
        <line x1="50" y1="40" x2="118" y2="40" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 3"/>
      `);
    case 'server_rack':
      return wrap('0 0 105 165', `
        <ellipse cx="52" cy="158" rx="40" ry="6" fill="rgba(15,23,42,0.25)"/>
        <rect x="16" y="10" width="73" height="146" rx="8" fill="${c1}" stroke="#334155" stroke-width="2.5"/>
        <rect x="24" y="22" width="57" height="22" rx="3" fill="#1e293b"/>
        <rect x="24" y="52" width="57" height="22" rx="3" fill="#1e293b"/>
        <rect x="24" y="82" width="57" height="22" rx="3" fill="#1e293b"/>
        <rect x="24" y="112" width="57" height="22" rx="3" fill="#1e293b"/>
        <circle cx="34" cy="33" r="3" fill="${c2}"/><circle cx="44" cy="33" r="3" fill="#38bdf8"/>
        <circle cx="34" cy="63" r="3" fill="${c2}"/><circle cx="44" cy="63" r="3" fill="${c2}"/>
        <circle cx="34" cy="93" r="3" fill="#38bdf8"/><circle cx="44" cy="93" r="3" fill="${c2}"/>
      `);
    case 'wall_screen':
    case 'whiteboard':
      return wrap('0 0 190 110', `
        <rect x="8" y="8" width="174" height="94" rx="8" fill="${c1}" stroke="${c2}" stroke-width="4"/>
        <rect x="18" y="18" width="154" height="74" rx="4" fill="${c2}" opacity="0.22"/>
        <polyline points="28,76 62,54 96,64 134,34 160,42" fill="none" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
      `);
    case 'water_cooler':
    case 'purifier':
      return wrap('0 0 85 150', `
        <ellipse cx="42" cy="142" rx="28" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="24" y="12" width="37" height="44" rx="12" fill="${c2}" opacity="0.75"/>
        <rect x="18" y="54" width="49" height="86" rx="7" fill="${c1}" stroke="#94a3b8" stroke-width="2"/>
        <rect x="28" y="68" width="29" height="22" rx="3" fill="#1e293b"/>
      `);
    case 'stand_rack':
    case 'podium':
      return wrap('0 0 100 145', `
        <ellipse cx="50" cy="138" rx="34" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="20" y="124" width="60" height="12" rx="4" fill="${c2}"/>
        <rect x="34" y="42" width="32" height="84" rx="4" fill="${c1}"/>
        <polygon points="14,34 86,34 78,48 22,48" fill="${c2}"/>
      `);
    case 'speaker_tower':
      return wrap('0 0 80 155', `
        <ellipse cx="40" cy="148" rx="26" ry="5" fill="rgba(15,23,42,0.22)"/>
        <rect x="16" y="12" width="48" height="134" rx="8" fill="${c1}" stroke="${c2}" stroke-width="2"/>
        <circle cx="40" cy="44" r="14" fill="#334155" stroke="${c2}" stroke-width="2"/>
        <circle cx="40" cy="88" r="16" fill="#334155" stroke="${c2}" stroke-width="2"/>
        <circle cx="40" cy="126" r="9" fill="#334155"/>
      `);
    case 'trophy_case':
      return wrap('0 0 120 160', `
        <ellipse cx="60" cy="152" rx="46" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="14" y="10" width="92" height="140" rx="8" fill="${c2}" stroke="#451a03" stroke-width="2"/>
        <rect x="22" y="18" width="76" height="106" rx="4" fill="#e0f2fe" opacity="0.35"/>
        <circle cx="44" cy="48" r="11" fill="${c1}"/><circle cx="76" cy="48" r="11" fill="#fde047"/>
        <circle cx="60" cy="92" r="14" fill="${c1}"/>
      `);
    case 'round_table':
      return wrap('0 0 150 100', `
        <ellipse cx="75" cy="92" rx="54" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="68" y="42" width="14" height="48" fill="${c2}"/>
        <ellipse cx="75" cy="90" rx="30" ry="7" fill="${c2}"/>
        <ellipse cx="75" cy="36" rx="64" ry="22" fill="${c1}" stroke="rgba(0,0,0,0.18)" stroke-width="2"/>
      `);
    case 'gramophone':
      return wrap('0 0 110 130', `
        <ellipse cx="55" cy="122" rx="38" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="22" y="80" width="66" height="40" rx="6" fill="${c2}"/>
        <ellipse cx="55" cy="78" rx="28" ry="7" fill="#0f172a"/>
        <path d="M55,76 Q62,48 86,28 C98,20 104,48 82,58 Z" fill="${c1}"/>
      `);
    case 'globe':
      return wrap('0 0 95 125', `
        <ellipse cx="47" cy="118" rx="30" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="30" y="104" width="35" height="12" rx="5" fill="${c2}"/>
        <rect x="44" y="88" width="7" height="18" fill="${c2}"/>
        <circle cx="47" cy="48" r="32" fill="${c1}"/>
        <path d="M28,36 Q42,26 56,38 Q48,54 34,58 Z" fill="#22c55e"/>
        <path d="M54,48 Q68,46 74,60 Q60,68 50,62 Z" fill="#16a34a"/>
        <path d="M47,12 A36,36 0 0,1 47,84" fill="none" stroke="${c2}" stroke-width="5"/>
      `);
    case 'grandfather_clock':
      return wrap('0 0 90 175', `
        <ellipse cx="45" cy="168" rx="32" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="18" y="14" width="54" height="152" rx="10" fill="${c1}" stroke="#451a03" stroke-width="2"/>
        <circle cx="45" cy="46" r="18" fill="#fef3c7" stroke="${c2}" stroke-width="3"/>
        <line x1="45" y1="46" x2="45" y2="34" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="45" y1="46" x2="55" y2="46" stroke="#0f172a" stroke-width="2"/>
        <rect x="30" y="76" width="30" height="68" rx="4" fill="#451a03"/>
        <line x1="45" y1="80" x2="45" y2="128" stroke="${c2}" stroke-width="3"/>
        <circle cx="45" cy="130" r="8" fill="${c2}"/>
      `);
    case 'pastry_case':
      return wrap('0 0 170 115', `
        <ellipse cx="85" cy="107" rx="74" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="14" y="64" width="142" height="42" rx="6" fill="#78350f"/>
        <polygon points="14,64 26,18 144,18 156,64" fill="${c2}" opacity="0.72" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="52" cy="52" r="10" fill="${c1}"/><circle cx="85" cy="52" r="10" fill="#ec4899"/><circle cx="118" cy="52" r="10" fill="#a855f7"/>
      `);
    case 'patio_umbrella':
      return wrap('0 0 165 155', `
        <ellipse cx="82" cy="147" rx="52" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="79" y="42" width="6" height="104" fill="#475569"/>
        <ellipse cx="82" cy="112" rx="44" ry="12" fill="#92400e"/>
        <path d="M12,52 Q82,2 152,52 Z" fill="${c1}"/>
        <path d="M46,52 Q82,6 118,52 Z" fill="${c2}"/>
      `);
    case 'swing_chair':
    case 'garden_swing':
      return wrap('0 0 135 155', `
        <ellipse cx="67" cy="148" rx="46" ry="6" fill="rgba(15,23,42,0.2)"/>
        <path d="M30,144 L50,16 L85,16 L105,144" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="67" cy="86" rx="34" ry="42" fill="${c1}" stroke="${c2}" stroke-width="3"/>
        <ellipse cx="67" cy="96" rx="24" ry="18" fill="${c2}"/>
      `);
    case 'flowerbox':
      return wrap('0 0 150 80', `
        <ellipse cx="75" cy="73" rx="64" ry="5" fill="rgba(15,23,42,0.18)"/>
        <rect x="14" y="40" width="122" height="32" rx="6" fill="${c2}"/>
        <circle cx="36" cy="32" r="14" fill="#16a34a"/><circle cx="75" cy="28" r="16" fill="#22c55e"/><circle cx="114" cy="32" r="14" fill="#16a34a"/>
        <circle cx="38" cy="26" r="6" fill="${c1}"/><circle cx="75" cy="22" r="7" fill="#fde047"/><circle cx="112" cy="28" r="6" fill="${c1}"/>
      `);
    case 'patio_heater':
      return wrap('0 0 90 165', `
        <ellipse cx="45" cy="158" rx="26" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="30" y="102" width="30" height="54" rx="8" fill="${c1}"/>
        <rect x="42" y="34" width="6" height="70" fill="${c1}"/>
        <rect x="33" y="26" width="24" height="22" rx="4" fill="${c2}"/>
        <polygon points="10,24 80,24 68,14 22,14" fill="${c1}"/>
      `);
    case 'bench':
      return wrap('0 0 165 95', `
        <ellipse cx="82" cy="88" rx="68" ry="5" fill="rgba(15,23,42,0.2)"/>
        <rect x="24" y="54" width="8" height="34" fill="${c2}"/><rect x="133" y="54" width="8" height="34" fill="${c2}"/>
        <rect x="14" y="22" width="137" height="12" rx="4" fill="${c1}"/>
        <rect x="14" y="38" width="137" height="12" rx="4" fill="${c1}"/>
        <rect x="10" y="54" width="145" height="14" rx="5" fill="${c1}" stroke="${c2}" stroke-width="1.5"/>
      `);
    case 'string_lights':
      return wrap('0 0 210 55', `
        <path d="M6,12 Q55,42 105,16 Q155,42 204,12" fill="none" stroke="#334155" stroke-width="3"/>
        <circle cx="32" cy="26" r="7" fill="${c1}"/><circle cx="68" cy="28" r="7" fill="${c2}"/>
        <circle cx="105" cy="18" r="7" fill="${c1}"/><circle cx="142" cy="28" r="7" fill="${c2}"/><circle cx="178" cy="26" r="7" fill="${c1}"/>
      `);
    case 'piano':
      return wrap('0 0 175 130', `
        <ellipse cx="88" cy="122" rx="74" ry="6" fill="rgba(15,23,42,0.25)"/>
        <rect x="26" y="76" width="8" height="44" fill="${c1}"/><rect x="140" y="76" width="8" height="44" fill="${c1}"/>
        <path d="M20,62 C20,24 92,12 146,36 C164,44 162,76 154,82 L20,82 Z" fill="${c1}"/>
        <rect x="24" y="62" width="102" height="14" rx="2" fill="${c2}"/>
        <rect x="32" y="62" width="6" height="8" fill="#0f172a"/><rect x="44" y="62" width="6" height="8" fill="#0f172a"/>
        <rect x="64" y="62" width="6" height="8" fill="#0f172a"/><rect x="76" y="62" width="6" height="8" fill="#0f172a"/>
        <rect x="96" y="62" width="6" height="8" fill="#0f172a"/>
      `);
    case 'billiard':
      return wrap('0 0 195 110', `
        <ellipse cx="97" cy="102" rx="84" ry="6" fill="rgba(15,23,42,0.22)"/>
        <rect x="24" y="62" width="12" height="38" rx="3" fill="${c2}"/><rect x="159" y="62" width="12" height="38" rx="3" fill="${c2}"/>
        <polygon points="14,56 32,26 163,26 181,56" fill="${c1}" stroke="${c2}" stroke-width="8"/>
        <rect x="14" y="54" width="167" height="16" rx="4" fill="${c2}"/>
        <circle cx="72" cy="40" r="4" fill="#ffffff"/><circle cx="118" cy="36" r="4" fill="#ef4444"/><circle cx="126" cy="42" r="4" fill="#fde047"/>
      `);
    case 'aquarium':
      return wrap('0 0 170 130', `
        <ellipse cx="85" cy="122" rx="70" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="16" y="76" width="138" height="44" rx="6" fill="#1e293b"/>
        <rect x="18" y="14" width="134" height="64" rx="6" fill="${c1}" stroke="#0f172a" stroke-width="4"/>
        <rect x="24" y="20" width="122" height="52" rx="3" fill="${c2}" opacity="0.55"/>
        <ellipse cx="62" cy="44" rx="10" ry="5" fill="#f97316"/><ellipse cx="112" cy="52" rx="9" ry="5" fill="#fde047"/>
        <circle cx="88" cy="32" r="3" fill="#ffffff"/><circle cx="92" cy="24" r="2" fill="#ffffff"/>
      `);
    case 'chandelier':
      return wrap('0 0 140 100', `
        <line x1="70" y1="4" x2="70" y2="44" stroke="${c2}" stroke-width="4"/>
        <path d="M24,52 Q70,76 116,52" fill="none" stroke="${c2}" stroke-width="4"/>
        <circle cx="24" cy="48" r="9" fill="${c1}"/><circle cx="70" cy="60" r="11" fill="${c1}"/><circle cx="116" cy="48" r="9" fill="${c1}"/>
        <circle cx="48" cy="58" r="7" fill="#ffffff"/><circle cx="92" cy="58" r="7" fill="#ffffff"/>
      `);
    case 'sun_lounger':
      return wrap('0 0 175 90', `
        <ellipse cx="88" cy="82" rx="74" ry="6" fill="rgba(15,23,42,0.18)"/>
        <rect x="20" y="54" width="135" height="16" rx="6" fill="${c2}"/>
        <path d="M24,54 L46,24 L62,28 L44,56 Z" fill="${c1}"/>
        <rect x="44" y="44" width="108" height="14" rx="6" fill="${c1}"/>
        <rect x="28" y="68" width="8" height="14" fill="#94a3b8"/><rect x="138" y="68" width="8" height="14" fill="#94a3b8"/>
      `);
    case 'flamingo':
      return wrap('0 0 120 110', `
        <ellipse cx="60" cy="96" rx="44" ry="8" fill="rgba(2,132,199,0.28)"/>
        <ellipse cx="60" cy="76" rx="42" ry="20" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>
        <ellipse cx="60" cy="74" rx="20" ry="8" fill="#e0f2fe"/>
        <path d="M88,68 Q104,34 86,20 Q74,16 74,28" fill="none" stroke="${c1}" stroke-width="12" stroke-linecap="round"/>
        <polygon points="72,26 60,30 72,34" fill="#0f172a"/>
      `);
    case 'fountain':
      return wrap('0 0 140 125', `
        <ellipse cx="70" cy="116" rx="56" ry="7" fill="rgba(15,23,42,0.2)"/>
        <ellipse cx="70" cy="98" rx="54" ry="18" fill="${c1}" stroke="#64748b" stroke-width="3"/>
        <ellipse cx="70" cy="94" rx="44" ry="12" fill="${c2}"/>
        <rect x="62" y="52" width="16" height="44" fill="${c1}"/>
        <ellipse cx="70" cy="54" rx="26" ry="8" fill="${c1}"/>
        <path d="M70,48 Q52,20 42,68 M70,48 Q88,20 98,68" fill="none" stroke="#bae6fd" stroke-width="4" stroke-linecap="round"/>
      `);
    case 'popcorn':
      return wrap('0 0 105 150', `
        <ellipse cx="52" cy="142" rx="38" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="20" y="76" width="65" height="62" rx="6" fill="${c1}"/>
        <rect x="22" y="20" width="61" height="56" rx="4" fill="#e0f2fe" stroke="${c1}" stroke-width="4"/>
        <circle cx="40" cy="64" r="7" fill="${c2}"/><circle cx="52" cy="60" r="8" fill="${c2}"/><circle cx="64" cy="64" r="7" fill="${c2}"/>
        <rect x="16" y="10" width="73" height="14" rx="5" fill="${c1}"/>
      `);
    case 'gazebo':
      return wrap('0 0 210 165', `
        <ellipse cx="105" cy="156" rx="92" ry="7" fill="rgba(15,23,42,0.2)"/>
        <rect x="24" y="64" width="12" height="90" fill="${c1}"/>
        <rect x="174" y="64" width="12" height="90" fill="${c1}"/>
        <rect x="20" y="142" width="170" height="12" rx="4" fill="${c1}"/>
        <polygon points="8,66 105,12 202,66" fill="${c1}" stroke="#451a03" stroke-width="3"/>
        <rect x="36" y="66" width="138" height="14" fill="${c2}" opacity="0.65"/>
      `);
    case 'bbq_grill':
      return wrap('0 0 130 135', `
        <ellipse cx="65" cy="126" rx="48" ry="6" fill="rgba(15,23,42,0.2)"/>
        <rect x="22" y="66" width="86" height="58" rx="6" fill="${c1}"/>
        <path d="M26,66 A39,34 0 0,1 104,66 Z" fill="#1e293b"/>
        <rect x="34" y="62" width="62" height="8" rx="2" fill="${c2}"/>
        <rect x="50" y="40" width="30" height="5" rx="2" fill="#e2e8f0"/>
      `);
    case 'firepit':
      return wrap('0 0 140 105', `
        <ellipse cx="70" cy="96" rx="56" ry="7" fill="rgba(15,23,42,0.22)"/>
        <ellipse cx="70" cy="76" rx="52" ry="20" fill="${c1}" stroke="#334155" stroke-width="3"/>
        <ellipse cx="70" cy="72" rx="38" ry="12" fill="#1e293b"/>
        <path d="M70,22 C48,50 48,72 70,80 C92,72 92,50 70,22 Z" fill="${c2}"/>
        <path d="M70,42 C58,58 60,72 70,78 C80,72 82,58 70,42 Z" fill="#fde047"/>
      `);
    default:
      return wrap('0 0 120 100', `
        <rect x="14" y="16" width="92" height="68" rx="12" fill="${c1}" stroke="${c2}" stroke-width="3"/>
      `);
  }
};
