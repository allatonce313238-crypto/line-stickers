'use strict';
const QS=[
'ใครน่าจะลืมของไว้ที่ที่พักมากสุด','ใครน่าจะหลับก่อนเที่ยงคืนวันข้ามปี','ใครน่าจะตื่นสายสุดพรุ่งนี้','ใครน่าจะหลงทางทั้งที่เปิดแผนที่อยู่','ใครน่าจะกินของหมดก่อนเพื่อนทุกคน',
'ใครน่าจะร้องคาราโอเกะเพี้ยนแต่มั่นใจสุด','ใครน่าจะทำของหายในทริปนี้','ใครน่าจะอ่านแชทแล้วไม่ตอบนานสุด','ใครน่าจะร้องไห้ก่อนตอนดูหนังเศร้า','ใครน่าจะรอดสุดในหนังซอมบี้',
'ใครน่าจะไปสายสุดเวลานัด','ใครน่าจะถ่ายรูปอาหารก่อนกินทุกมื้อ','ใครน่าจะสนุกจนลืมเวลาก่อนใคร','ใครน่าจะพูดมากสุดในวง','ใครน่าจะเงียบสุดแต่ลึกลับสุด',
'ใครน่าจะเป็นผู้นำทีมถ้าติดเกาะร้าง','ใครน่าจะทำอาหารไหม้สุด','ใครน่าจะหลับกลางวงเกม','ใครน่าจะเล่นมือถือตอนคนอื่นกำลังคุย','ใครน่าจะกลัวผีสุด',
'ใครน่าจะใช้เวลาเตรียมตัวออกจากห้องนานสุด','ใครน่าจะเล่นเกมจริงจังเกินเหตุ','ใครน่าจะชนะถ้าแข่งกินเผ็ด','ใครน่าจะโกหกเก่งสุดตอนเล่นเกม','ใครน่าจะเป็นตัวตลกประจำกลุ่ม',
'ใครน่าจะเป็นคนจัดทริปครั้งต่อไป','ใครน่าจะขนของมาเยอะเกินจำเป็นสุด','ใครน่าจะนอนกรน','ใครน่าจะตั้งนาฬิกาปลุกไว้ 10 อัน','ใครน่าจะติดเกมมือถือสุด',
'ใครน่าจะเป็นคนแรกที่ขอกลับบ้าน','ใครน่าจะลุกมาเต้นเป็นคนแรกถ้าเพลงเข้า','ใครน่าจะจำมุกเก่าๆ ในกลุ่มได้ดีสุด','ใครน่าจะสั่งอาหารเพิ่มรอบที่สาม','ใครน่าจะเป็นเจ้าบ้านที่ดีที่สุด',
'ใครน่าจะส่งสติกเกอร์ตลกสุดในไลน์','ใครน่าจะลืมคำปฏิญาณปีใหม่ของตัวเองก่อนใคร','ใครน่าจะทำตามคำปฏิญาณปีใหม่สำเร็จ','ใครน่าจะรอดถ้าห้ามเล่นมือถือทั้งวัน','ใครน่าจะเรียกชื่อเพื่อนผิดก่อนใคร'
];
const DARES=[
'ทำท่าเต้นต้อนรับปีใหม่ 10 วินาที','เล่าความลับเบาๆ ของตัวเอง 1 เรื่อง','เลียนเสียงสัตว์ที่เพื่อนเลือก','พูดทุกอย่างด้วยเสียงหุ่นยนต์ไปอีก 3 ประโยค','ร้องท่อนที่เพื่อนเลือกด้วยเสียงโอเปร่า',
'ชมเพื่อนทุกคนคนละ 1 ประโยคแบบเว่อร์ๆ','ทำหน้าตลกให้เพื่อนถ่ายรูปไว้ 1 รูป','พูดคำว่า สวัสดีปีใหม่ ให้ได้มากภาษาที่สุดใน 15 วินาที','เล่าเรื่องน่าอายที่สุดที่เคยเกิดตอนเดินทาง','เลียนแบบเพื่อนคนหนึ่งให้คนอื่นทาย',
'พูดด้วยน้ำเสียงผู้ประกาศข่าวไปอีก 2 นาที','อวดสกิลพิเศษที่ไม่มีใครรู้','ขายแก้วน้ำใกล้ตัวแบบพิธีกรทีวีช้อปปิ้ง 20 วินาที','ห้ามพูดคำว่า ไม่ จนจบรอบถัดไป','เล่ามุกตลก 1 มุก ถ้าไม่มีใครขำต้องเล่นอีก 1 มุก',
'ทำท่าโยคะที่เพื่อนสั่ง 15 วินาที','ตอบทุกอย่างด้วยเสียงสูงจนจบรอบถัดไป','เล่าเรื่องหลอนสั้นๆ 30 วินาที','สัมภาษณ์เพื่อนข้างๆ แบบพิธีกรทอล์กโชว์ 3 คำถาม','เดินสโลว์โมชั่นไปหยิบน้ำให้เพื่อนทุกคน',
'ให้เพื่อนตั้งชื่อเล่นใหม่ให้ แล้วใช้ชื่อนั้นแนะนำตัวจนจบรอบถัดไป','อวยพรปีใหม่ให้เพื่อนทุกคนแบบกวีคนละ 1 ประโยค','ร้องเพลงวันเกิดให้เพื่อนที่นั่งตรงข้าม','แสดงละครใบ้ 1 อาชีพให้เพื่อนทาย','ปรบมือให้เพื่อนทุกคนอย่างเว่อร์ๆ 10 วินาที',
'ถ่ายเซลฟี่กับเพื่อนที่ยิ้มยากที่สุดในวง','เลียนเสียงโฆษณาที่เพื่อนเลือก','ให้เพื่อนทุกคนบอกจุดเด่นของคุณคนละ 1 ข้อ','พูดชื่อเพื่อนทุกคนย้อนหลังจากคนสุดท้ายถึงคนแรก','บอกสิ่งที่ภูมิใจที่สุดในปีนี้ 1 เรื่อง'
];
// รายการ: [ชื่อไทย, ชื่อต้นฉบับ, ที่มา]
const CATS=[
{id:'shonen',name:'อนิเมะโชเน็น',emo:'🔥',c:'#ff7a45',items:[
['นารูโตะ อุซึมากิ','Naruto Uzumaki','Naruto'],['ซาสึเกะ อุจิวะ','Sasuke Uchiha','Naruto'],['มังกี้ ดี. ลูฟี่','Monkey D. Luffy','One Piece'],['โรโรโนอา โซโล','Roronoa Zoro','One Piece'],['ซน โกคู','Son Goku','Dragon Ball'],
['เบจีตะ','Vegeta','Dragon Ball'],['อิจิโกะ คุโรซากิ','Ichigo Kurosaki','Bleach'],['เอเรน เยเกอร์','Eren Yeager','Attack on Titan'],['ลีวาย อัคเคอร์แมน','Levi Ackerman','Attack on Titan'],['อิซุคุ มิโดริยะ','Izuku Midoriya','My Hero Academia'],
['คัตสึกิ บากูโก','Katsuki Bakugo','My Hero Academia'],['กอน ฟรีคส์','Gon Freecss','Hunter x Hunter'],['คิรัว โซลดิก','Killua Zoldyck','Hunter x Hunter'],['ยูจิ อิตาโดริ','Yuji Itadori','Jujutsu Kaisen'],['โกโจ ซาโตรุ','Satoru Gojo','Jujutsu Kaisen']]},
{id:'kny',name:'ดาบพิฆาตอสูร',emo:'🗡️',c:'#3fd0c9',items:[
['คามาโดะ ทันจิโร่','Tanjiro Kamado','Demon Slayer'],['คามาโดะ เนซึโกะ','Nezuko Kamado','Demon Slayer'],['อากาสึมะ เซนิตสึ','Zenitsu Agatsuma','Demon Slayer'],['ฮาชิบิระ อิโนสุเกะ','Inosuke Hashibira','Demon Slayer'],['โทมิโอกะ กิยู','Giyu Tomioka','Demon Slayer'],
['โคโจ ชิโนบุ','Shinobu Kocho','Demon Slayer'],['เรนโงคุ เคียวจูโร่','Kyojuro Rengoku','Demon Slayer'],['อุซุย เทนเก็น','Tengen Uzui','Demon Slayer'],['คันโรจิ มิตสึริ','Mitsuri Kanroji','Demon Slayer'],['โทคิโตะ มุอิจิโร่','Muichiro Tokito','Demon Slayer'],
['ฮิเมะจิมะ เกียวเมย์','Gyomei Himejima','Demon Slayer'],['อิงุโระ โอบานาอิ','Obanai Iguro','Demon Slayer'],['ชินาซึงาวะ ซาเนมิ','Sanemi Shinazugawa','Demon Slayer'],['คิบุตสึจิ มุซัน','Muzan Kibutsuji','Demon Slayer'],['อากาซะ','Akaza','Demon Slayer']]},
{id:'conan',name:'ยอดนักสืบจิ๋วโคนัน',emo:'🔍',c:'#5b8cff',items:[
['เอโดงาวะ โคนัน','Conan Edogawa','Detective Conan'],['คุโด้ ชินอิจิ','Shinichi Kudo','Detective Conan'],['โมริ รัน','Ran Mouri','Detective Conan'],['โมริ โคโกโร่','Kogoro Mouri','Detective Conan'],['ไฮบาระ ไอ','Ai Haibara','Detective Conan'],
['ดร.อากาสะ','Dr. Agasa','Detective Conan'],['จอมโจรคิด','Kaito Kid','Detective Conan'],['ฮัตโตริ เฮย์จิ','Heiji Hattori','Detective Conan'],['โทยามะ คาซึฮะ','Kazuha Toyama','Detective Conan'],['อามุโร่ โทรุ','Toru Amuro','Detective Conan'],
['อาคาอิ ชูอิจิ','Shuichi Akai','Detective Conan'],['จิน','Gin','Detective Conan'],['วอดก้า','Vodka','Detective Conan'],['ซาโตะ มิวาโกะ','Miwako Sato','Detective Conan'],['โยชิดะ อายูมิ','Ayumi Yoshida','Detective Conan']]},
{id:'poke',name:'โปเกมอน',emo:'⚡',c:'#ffd23f',items:[
['พิคาชู','Pikachu','Pokémon'],['ฟุชิงิดาเนะ','Bulbasaur','Pokémon'],['ฮิโตคาเงะ','Charmander','Pokémon'],['เซนิงาเมะ','Squirtle','Pokémon'],['อีวุย','Eevee','Pokémon'],
['คาบิกอน','Snorlax','Pokémon'],['มิวทู','Mewtwo','Pokémon'],['ลูคาริโอ','Lucario','Pokémon'],['ลิซาร์ดอน','Charizard','Pokémon'],['เก็งการ์','Gengar','Pokémon'],
['โคดัก','Psyduck','Pokémon'],['พูริน','Jigglypuff','Pokémon'],['เนียส','Meowth','Pokémon'],['ไรชู','Raichu','Pokémon'],['ไคริว','Dragonite','Pokémon']]},
{id:'marvel',name:'มาร์เวล',emo:'🦸',c:'#e23636',items:[
['ไอรอนแมน','Iron Man','Marvel'],['กัปตันอเมริกา','Captain America','Marvel'],['ธอร์','Thor','Marvel'],['ฮัลค์','Hulk','Marvel'],['แบล็ควิโดว์','Black Widow','Marvel'],
['ฮอว์คอาย','Hawkeye','Marvel'],['สไปเดอร์แมน','Spider-Man','Marvel'],['แบล็กแพนเธอร์','Black Panther','Marvel'],['ด็อกเตอร์สเตรนจ์','Doctor Strange','Marvel'],['แอนท์แมน','Ant-Man','Marvel'],
['กัปตันมาร์เวล','Captain Marvel','Marvel'],['ธานอส','Thanos','Marvel'],['โลกิ','Loki','Marvel'],['เวนอม','Venom','Marvel'],['เดดพูล','Deadpool','Marvel']]},
{id:'dc',name:'DC',emo:'🦇',c:'#3b6df0',items:[
['แบทแมน','Batman','DC'],['ซูเปอร์แมน','Superman','DC'],['วันเดอร์วูแมน','Wonder Woman','DC'],['เดอะ แฟลช','The Flash','DC'],['อควาแมน','Aquaman','DC'],
['กรีน แลนเทิร์น','Green Lantern','DC'],['โจ๊กเกอร์','Joker','DC'],['ฮาร์ลีย์ ควินน์','Harley Quinn','DC'],['แคทวูแมน','Catwoman','DC'],['โรบิน','Robin','DC'],
['ไซบอร์ก','Cyborg','DC'],['เล็กซ์ ลูเธอร์','Lex Luthor','DC'],['ดาร์กไซด์','Darkseid','DC'],['ซูเปอร์เกิร์ล','Supergirl','DC'],['แบทเกิร์ล','Batgirl','DC']]},
{id:'holly',name:'ตัวละครหนังฮอลลีวูด',emo:'🎬',c:'#c9a227',items:[
['แจ็ค สแปร์โรว์','Jack Sparrow','Pirates of the Caribbean'],['ดาร์ธ เวเดอร์','Darth Vader','Star Wars'],['โยดา','Yoda','Star Wars'],['ฮาน โซโล','Han Solo','Star Wars'],['เจมส์ บอนด์','James Bond','007'],
['อินเดียนา โจนส์','Indiana Jones','Indiana Jones'],['ร็อกกี้ บัลบัว','Rocky Balboa','Rocky'],['ฟอร์เรสต์ กัมพ์','Forrest Gump','Forrest Gump'],['เทอร์มิเนเตอร์','The Terminator','Terminator'],['จอห์น วิก','John Wick','John Wick'],
['นีโอ','Neo','The Matrix'],['แกนดัล์ฟ','Gandalf','The Lord of the Rings'],['โฟรโด้ แบ๊กกินส์','Frodo Baggins','The Lord of the Rings'],['กอลลัม','Gollum','The Lord of the Rings'],['อี.ที.','E.T.','E.T.']]},
{id:'game',name:'ตัวละครเกม',emo:'🎮',c:'#4be0a0',items:[
['มาริโอ','Mario','Super Mario'],['ลุยจิ','Luigi','Super Mario'],['เจ้าหญิงพีช','Princess Peach','Super Mario'],['บาวเซอร์','Bowser','Super Mario'],['ลิงก์','Link','The Legend of Zelda'],
['โซนิค','Sonic','Sonic the Hedgehog'],['แพ็คแมน','Pac-Man','Pac-Man'],['ดองกี้ คอง','Donkey Kong','Donkey Kong'],['ซามุส อารัน','Samus Aran','Metroid'],['คลาวด์ สไตรฟ์','Cloud Strife','Final Fantasy VII'],
['ลาร่า ครอฟต์','Lara Croft','Tomb Raider'],['เครโทส','Kratos','God of War'],['สตีฟ','Steve','Minecraft'],['ครีปเปอร์','Creeper','Minecraft'],['ริว','Ryu','Street Fighter']]},
{id:'ghibli',name:'สตูดิโอจิบลิ',emo:'🌿',c:'#7bd88f',items:[
['โทโทโร่','Totoro','My Neighbor Totoro'],['คิกิ','Kiki','Kiki\'s Delivery Service'],['จิฮิโระ','Chihiro','Spirited Away'],['คาโอนาชิ (ผีไร้หน้า)','No-Face','Spirited Away'],['ฮากุ','Haku','Spirited Away'],
['ฮาวล์','Howl','Howl\'s Moving Castle'],['โซฟี','Sophie','Howl\'s Moving Castle'],['ซัน','San','Princess Mononoke'],['อาชิทากะ','Ashitaka','Princess Mononoke'],['โปเนียว','Ponyo','Ponyo'],
['ซัตสึกิ','Satsuki','My Neighbor Totoro'],['เมย์','Mei','My Neighbor Totoro'],['ปอร์โก รอสโซ','Porco Rosso','Porco Rosso'],['อาริเอตตี้','Arrietty','The Secret World of Arrietty'],['คาลซิเฟอร์','Calcifer','Howl\'s Moving Castle']]},
{id:'hp',name:'แฮร์รี่ พอตเตอร์',emo:'🪄',c:'#b07cff',items:[
['แฮร์รี่ พอตเตอร์','Harry Potter','Harry Potter'],['เฮอร์ไมโอนี่ เกรนเจอร์','Hermione Granger','Harry Potter'],['รอน วีสลีย์','Ron Weasley','Harry Potter'],['อัลบัส ดัมเบิลดอร์','Albus Dumbledore','Harry Potter'],['เซเวอรัส สเนป','Severus Snape','Harry Potter'],
['รูเบียส แฮกริด','Rubeus Hagrid','Harry Potter'],['ลอร์ดโวลเดอมอร์ต','Lord Voldemort','Harry Potter'],['เดรโก มัลฟอย','Draco Malfoy','Harry Potter'],['ซีเรียส แบล็ก','Sirius Black','Harry Potter'],['ลูน่า เลิฟกู๊ด','Luna Lovegood','Harry Potter'],
['เนวิลล์ ลองบัตท่อม','Neville Longbottom','Harry Potter'],['มักกอนนากัล','Minerva McGonagall','Harry Potter'],['ด็อบบี้','Dobby','Harry Potter'],['เบลลาทริกซ์ เลสแตรนจ์','Bellatrix Lestrange','Harry Potter'],['เฮดวิก','Hedwig','Harry Potter']]},
{id:'classic',name:'การ์ตูนคลาสสิก',emo:'📺',c:'#ff9fd0',items:[
['โดราเอมอน','Doraemon','Doraemon'],['โนบิตะ','Nobita','Doraemon'],['ชินจัง','Shin-chan','Crayon Shin-chan'],['อิคคิวซัง','Ikkyu-san','Ikkyu-san'],['ทอม','Tom','Tom and Jerry'],
['เจอร์รี่','Jerry','Tom and Jerry'],['ป๊อปอาย','Popeye','Popeye'],['บั๊กส์ บันนี่','Bugs Bunny','Looney Tunes'],['สพันจ์บ็อบ','SpongeBob','SpongeBob SquarePants'],['แพทริก สตาร์','Patrick Star','SpongeBob SquarePants'],
['สกูบี้-ดู','Scooby-Doo','Scooby-Doo'],['มารุโกะจัง','Chibi Maruko-chan','Chibi Maruko-chan'],['อาราเล่','Arale','Dr. Slump'],['นินจาฮัตโตริ','Ninja Hattori','Ninja Hattori'],['อังปังแมน','Anpanman','Anpanman']]},
{id:'disney',name:'ดิสนีย์',emo:'🏰',c:'#7fd3ff',items:[
['เอลซ่า','Elsa','Frozen'],['แอนนา','Anna','Frozen'],['โอลาฟ','Olaf','Frozen'],['ราพันเซล','Rapunzel','Tangled'],['ซินเดอเรลล่า','Cinderella','Cinderella'],
['สโนว์ไวท์','Snow White','Snow White'],['ออโรร่า','Aurora','Sleeping Beauty'],['เบลล์','Belle','Beauty and the Beast'],['แอเรียล','Ariel','The Little Mermaid'],['จัสมิน','Jasmine','Aladdin'],
['โมอาน่า','Moana','Moana'],['มู่หลาน','Mulan','Mulan'],['ทิอาน่า','Tiana','The Princess and the Frog'],['มิกกี้ เมาส์','Mickey Mouse','Disney'],['ซิมบ้า','Simba','The Lion King']]}
];
module.exports={QS,DARES,CATS};
