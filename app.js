const min = document.querySelector(".minute");
const second = document.querySelector(".second");
const hour = document.querySelector(".hour");

function date() {
    const now = new Date();

    const getsec = now.getSeconds();
    const getmin = now.getMinutes();
    const gethour = now.getHours();

    const secdeg = (getsec/60 ) * 360;
    const mindeg = (getmin/60 ) * 360;
    const hourdeg = (gethour/12 ) * 360;

    second.style.transform = `rotate(${secdeg}deg)`;
    min.style.transform = `rotate(${mindeg}deg)`;
    hour.style.transform = `rotate(${hourdeg}deg)`;
}

setInterval(date, 1000);