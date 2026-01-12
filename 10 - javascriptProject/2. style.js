const parent = document.querySelector("#parent");

parent.addEventListener('click', (e)=> {
    // console.log(e.target);

    const child = e.target;
    document.querySelector("body").style.backgroundColor = child.id;
});