// Select Landinf Page Element
let landingPage = document.querySelector(".landing-page");


// Get imgsArray Of Imge
let imgsArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];
setInterval(() => {


    //Get Random Number   
    let randomNumber = Math.floor(Math.random() * imgsArray.length);

    // Change Background Image Url
    landingPage.style.backgroundImage = 'url("imgs/' + imgsArray[randomNumber] + '")';




}, 10000);

// Creat Popup whith The Image
let ourGallery = document.querySelectorAll(".gallery img");

ourGallery.forEach(img => {
    img.addEventListener('click', (e) => {
        //Create Overlay Element
        let overlay = document.createElement("div");

        //Add Class To Overlay
        overlay.className = 'popup-overlay';

        //Append Overlay To The Body
        document.body.appendChild(overlay);
        // Cteate The Popup Box
        let popupBox = document.createElement("div");

        // Add Class To The Popup Box
        popupBox.className = 'popup-box';
                if (img.alt !== null) {
            //Create Heading
            let imgHeading = document.createElement("h3");

            // Create Text For Heading
            let imgText = document.createTextNode(img.alt);

            //Appemd The Text To The Headig
            imgHeading.appendChild(imgText);

            //Append The Heading To The Popup Box
            popupBox.appendChild(imgHeading);

        }

        //Create The Image
        let popupImage = document.createElement("img");
        //Set Image Source
        popupImage.src = img.src;

        // Add Image To Popup Box
        popupBox.appendChild(popupImage);
        //Append The Popup Box To Body
        document.body.appendChild(popupBox);

        //Create The Close Span
        let closeButtom = document.createElement("span");

        let closeButtomText = document.createTextNode("X");

        //Append Text To Close Button
        closeButtom.appendChild(closeButtomText);

        //Add Class To Close Button
        closeButtom.className = 'close-button';
        // Add close Button To The Popup Box
        popupBox.appendChild(closeButtom);
    });
});

//Close Popup
document.addEventListener("click", function(e){
    if(e.target.className == 'close-button'){
        //Remove The Current Popup
        e.target.parentNode.remove();
        //Remove Overlay
        document.querySelector(".popup-overlay").remove();
    }
})