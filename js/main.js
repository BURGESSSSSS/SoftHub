const sections = document.querySelectorAll("section");

let currentIndex = 0;
let isScrolling = false;

// 更新当前页面
function updateCurrentSection(){

    const scrollTop = window.scrollY;

    sections.forEach((section,index)=>{

        if(scrollTop >= section.offsetTop-window.innerHeight/2){

            currentIndex=index;

        }

    });

}

window.addEventListener("scroll",updateCurrentSection);

// 鼠标滚轮整页切换
window.addEventListener("wheel",(e)=>{

    if(isScrolling) return;

    isScrolling=true;

    if(e.deltaY>0){

        currentIndex++;

    }else{

        currentIndex--;

    }

    currentIndex=Math.max(0,Math.min(currentIndex,sections.length-1));

    sections[currentIndex].scrollIntoView({

        behavior:"smooth"

    });

    setTimeout(()=>{

        isScrolling=false;

    },700);

},{passive:true});


// 首页按钮翻页
const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", () => {

    if (isScrolling) return;

    isScrolling = true;

    currentIndex = 1;

    sections[currentIndex].scrollIntoView({

        behavior: "smooth"

    });

    setTimeout(() => {

        isScrolling = false;

    }, 700);

});
const modal=document.getElementById("modal");

function openModal(data){

    modal.classList.add("show");

    modalLogo.src = data.logo;

    modalTitle.innerText = data.title;

    modalDesc.innerText = data.desc;

    modalLink.href = data.link;

    modalTags.innerHTML = "";

    data.tags.forEach(tag=>{

        modalTags.innerHTML += `<span>${tag}</span>`;

    });

}
const modalLogo=document.getElementById("modalLogo");

const modalTitle=document.getElementById("modalTitle");

const modalDesc=document.getElementById("modalDesc");

const modalTags=document.getElementById("modalTags");

const modalLink=document.getElementById("modalLink");

const close=document.getElementById("closeModal");

close.onclick=()=>{

    modal.classList.remove("show");

}

modal.onclick=(e)=>{

    if(e.target===modal){

        modal.classList.remove("show");

    }

}

document.onkeydown=(e)=>{

    if(e.key==="Escape"){

        modal.classList.remove("show");

    }

}