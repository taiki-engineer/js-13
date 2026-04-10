let memos = [];

const saved = localStorage.getItem("memo");
if (saved) {
    try {
        memos = JSON.parse(saved);
    } catch (e) {
        localStorage.removeItem("memo");
        memos = [];
    }
};

function render() {
    const main = document.getElementById("main");
    main.innerHTML = "";

    memos.forEach((text) =>{
        const div =document.createElement("div");
        div.className = "memo";
        div.textContent = text;
        main.appendChild(div);
    });
};

render();


document.getElementById("add").addEventListener("click", () => {
    const input = document.getElementById("input")
    const text = input.value;

    if (text === "" ) return;

    memos.push(text);
    render();

    input.value = "";
});


document.getElementById("save").addEventListener("click", () => {
    localStorage.setItem("memo", JSON.stringify(memos));
    alert("保存した！");
});

document.getElementById("clear").addEventListener("click", () => {
    memos = [];
    localStorage.removeItem("memo");
    render();
});



