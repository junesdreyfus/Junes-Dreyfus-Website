let journaltoggled=false;
let journalcontent =`
    <div id="journal">
    
    <button onclick="togglejournal()";> X </button
              ">
      <p>pssss, I finally fixed my first ever game from 2023. Give it a spin here:<br>
      <iframe frameborder="0" src="https://itch.io/embed/3222381?fg_color=b8c7a1&amp;link_color=ffffff" width="552" height="167"><a href="https://futurejunes.itch.io/ratapignatahikingsim">Ratapignata by futurejunes</a></iframe>
      <br>
      <p>Hi𓄃 𓄃𓄃𓄃<br><br>
      <video controls width="90%"><source src="../../assets/journal/beautifulview.mp4" type="video/mp4"></video><br>
      12/11/2026<br><br>
      I've been good༄.°<br><br>
      working hard on making sure my new projects leave the confort of my laptop's belly. I had it sooo easy with Dragking Highway, which happily spread like some kind of wild car-sick-disease
      ⛐⛐⛐⛐<br>
      <img src="../../assets/journal/campfire.webp" ;><br>
      but I have since made so much and I now need to put myself in Open Call jail for a while to make sure I leave one-hit-wonder-status...<br>
      ⫘⫘⫘⫘⫘⫘⫘⫘⫘⫘⫘⫘. ݁₊ ⊹ . ݁˖ . ݁<br>
      <img src="../../assets/journal/generator.webp" ;><br>

      Speaking of, my next project is almost ready to be made public, I'm just parsing through the best course of action, but it also made me realize that along with PlusRienAFoutre and As Far As I Can Remember, it's the third entry into the Positional Audio Trilogy (terribly exciting name i know).<br>
      𖦹<br>
      ･ ༝ ･<br>
      <img src="../../assets/journal/fountain.webp" ;><br>
      I love thematic trilogies, and to my understanding they almost always happen serendipitously so this is just perfect.<br>
      𓍊𓋼𓍊𖡼.𖤣𖥧𖡼.𖤣𖥧𓋼𓍊𓋼<br>

      What else... Since the last entry I have achieved quirky latte art stardom with this <a href="https://www.instagram.com/elevated_latte_art/"target="_blank">painfully un-satirical autofiction instagram account where I pretend to be a 39yo american expat barista</a>.𐔌՞. .՞𐦯<br>
      <img src="../../assets/journal/fishermen.webp" ;><br>
      I have also quit my real life job as a barista and am now the resident tech engineer assistant at this concert venue where I used to volunteer at (making sure my next film's sound mixing is at least professionally abrasive)d(.u.)b<br>
      <img src="../../assets/journal/rip.webp" ;><br>
      Dragking Highway will be screening in Paris, next january for a few months at the <a href="https://www.wbi.be/fr/agenda/biennale-novaxx-2026-2027-epokhe-instauration" target="_blank">CWB's NOVA XX Biennale</a> which I couldn't be more excited and proud about. I'll be there to present it.𓏸𓈒𓇼𓆉𓈒𓏸
      <br><img src="../../assets/journal/crows.webp" ;><br>
      <a href="https://joshuachuquimiacrampton.bandcamp.com/album/profundo-amor"target="_blank">and I listen to this lately!</a><br><br><br>





      <br>28/06/2026<br>
      Hello !── .✦<br>

      Feeling good, feeling hopeful, terrible cani-cula I admit. I finished my master's degree like one passes a kidney stone, though a fruitbearing one. But oh at least 'tis over.<br>☆彡<br>..✺<br>
       I got to spend a couple of weeks at a friend's, in Nice, tying up loose ends, tracing back on 2 year old footsteps. Now I'm ready to move forward with my life. It was surprisingly peaceful. <br><br>ᯓ★<br>
       It looks like ill be working all summer but I'm excited for what this routine brings. I have a lot of forms I want to create. And now aside from a couple of upcoming shows it seems like I'm free of all earthly commitments.<br>
       ❉<br>⚘<br>I'll post more pretty soon but in the meantime enjoy this phone photography. I might make a neocities for it at some point.𓆝 𓆟 𓆞 𓆝 𓆟 𓆝 𓆟 𓆞 𓆝 𓆟<br>
      <video controls width="90%"><source src="../../assets/journal/skingrafting.mp4" type="video/mp4"></video>
      <p> my good friend <a href="https://www.instagram.com/hydrolyne/" target="_blank">hippolyne</a> checking out one of my instruments. You can play a slightly broken version of it in the /gesture tab
      <img src="../../assets/journal/7.webp" ;><br>
      <img src="../../assets/journal/8.webp" ;><br>
      <img src="../../assets/journal/9.webp" ;><br>
      <img src="../../assets/journal/10.webp" ;><br>
      <br><br><a href="https://youtu.be/rEeezkQczFc?si=wDJzKIiJGDQerzb6"target="_blank">~~~(m-_-)m and I listen to this lately ~~~(m-_-)m</a><br><br><br><br>
      </p>
      <p>
            <br>26/05/2026<br>
      <img src="../../assets/journal/skygreen.webp" ;><br>
      I'm 25 now.<br>
      <img src="../../assets/journal/1.webp" ;><br>
      I have a new job now.<br>
      <img src="../../assets/journal/2.webp" ;><br>
      It's not as bad as it seems. I have my hands on many things right now. <br>
      <img src="../../assets/journal/3.webp" ;><br>
      I finished a new book just now. It was by this author I love.<br>
      <img src="../../assets/journal/4.webp" ;><br>
      I love the city but sometimes its grueling. I like my life, I like movies again somehow.<br>
      The summer is pretty fucking hot. I don't know how I'll handle things later. At least I don't have to dress business appropriate anymore. The regulars are quite nice to me.<br>
      
      <img src="../../assets/journal/5.webp" ;><br>
      <br>
      Talk to you again later, okay ? I'll be going now.<br><br>
      <br><br><a href="https://www.youtube.com/watch?v=liVEAManYs4&list=LL&index=1"target="_blank">and I listen to this lately d(-_-)b<br><br><br><br>
      </p>
    </div>`

function togglejournal() {
  const container = document.querySelector('.journalcontainer');
  const existingJournal = document.getElementById('journal');

  if (!journaltoggled) {
    // Add journal content
    container.insertAdjacentHTML('beforeend', journalcontent);
    journaltoggled = true;
  } else {
    // Remove it if it exists
    if (existingJournal) {
      existingJournal.remove();
    }
    journaltoggled = false;
  }
}
    