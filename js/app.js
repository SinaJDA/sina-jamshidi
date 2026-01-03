const design = [
  {
        id:1,
        url:"https://chef-fast-food.vercel.app/",
        png:"./photo/chef-fast-food.vercel.app_.png",
        name:"shop",
        all:"all",
        about:"REACT,BOOTSTRAP"
    },
    {
        id:1,
        url:"https://myweb-cyan-nine.vercel.app/",
        png:"./photo/myweb-cyan-nine.vercel.app_ (4).png",
        name:"personal",
        all:"all",
        about:"HTML,CSS,JS"
    },
    {
        id:1,
        url:"https://sinajda.github.io/Clock/",
        png:"./photo/sinajda.github.io_Clock_.png",
        name:"mini-project",
        about:"HTML,CSS,JS"
    },
    {
        id:1,
        url:"https://calculator-brown-sigma.vercel.app/",
        png:"./photo/calculator-brown-sigma.vercel.app_.png",
        name:"mini-project",
        about:"HTML,CSS,REACT"
    },
     {
        id:1,
        url:"https://sinajda.github.io/Word-Analytics/",
        png:"./photo/sinajda.github.io_Word-Analytics_.png",
        name:"mini-project",
        about:"HTML,CSS,JS"

    },
    {
        id:1,
        url:"https://musicplayer-kappa-six.vercel.app/",
        png:"./photo/musicplayer-kappa-six.vercel.app_.png",
        name:"mini-project",
        all:"all",
        about:"HTML,CSS,JS"
    },
    
]

const allprogect = document.querySelector("#all-progect");
const personal = document.querySelector("#personal");
const shop = document.querySelector("#shop");
const miniproject = document.querySelector("#mini-project");


const buttons = document.querySelectorAll('.show-Portfolio button');
const showork = document.querySelector('.show-work');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    // حذف active از همه
    buttons.forEach(b => b.classList.remove('active'));

    // افزودن active به دکمه کلیک‌شده
    btn.classList.add('active');
  });
});

    function showall(){
      const filter = design.filter(item => item.all === "all");

      showork.innerHTML = "";

      if(filter.length > 0){
        filter.forEach(e => {
        showork.innerHTML += `<a href="${e.url}"><img src="${e.png}" alt="dontfind"></a>
        <h2>${e.about}</h2>
        `
      })
      }else{
        showork.innerHTML=`<h1>not find</h1>`
     }
     buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
     
    };

    window.addEventListener('DOMContentLoaded', () => {
        showall();
    })

    allprogect.addEventListener('click', showall);

        personal.addEventListener('click', () => {
      const filter = design.filter(item => item.name === "personal");

      showork.innerHTML = "";

      if(filter.length > 0){
        filter.forEach(e => {
        showork.innerHTML += `<a href="${e.url}"><img src="${e.png}" alt="dontfind"></a>
        <h2>${e.about}</h2>
        `
      })
      }else{
        showork.innerHTML=`<h1>not find</h1>`
     }
    });

        shop.addEventListener('click', () => {
      const filter = design.filter(item => item.name === "shop");

      showork.innerHTML = "";

     if(filter.length > 0){
         filter.forEach(e => {
        showork.innerHTML += `<a href="${e.url}"><img src="${e.png}" alt="dontfind"></a>
        <h2>${e.about}</h2>
        `
      })
     }else{
        showork.innerHTML=`<h1>not find</h1>`
     }
    });

        miniproject.addEventListener('click', () => {
      const filter = design.filter(item => item.name === "mini-project");

      showork.innerHTML = "";

      if(filter.length > 0){
        filter.forEach(e => {
        showork.innerHTML += `<a href="${e.url}"><img src="${e.png}" alt="dontfind"></a>
        <h2>${e.about}</h2>
        `
      })
      }else{
        showork.innerHTML=`<h1>not find</h1>`
     }
    });






