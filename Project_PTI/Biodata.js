const searchInput = document.getElementById("searchInput");
const semuaKartu = document.querySelectorAll(".Mahasiswa");

searchInput.addEventListener("input",function(){
    const kataKunci = searchInput.value.toLowerCase();

    semuaKartu.forEach(function(kartu){
        const nama = kartu.querySelector("h3").textContent.toLowerCase ();

        if(nama.includes(kataKunci)){
            kartu.style.display = "block";
        }
        else{
            kartu.style.display = "none";
        }
    });
});