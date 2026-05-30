const c2 = 299792458 ** 2;
const input = document.getElementById('m');

function hitung(){
    const m = Number(input.value);
    const e = m * c2;

    if (m == null || m == 0){
        console.log('Masukkan nilai yang benar');
    } else {
        document.querySelector('.card-container').style.display = "none";
        document.querySelector('.hasil-container').style.display = "flex";
        document.getElementById('massa').textContent = m;
        document.getElementById('c').textContent = c2;
        document.getElementById('e').textContent = e;
    }
}