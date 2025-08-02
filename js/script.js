let connected = "non";
var alertBtn = document.querySelector('.alert-btn');

if (connected == "oui") {
    alertBtn.addEventListener('click', function() {
        alert('Les secouristes proches ont été alertés !');
    });
}else {
    alertBtn.addEventListener('click', function afficher(event) {
        var boite = document.querySelector(".boite");
        boite.classList.toggle('active');
    });
}

function afficher(event) {
    var boite = document.querySelector(".boite");
    boite.classList.toggle('active');
}


document.addEventListener('DOMContentLoaded', () => {
    const mainElement = document.getElementById('main-background');
    const images = [
        'url("images/first.png")',
        'url("images/second.png")',
        'url("images/third.png")',
    ];

    if (!mainElement) {
        console.error('L\'élément avec l\'ID "main-background" n\'a pas été trouvé.');
        return;
    }

    let currentIndex = 0;

    function changeBackgroundImage() {
        mainElement.style.backgroundImage = images[currentIndex];
        currentIndex = (currentIndex + 1) % images.length;
    }

    setInterval(changeBackgroundImage, 6000);
    changeBackgroundImage();
});
