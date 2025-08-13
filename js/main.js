'use strict'

let rowData = document.querySelector('#cards');
let home = document.querySelector('#home');
let mmorpg = document.querySelector('#mmorpg');
let shooter = document.querySelector('#shooter');
let sailing = document.querySelector('#sailing');
let permadeath = document.querySelector('#permadeath');
let superhero = document.querySelector('#superhero');
let pixel = document.querySelector('#pixel');
let card = document.querySelector('section .container #cards ');
let loadingScreen = document.querySelector('#loadingScreen ');
let lightBoxContainer = document.querySelector('#lightBoxContainer');
let lightBox = document.querySelector('#lightBoxContainer #lightBox');
let closeBtn = document.querySelector('.home #lightBoxContainer ');
let data = [];
let details = [];








async function getGames(category){
 
   const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '30aaa5612emsh7ccdfab865eb766p16f348jsn00227b476386',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};

    const response = await fetch (`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}` , options);
    const data = await response.json();




   let box='';
 data.forEach(data => {
   
      box +=`
   
<div id="card" class="card col-lg-3 "  style="width: 16rem;" data-id="${data.id}">
        <div class=" inner text-center " >
        <div class="mt-3 ">
            <img src="${data.thumbnail}" alt="" class="w-100 rounded-1">
        </div>
  <div class="card-body">
    <div class="title d-flex justify-content-between ">
    <h3 class="card-title align-content-center text-light">${data.title}</h3>
    <button type="button" class="btn btn-dark">Free</button>
    </div>
    <p class="card-text text-dark-emphasis">${data.short_description}</p>
    <p class="card-text text-dark-emphasis d-none">${data.id}</p>
  </div>
  <div class="card-footer text-body-secondary d-flex justify-content-between ">
   <button type="button" class="btn btn-dark ">${data.genre}</button>
   <button type="button" class="btn btn-dark">${data.platform}</button>
  </div>
</div>
  </div>

    `
   
    
});


rowData.innerHTML=box;



}
getGames('mmorpg')



setTimeout(() => {
loadingScreen.style.display = 'none';
home.style.display = 'block';
}, 5000);





async function getDetails(id){
 
   const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '30aaa5612emsh7ccdfab865eb766p16f348jsn00227b476386',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};
    const response = await fetch (`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}` , options);
    const data = await response.json();
    

   let boxes=''

      boxes +=`
     <div class="lightbox  z-3 w-100" id="lightBox">
    
    <h1 class="fs-4 text-light d-flex btn justify-content-end z-3" id="closeBtn" >X</h1>
    
     <div class="row container text-light" >
      <h1 class="text-light">Details Game</h1>
      <div class="col-lg-4 ">
    <img src="${data.thumbnail}" alt="" class="w-100">
    </div>
    <div class="col-lg-8">

      <h3>Title: ${data.title} </h3>
      <p>Category: Shooter</p>
      <p>Platform: ${data.platform}</p>
      <p>Status: ${data.status}</p>
      <p>${data.description}</p>
    </div>
</div> 
  </div>

    `


   ;

console.log(data.id);

lightBoxContainer.innerHTML=boxes;


}

 
 








rowData.addEventListener('click', function(e) {
   
    let clickedCard = e.target.closest('.card');
    if (!clickedCard) return; 

    let gameId = clickedCard.dataset.id; 
    lightBoxContainer.classList.replace('d-none', 'd-flex');
    home.classList.add('d-none');
    getDetails(gameId); 
});
      




lightBoxContainer.addEventListener('click', function(e) {
    if (e.target.id === 'closeBtn') {
        lightBoxContainer.classList.replace('d-flex', 'd-none');
        home.classList.remove('d-none');
    }
});











  shooter.addEventListener('click' , function(e){
    
    
 getGames('shooter')
 
});

sailing.addEventListener('click' , function(e){
 getGames('sailing')
});
permadeath.addEventListener('click' , function(e){
 getGames('permadeath')
});

superhero.addEventListener('click' , function(e){
 getGames('superhero')
});
pixel.addEventListener('click' , function(e){
 getGames('pixel')
});
mmorpg.addEventListener('click' , function(e){
 getGames('mmorpg')

});







