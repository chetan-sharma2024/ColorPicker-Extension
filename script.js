console.log("jai shree ram");

// This code is accessing the json file from local storage and then converting it into an array if there is no savedColorsOnLocal file in localStorage then this will write an empy array and store it into savedColors variable. 
const savedColors = JSON.parse(localStorage.getItem("savedColorsOnLocal")) || [];

const colorPickBtn = document.querySelector(".colorPickBtn");              // it select the color Picker button
const colorList = document.querySelector(".pickedColors .colorList");       // It select the Ul element to enter colors 
const clearBtn = document.querySelector(".titalSection .clearBtn");         // it select the clear all button 
const bodySection = document.querySelector(".bodySection");                 // it select the BodySection


// this function add event listner to newly picked color. so the color code can be copyed. without reloding the page.
const addCopyFunctionToNewColor = () => {
    const ulElement = document.querySelector(".colorList");
    const lastElementLi = ulElement.lastElementChild;
    lastElementLi.addEventListener("click", () => {
        const lastElementSpan = lastElementLi.lastElementChild;
        navigator.clipboard.writeText(lastElementSpan.dataset.color);   // accessing the value of user defined attribute from li element(.dataset.color) and copy it into clipbord.
        lastElementSpan.innerText = "Copied";

        setTimeout(() => {
            lastElementSpan.innerText = lastElementSpan.dataset.color;
        }, 1000)
    })
}

// This function display new selected color. when user pick any color.
const addNewColor = (color) => {
    let li = document.createElement("li");

    li.innerHTML = `     <span class="colorBox"  style="background-color: ${color}; border: 1px solid ${color == "#ffffff" ? "#ccc" : color}"></span>
                       <span class="colorCode" data-color="${color}">${color}</span> 
                        `;
    colorList.appendChild(li);
}

// This function is create an object of EyeDropper() for choosing an color. and this function also save the value of the color in localstorage in the form of json file.
const activateColorPicker = () => {
    document.body.style.display="none";  // making body disply none so when i click on pick color the color picker will hide so user can easly select color 

    // making 10 ms delay so DOM can make body display none. 
    setTimeout(async()=>{
        try {
            const colorPicker = new EyeDropper();                   // creating an object of EyeDropper().
            const pickdColorObject = await colorPicker.open();      // this code open the color picker and wait for user to chuse the color
            let pickdColor = pickdColorObject.sRGBHex;              // this code take the color code from pickdColorObject object.
    
            // this function is check if the color is already exist in localStorage if yes then return. and stop the function to execute further more.
            if (savedColors.includes(pickdColor)) {
                console.log("This color value is alredy exist in clipBord.");
                return 0;
            };
    
            navigator.clipboard.writeText(pickdColor);   // this code copy the value into clipBord.
            savedColors.push(pickdColor);
            localStorage.setItem("savedColorsOnLocal", JSON.stringify(savedColors));  // add the array into localStorage after adding new color in it.
    
            bodySection.classList.remove("hideBody");  // remove the hideBody class from bodysection when we choose an color.
            addNewColor(pickdColor);               // calling addNewColor() function
            addCopyFunctionToNewColor();           // calling addCopyFunctionToNewColor() function
        } catch (error) {       // if there is any error accure during the process then this will handle it.
            console.log("There is an error while Copying the color code.")
            console.log(error);
        }
        document.body.style.display="block";  // making body display block when user pick an color.
    }, 10)
}

// This function will clear all the colors which is on display and store in localStorage. ( it will delete all li elements)
const clearAllColors = () => {
    colorList.innerHTML = "";
    savedColors.length = 0;   // making savedColors array length 0. 
    localStorage.setItem("savedColorsOnLocal", JSON.stringify(savedColors));   // saving savedColors array into localStorage after converting it into json file.
    bodySection.classList.add("hideBody");   // add hideBody class to hide the body so when there is no color then the body will be hidden. 
}

// *************** Main execution of the progrem start here ***********************

clearBtn.addEventListener("click", clearAllColors)            // Adding an event listner to Clear All button so all the color will remove
colorPickBtn.addEventListener("click", activateColorPicker);  // Adding an event listner to Color Picker Button When button is clicked then activateColorPicker function will call
showColors();                           // this function is call when page is loaded. this function displays all the colors on the body section  
addCopyFunctionOnColors();              // this function is called when page is loaded. this function add event listener to all the colors for copy the color code. 

// *************** End ***********************

// ********* Extra functions. used when page is loaded ***********

// This function add event listner to all the li elements. for copying color code when user click on color value in body section. this function is only run when page is loaded.
function addCopyFunctionOnColors() {
    const listItems = document.querySelectorAll(".colorList li");

    listItems.forEach((Li) => {
        Li.addEventListener("click", () => {
            const colorElement = Li.lastElementChild;
            navigator.clipboard.writeText(colorElement.dataset.color);
            colorElement.innerText = "Copied"

            setTimeout(() => {
                colorElement.innerText = colorElement.dataset.color;
            }, 1000)
        })
    })
}

// this function display all the colors(Li elements) from localStorages when page is loaded. 
function showColors() {
    // this if is check if savedColors array's length is not zero. if it's true then it remove the hideBody class from bodySecton.
    if (savedColors.length != 0) {
        bodySection.classList.remove("hideBody");
    }
    savedColors.forEach(element => {
        let li = document.createElement("li");

        li.innerHTML = `     <span class="colorBox"  style="background-color: ${element}; border: 1px solid ${element == "#ffffff" ? "#ccc" : element}"></span>
                    <span class="colorCode" data-color="${element}">${element}</span> 
                     `;
        colorList.appendChild(li);
    });
}