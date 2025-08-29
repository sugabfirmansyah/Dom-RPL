// Dapatkan referensi ke elemen-elemen DOM
const inputOlahraga = document.getElementById('olahraga-input');
const tombolTambah = document.getElementById('add-button');
const daftarOlahraga = document.getElementById('olahraga-list');
 
// Fungsi untuk menambahkan olahraga baru
function tambahOlahraga() {
    // Ambil nilai dari input, hapus spasi di awal dan akhir
    const namaOlahraga = inputOlahraga.value.trim();
 
    // Pastikan input tidak kosong
    if (namaOlahraga === '') {
        alert('Masukkan nama olahraga terlebih dahulu!');
        return;
    }
 
    // 1. Buat elemen <li> baru
    const itemBaru = document.createElement('li');
 
    // 2. Tambahkan teks ke dalam <li>
    itemBaru.textContent = namaOlahraga;
 
    // 3. Buat tombol hapus
    const tombolHapus = document.createElement('button');
    tombolHapus.textContent = 'Hapus';
    tombolHapus.classList.add('delete-btn');
 
    // Tambahkan event listener untuk tombol hapus
    tombolHapus.addEventListener('click', function() {
        // Hapus elemen induk (yaitu <li>)
        daftarOlahraga.removeChild(itemBaru);
    });
 
    // 4. Masukkan tombol hapus ke dalam <li>
    itemBaru.appendChild(tombolHapus);
 
    // 5. Masukkan <li> ke dalam daftar olahraga
    daftarOlahraga.appendChild(itemBaru);
 
    // 6. Kosongkan kembali input setelah menambahkan
    inputOlahraga.value = '';
    inputOlahraga.focus(); // Fokuskan kembali kursor ke input
}
 
// Dengarkan event 'click' pada tombol 'Tambah'
tombolTambah.addEventListener('click', tambahOlahraga);
 
// Dengarkan event 'keydown' pada input (untuk Enter)
inputOlahraga.addEventListener('keydown', function(event) {
    // Periksa apakah tombol yang ditekan adalah 'Enter' (kode 13)
    if (event.key === 'Enter') {
        tambahOlahraga();
    }
});