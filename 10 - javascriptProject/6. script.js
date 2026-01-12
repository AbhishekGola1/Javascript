const result = document.querySelector("#result");

setInterval(()=> {
    const currentTime = Date.now();
    const olympicTime = new Date(2028,6,14).getTime();

    let timer = olympicTime - currentTime;

    const day = Math.floor((timer)/(1000*60*60*24));
    timer %= 1000*60*60*24;

    const hour = Math.floor((timer)/(1000*60*60));
    timer %= 1000*60*60;

    const min = Math.floor((timer)/(1000*60));
    timer %= 1000*60;

    const sec = Math.floor((timer)/(1000));
    timer %= 1000;


    result.textContent = `${day} days ${hour} hours ${min} minutes and ${sec} seconds`;
},1000)
