//for rediirecting window to another window through event listener 

document.getElementById('flag-icon').addEventListener('click', function() {
    window.location.href = 'languagesettings.html';
});

// for back to top smooth


document.addEventListener("DOMContentLoaded", () => {
    const backtop = document.querySelector(".backtop");

    backtop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});


//Imagescroll bar 

let scrollContainer = document.querySelector('.image-list');
        let backBtn = document.getElementById('prev-slide');
        let nextBtn = document.getElementById('next-slide');

        scrollContainer.addEventListener('wheel', (evt)=>{
            evt.preventDefault();
            scrollContainer.scrollLeft += evt.deltaY;
        })

        function scrollRight(){
          document.querySelector('.image-list').style.scrollBehaviour = "smooth";
            scrollContainer.scrollLeft -= 400;
        }
        scrollContainer.style.sc
        function scrollLeft(){
          document.querySelector('.image-list').style.scrollBehaviour = "smooth";
            scrollContainer.scrollLeft += 400;
        }

        nextBtn.addEventListener('click', ()=>{
            scrollLeft();
        })

        backBtn.addEventListener('click', ()=>{
            scrollRight()

        })