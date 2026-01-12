const body = document.querySelector('body');

body.addEventListener('click', (e) => {
    console.log(e.clientX, e.clientY);

    const circle =document.createElement('div');
    circle.classList.add('circle');
    circle.textContent = "Hi";

    const color = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'brown', 'gray', 'cyan', 'magenta', 'lime', 'teal', 'navy'];
    circle.style.backgroundColor = color[Math.floor(Math.random() * color.length)];

    circle.style.top = `${e.clientY - 25}px`;
    circle.style.left = `${e.clientX - 25}px`;

    body.append(circle);

    setTimeout(() => {
        circle.remove();
    }, 5000);

});