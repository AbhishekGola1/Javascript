let h2 = document.createElement("h2");
h2.innerText = "this is heading 2";
h2.id = "second";

document.querySelector("body").append(h2);

let list = document.createElement("li");
list.innerText = "abhishek gola";

let list2 = document.createElement("li");
list2.innerText = "abhishek";

document.querySelector("#listing").append(list, list2);