const main=document.getElementById('return-main-menu');
const honesty=document.getElementById('honesty');
honesty.addEventListener('click',function(){
    const honesty_element=document.getElementById('honesty-page');
    const main_element=document.getElementById('main-page');
    honesty_element.style.display="block";
    main_element.style.display="none";
});
main.addEventListener('click',function(){
    const honesty_element=document.getElementById('honesty-page');
    const main_element=document.getElementById('main-page');
    honesty_element.style.display="none";
    main_element.style.display="block";
})
