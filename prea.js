const container = document.getElementById("container");
const resizeBtn = document.getElementById("resizeBtn");

function rgb(){
    const r = Math.floor(Math.random()*256);
     const g = Math.floor(Math.random()*256);
      const b = Math.floor(Math.random()*256);
      return `rgb(${r},${g},${b})`;
}
function grid(size){
    container.innerHTML='';
    const squarepercent = 100/size;
    const totalsquares = size*size;
    for(let i = 0; i< totalsquares;i++){
        const square = document.createElement('div');
        square.classList.add('grid-square');

        square.style.flex =`0 0 ${squarepercent}%`;
        square.style.height=`${squarepercent}%`;

        square.dataset.interactions = 0;
        square.addEventListener('mouseover',()=>{

            let interactions = Number(square.dataset.interactions);
            if(interactions<10){
                interactions+=1;
                square.dataset.interactions = interactions;

                if(interactions===1){
                    square.style.backgroundColor=rgb();

                }
                square.style.opacity=interactions*0.1;
            }
        });
        container.appendChild(square);
    }
}

resizeBtn.addEventListener('click',()=>{
    const userinput = prompt("enter the number of squares:");
    if (userinput===null) return null;
     
    const newsize = parseInt(userinput,10);
    if(isNaN(newsize)||newsize<1||newsize>100){
        alert('Please enter a valid number between 1 and 100');
    return;
}
grid(newsize);
});
