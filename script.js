

let rotateX = 0;
$(".dot").on("click", function () {
    let index = $(this).data("index");

    rotateX = index * 120;

    $(".carousel-inner").css("transform", `rotateX(-${rotateX}deg)`);

    $(".dot").removeClass("active");
    $(this).addClass("active");
});



let rotateY = 0;


$(".dot").on("click", function () {
    let index = $(this).data("index");

    rotateY = index * 120;

    $(".carousel-inner").css("transform", `rotateY(-${rotateY}deg)`);

    $(".dot").removeClass("active");
    $(this).addClass("active");
});