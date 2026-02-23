// const button =document.querySelector("#showMenu")
// const menu =document.querySelector(".navMenu")

// // button.addEventListener("click" , () => {
// //     if(menu.style.transform == " translateX(0px)") {  //  ازا كانت ظاهرة (يعني صفر) طلعها لبرا
// //         menu.style.transform = " translateX(100%)"   // طلعها لبرا (يعني 100%)
// //     } else {
// //         menu.style.transform = " translateX(0px)"   // والا كانت برا فدخلها لجوا 
// //     }
// // })


// button.addEventListener("click" , () => {
//     menu.classList.toggle("show")  
// })
//
////////////////////////////////////////////////////////////////////////////
//عمل سلايد لا نهاىي 
const prev = document.querySelector("#prev")  //جيبلي ال prev , next
const next = document.querySelector("#next")

// منجيب الابناء
const slider = document.querySelectorAll(".slide")
//نعرف عداد يبدا من الصفر
let count = 0

prev.addEventListener("click" , () => {
    if(count == 0){
        count = slider.length - 1
    }else{
        count --
    }
    for(let i = 0; i < slider.length; i++ ) {
        slider[i].style.transform = `translateX(-${count * 100}%)`
        //  "translateX(-" + count * 100 + "%)"
    }
})

next.addEventListener("click" , () => {
    if(count == slider.length - 1) {
        count = 0
    }else{
        count ++
    }
    for(let i = 0; i < slider.length; i++ ) {
        slider[i].style.transform = `translateX(-${count * 100}%) `
        //  "translateX(-" + count * 100 + "%)"
    }
})
/////////////////////////////////////////////////////////////////////////////
const hero = document.querySelector("#hero")
const about = document.querySelector("#about")
const services = document.querySelector("#services")
const items = document.querySelectorAll("nav li")
console.log(hero.offsetTop , about.offsetTop , services.offsetTop )

//يعمل فانكشن اسمو ريموف اكتيف وبستدعي كل ما بدي بكل مرة بدبي الغي من الكل وافعل المناسبة 
// =>فوظيفة الريموف اكتيف بدا تمشي على ال ايتيمس كلياتا وتفعل المناسبة
const removeActive = () =>{
    items.forEach(item =>{
        item.classList.remove("active") // يعني لغيلي الاكتيف من الكل
    })
}

window.addEventListener("scroll" , () =>{
    if(window.scrollY < about.offsetTop - 100){  // طول ما هو اصغر من التاني يعني لسا هو ما وصلو فيعني لساتو بالاول (-100 يعني قبل التانية ب 100 بكسل اشتغل)
        removeActive() // استدعيتا لغت من الكل وفعلت الاول
        items[0].classList.add("active") //يعني بدي خلي الهوم مفعلة  وضيفلي كلاس اسمو اكتيف
    }
    
    else if(window.scrollY >= about.offsetTop - 100 && window.scrollY < services.offsetTop - 100 ){ // اكبر او تساوي التانية && اصغر من التالتة يعني موجودة بالتانية
        removeActive()
        items[1].classList.add("active")
    }
    
    else{
        removeActive()
        items[2].classList.add("active")
    }
})
