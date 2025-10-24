const imagescrollEl = document.getElementById('img-scroll');

const valueborder = document.querySelectorAll('.value-tape');

const imgetransform = document.querySelector('.imgscroll');

const btndark = document.querySelector('.btn-dark');








valueborder.forEach((x)=>{
    const newvalu = x.getAttribute('value');
    
    x.style.width = newvalu+'%';
});


window.addEventListener('scroll',()=>{
    
    
    if(window.scrollY >= 1000 && window.scrollY <= 1500){
        imagescrollEl.addEventListener('mouseenter',()=>{
            imgetransform.style.transform = 'translatey(-200px)';
            imgetransform.style.transition = '2s'
            
            const parent = imagescrollEl.parentElement;
            parent.setAttribute('data-bs-interval', ' ');
            
setTimeout(()=>{
    imgetransform.style.transform = 'translatey(0px)';
},1000);
});     
}
});

let btn_dark = true;

btndark.addEventListener('click',()=>{
    if(!btn_dark){
        console.log('loo');
        
        document.documentElement.style.setProperty('--light-mode', 'white');
        document.documentElement.style.setProperty('--dark-mode', 'black');
        btn_dark = true;
    }
    else
        {
            document.documentElement.style.setProperty('--light-mode', 'black');
            document.documentElement.style.setProperty('--dark-mode', 'white');
            btn_dark = false;
        }
        
        
    });
    
   window.addEventListener('load',()=>{
    document.querySelector('.loding').style.display = 'none';
    document.querySelector('.loding').body.style.overflow = 'hidden';
   })
    



   