const posts = [
  {
    id: 1,
    title: "Santorini: Greece Ka Sapno Jaisa Jazeera",
    tag: "Europe",
    date: "June 1, 2024",
    excerpt: "Safed imarat aur neeli chatein — Santorini duniya ki sab se khoobsurat jagahon mein se ek hai.",
    image: "https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&w=600",
    content: `
      <p>Santorini, Greece ka ek chhota jazeera hai jo apni safed imaraton aur neeli chation ki wajah se poori duniya mein mashoor hai. Yeh jazeera Aegean Samundar mein waqe hai aur har saal lakho sayyah yahan aate hain.</p>
      <h2>Kyu Mashhoor Hai?</h2>
      <p>Santorini ki asli wajah shuhrat iska anokhha manzar hai. Jab suraj ghurub hota hai toh iska rang sone jaisa ho jata hai. Oia gao sabse mashoor jagah hai sunset dekhne ke liye.</p>
      <h2>Kab Jayen?</h2>
      <p>April se October ka waqt best hai. June aur September mein bheed thori kam hoti hai aur mausam bhi acha rehta hai.</p>
      <h2>Dilchasp Baat</h2>
      <p>Santorini asal mein ek qadeem volcano ka hissa hai. Hazaron saal pehle ek bari takraib yahan hoi thi jis ne is jazeere ki shakal badal di.</p>
    `
  },
  {
    id: 2,
    title: "Machu Picchu: Badlon Mein Chhupa Shehar",
    tag: "South America",
    date: "June 2, 2024",
    excerpt: "Peru ke pahadon mein 2,400 meter ki buland par ek qadeem shehar — jo Inca civilization ki nishani hai.",
    image: "https://images.pexels.com/photos/90597/pexels-photo-90597.jpeg?auto=compress&w=600",
    content: `
      <p>Machu Picchu duniya ke saat ajaibat mein shamil hai. Yeh Peru ke Andes pahadon mein 2,430 meter ki bulandi par waqe ek qadeem Inca shehar hai.</p>
      <h2>Kaise Bana?</h2>
      <p>Yeh shehar 15wi sadi mein Inca badshah Pachacuti ne banaya tha. Iss mein 200 se zyada imarat hain jo aaj bhi khadi hain.</p>
      <h2>Hairat Ki Baat</h2>
      <p>Inca logon ne yeh imarat bina kissi aadhunik machinery ke banai theen. Itni bari pattharon ko is buland jagah tak pohanchana aaj bhi ek raaz hai.</p>
      <h2>Kab Jayen?</h2>
      <p>May se October dry season hota hai — jaane ka best waqt. Roz sirf 2,500 log andar ja sakte hain isliye pehle se tickets book karein.</p>
    `
  },
  {
    id: 3,
    title: "Maldives: Zameen Par Jannat",
    tag: "Asia",
    date: "June 3, 2024",
    excerpt: "Shafaff neela pani, safed rait aur chhote chhote jazeeray — Maldives ek aisa manzar hai jo sirf khwabon mein ata hai.",
    image: "https://images.pexels.com/photos/1483053/pexels-photo-1483053.jpeg?auto=compress&w=600",
    content: `
      <p>Maldives, Indian Ocean mein waqe 1,200 se zyada jazeron ka ek mulk hai. Yeh duniya ka sab se nichla mulk hai — iska zyada tar hissa samundar se sirf 1-2 meter upar hai.</p>
      <h2>Kyun Khaas Hai?</h2>
      <p>Maldives ka paani itna shafaff hai ke aap samundar ki tehah tak dekh sakte hain. Yahan duniya ki sab se acha coral reef aur samundar ki makhluqat milti hai.</p>
      <h2>Water Bungalows</h2>
      <p>Maldives mashoor hai apne overwater bungalows ki wajah se — kamra sidha samundar par hota hai. Neeche se machhliyan guzarti hain aur suraj dhalta hai toh rang badalta hai.</p>
      <h2>Khatara</h2>
      <p>Climate change ki wajah se Maldives khatray mein hai. Samundar ka pani upar aa raha hai aur yeh jazeeray anay wali sadiyon mein doob sakte hain.</p>
    `
  },
  {
    id: 4,
    title: "Patagonia: Zameen Ka Akhri Kona",
    tag: "South America",
    date: "June 4, 2024",
    excerpt: "Argentina aur Chile ki seema par waqe Patagonia duniya ka sab se johar angez wilderness hai.",
    image: "https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&w=600",
    content: `
      <p>Patagonia South America ke janoob mein ek bari wilderness hai jo Argentina aur Chile dono mein phaili hui hai. Yahan glacier, pahad, jungle aur samundar sab kuch hai.</p>
      <h2>Torres del Paine</h2>
      <p>Yeh Chile ka national park duniya ke sab se khoobsurat jagahon mein se ek hai. Tin bari pahadi chotiyan hain jo Torres kahlaati hain — inhi ki wajah se yeh jagah mashoor hai.</p>
      <h2>Wildlife</h2>
      <p>Yahan guanaco, condor, puma aur penguins milte hain. Yeh janwar yahan itne azad ghoomte hain jaise unka apna ghar ho.</p>
      <h2>Sard Mausam</h2>
      <p>Patagonia ka mausam bohat unpredictable hota hai. Ek din mein char mausam aa sakte hain — garmi, sardi, barish aur tez hawa sab ek saath.</p>
    `
  },
  {
    id: 5,
    title: "Cappadocia: Turkey Ka Anokhha Manzar",
    tag: "Asia",
    date: "June 5, 2024",
    excerpt: "Hot air balloons aur patthar ki imaraton ka yeh shehar Turkey mein ek alag hi duniya hai.",
    image: "https://images.pexels.com/photos/1590596/pexels-photo-1590596.jpeg?auto=compress&w=600",
    content: `
      <p>Cappadocia, Turkey ke wast mein ek aisa علاقہ hai jahan qudrat ne bohat hairat angez kaam kiya hai. Lakhon saal pehle volcanoes se nikli raakh ne yahan ajeeb shaklein bana di hain.</p>
      <h2>Hot Air Balloons</h2>
      <p>Cappadocia duniya mein hot air balloon flying ke liye sab se mashoor jagah hai. Subah suraj nikalte waqt saikron balloons hawam mein hote hain — yeh manzar bohat yad rahta hai.</p>
      <h2>Patthar Ke Ghar</h2>
      <p>Qadeem logon ne in pattharon mein apne ghar, girjay aur poore shehar khodh diye thay. Aaj bhi yahan underground cities milti hain jo hazaron logon ki rehaisgh thin.</p>
      <h2>Kab Jayen?</h2>
      <p>April, May, September aur October best months hain. Sardi mein barfbaari hoti hai jo bhi acha manzar hota hai magar sard hota hai.</p>
    `
  },
  {
    id: 6,
    title: "Sahara: Duniya Ka Sab Se Bada Reghistan",
    tag: "Africa",
    date: "June 6, 2024",
    excerpt: "Africa ka Sahara desert itna bada hai ke poora America is mein sama sakta hai.",
    image: "https://images.pexels.com/photos/847402/pexels-photo-847402.jpeg?auto=compress&w=600",
    content: `
      <p>Sahara duniya ka sab se bada garam reghistan hai. Yeh North Africa mein 9 million square kilometer mein phaila hua hai — yeh America se bhi bara hai.</p>
      <h2>Kitna Garam?</h2>
      <p>Sahara mein temperature 58 degree Celsius tak pohunch sakta hai. Magar raat ko yahi reghistan bohat thanda ho jata hai — kabhi kabhi 0 degree tak.</p>
      <h2>Zindagi Reghistan Mein</h2>
      <p>Sahara mein koi nahi rehta yeh galat hai. Yahan 2.5 million log rehte hain. Tuareg qabeelay sadion se yahan rehtay aa rahay hain.</p>
      <h2>Badalta Reghistan</h2>
      <p>Aaj se 6,000 saal pehle Sahara ek hara bhara علاقہ tha jahan jheelein aur jangal thay. Climate change ki wajah se yeh reghistan ban gaya.</p>
    `
  }
];
