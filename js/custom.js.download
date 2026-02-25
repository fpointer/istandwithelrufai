// variables
const heroNavItems = document.querySelectorAll('.second-custom-content-item')
const media = document.querySelector('video');
const playBtn = document.querySelector('.play-video-btn');


// playBtn.addEventListener('click', playPausemedia);
// /media.addEventListener('click', showPlayBtn);

heroNavItems.forEach(navItem => {
    navItem.addEventListener('mouseover', () =>{
        // get selected element siblings
        const selectedElemSiblings = siblings(navItem);

        // loop through selected siblings
        selectedElemSiblings.forEach(elemSibling => {
            if(elemSibling.classList.contains('nav-selected')){
                elemSibling.classList.remove('nav-selected');
            }
        });

        // add active state to selcted nav
        navItem.classList.add('nav-selected')
    });
});

// add opacity to items on mouse leave
// heroNavItems.forEach(navItem => {
//     navItem.addEventListener('mouseleave', () =>{
//         if(navItem.classList.contains('nav-selected')){
//             navItem.classList.remove('nav-selected');
//         };
//     });
// })


// play and pause video function
function playPausemedia(){
    if(media.paused){
        media.play();
        playBtn.innerHTML = 'pause'
        playBtn.style.display = 'none';
    } else{ 
        media.pause();
        playBtn.innerHTML = 'play'
        playBtn.style.display = 'flex';
    }
    console.log('button clicked')
}


// show pause button function
function showPlayBtn(){
    playBtn.style.display = 'flex';
}

// get element siblings function
const siblings = (elem) => {
    // create an empty array
    let siblings = [];

    // if no parent, return empty list
    if(!elem.parentNode){
        return siblings;
    }

    // first child of the parent node
    let sibling = elem.parentNode.firstElementChild;

    // loop through next siblings untill `null`
    do{
        // push sibling to array
        if (sibling != elem) {
            siblings.push(sibling);
        }

    }   while (sibling = sibling.nextElementSibling);

    return siblings;
};
