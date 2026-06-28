var show = document.getElementById("showData");

var cricketSeries = [
    {
        team: "Karachi Kings",
        series: "PSL",
        captain: "David Warner",
        image: "https://blogs.a-sports.tv/wp-content/uploads/2026/04/david-warner-1.png"
    },
    {
        team: "Lahore Qalandars",
        series: "PSL",
        captain: "Shaheen Afridi",
        image: "https://img1.hscicdn.com/image/upload/f_auto/lsci/db/PICTURES/CMS/335000/335054.6.jpg"
    },
    {
        team: "Chennai Super Kings",
        series: "IPL",
        captain: "Ruturaj Gaikwad",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXFYctYIHOWnl9i3mtMGh0GghJACj62SNVEQ&s"
    },
    {
        team: "Mumbai Indians",
        series: "IPL",
        captain: "Hardik Pandya",
        image: "https://upload.wikimedia.org/wikipedia/en/c/cd/Mumbai_Indians_Logo.svg"
    },
    {
        team: "Fortune Barishal",
        series: "BPL",
        captain: "Tamim Iqbal",
        image: "https://img1.hscicdn.com/image/upload/f_auto/lsci/db/PICTURES/CMS/376900/376968.6.jpg"
    },
    {
        team: "Comilla Victorians",
        series: "BPL",
        captain: "Litton Das",
        image: "https://img1.hscicdn.com/image/upload/f_auto,t_ds_w_1200,q_50/lsci/db/PICTURES/CMS/354100/354156.jpg"
    },
    {
        team: "Trinbago Knight Riders",
        series: "CPL",
        captain: "Kieron Pollard",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfuqOkgbApXLvs1Bugs4AjxfiliBupibNzkg&s"
    },
    {
        team: "Guyana Amazon Warriors",
        series: "CPL",
        captain: "Imran Tahir",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjpO1OLUHPYotUK-VMlASLsj83ykSwJett1Q&s"
    }
];

var categoryName = ["ALL", "PSL", "IPL", "BPL", "CPL"];

function showSeries(series){

    show.innerHTML = "";

    for(var i = 0; i < cricketSeries.length; i++){

        if(series == "ALL" || cricketSeries[i].series == series){

            var card = document.createElement("div");

            var img = document.createElement("img");
            img.src = cricketSeries[i].image;

            var h3 = document.createElement("h3");
            h3.innerText = cricketSeries[i].team;

            var h4 = document.createElement("h4");
            h4.innerText = "Series : " + cricketSeries[i].series;

            var h5 = document.createElement("h5");
            h5.innerText = "Captain : " + cricketSeries[i].captain;

            card.append(img, h3, h4, h5);

            show.appendChild(card);
        }
    }
}

showSeries("ALL");

var btns = document.getElementById("btns");

for(let i = 0; i < categoryName.length; i++){

    var btn = document.createElement("button");

    btn.innerText = categoryName[i];

    btn.onclick = function(){
        showSeries(categoryName[i]);
    };

    btns.appendChild(btn);
}