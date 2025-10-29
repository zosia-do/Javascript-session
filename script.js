// we want to wait for the page to load before executing the script//
document.addEventListener("DOMContentLoaded", function(){

    //create our own AdafruitIO object
    const IO = new AdafruitIO("zosia_do", "aio_mBhl506JCHVtHDILCSatZ8v4Tpi5");

    //the code we want to run when the html page is loaded
    const buttonColor = document.getElementById("button-color");

    buttonColor.addEventListener("click", function(){
        //we get a hook on the input color element
        const inputColor = document.getElementById("color-input");
        console.log(inputColor.value);

        //change body background color with input value
        document.body.style.backgroundColor = inputColor.value;


        IO.postData("color", inputColor.value);

    });


    //button to set an updated temperature
    const buttonTemp = document.getElementById('button-temperature');

    //we listen to the click on the temp button
    buttonTemp.addEventListener("click", function(){
        let currentTemp = Math.floor(Math.random()*20);

        console.log(currentTemp);

        //get data from feed and do stuff with data you get
        IO.getData("temperature", function(data) {
            console.log(data.feed, data.json[0].value);

         //we creat a link to the span
        const temperatureDisplay = document.getElementById("temperature-display");
        temperatureDisplay.innerHTML = data.json[0].value;
        });

    
    });


    //script for the shopping list
    const buttonShoppingList = document.getElementById("button-list");
    buttonShoppingList.addEventListener("click", function(){
        const newLiItem = document.getElementById("input-list");
        console.log(newLiItem.value);
        const containerList = document.getElementById("container-list");
        containerList.innerHTML += `<li> ${newLiItem.value} </li>`;
    });



});