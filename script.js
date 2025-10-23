// Data Lagu
const favoriteSongs = [
    {
        title: "Apalah (Arti Menunggu)",
        artist: "Raisa",
        reason:"Lagu ini punya makna dalam tapi tetap ringan dinikmati.",
        imageUrl: "raisa.jpg.png", // URL Gambar Cover Raisa
        spotifyUrl: "https://open.spotify.com/intl-id/track/6iBuCdHWsIJ3qCDs50w2lS?si=62e1dc5d343d4288" // Ganti dengan URL Spotify lagu ini
    },
    {
        title: "That Somebody",
        artist: "Rafi Sudirman",
        reason: "Vokal Rafi tulus banget, bikin lagu ini kerasa jujur dan nyentuh.",
        imageUrl: "rafi sudirman.jpg.png", // URL Gambar Cover Rafi Sudirman
        spotifyUrl: "https://open.spotify.com/intl-id/track/0rmhhawrhWNqqZprQTGWWz?si=ec504fd961bd4e6d"
    },
    {
        title: "Rumah Ke Rumah",
        artist: "Hindia",
        reason: "Lagu ini gak cuma enak didengar, tapi nyentuh bagian hati yang capek nyari tempat pulang.",
        imageUrl: "hindia.jpg.jpeg", // URL Gambar Cover Hindia
        spotifyUrl: "https://open.spotify.com/intl-id/track/2wAiFWjRupWmnDkQcu91MF?si=342865bc44bb4a27"
    },
    {
        title: "Cukup",
        artist: "Ziva Magnolya",
        reason: "Vokal Ziva gak cuma indah dia bikin rasa sakit itu terasa elegan, tenang, tapi ngena.",
        imageUrl: "ziva.jpg.png", // URL Gambar Cover Ziva Magnolya
        spotifyUrl: "https://open.spotify.com/intl-id/track/5zSJzkLYPRtqJvnnPuEc8V?si=ae2342e52406438b"
    },
    {
        title: "Best Part (Feat.H.E.R.)",
        artist: "Daniel Caesar,H.E.R.",
        reason: "Kolaborasi vokal Daniel Caesar dan H.E.R. sangat serasi, lembut, dan memukau.",
        imageUrl: "daniel.jpg.jpeg", // URL Gambar Cover Daniel Caesar,H.E.R.
        spotifyUrl: "https://open.spotify.com/intl-id/track/1Q7EgiMOuwDcB0PJC6AzON?si=0b9946b3a795464a"
    },
    {
        title: "Serba Salah",
        artist: "Raisa",
        reason: "Suara Raisa yang lembut, kuat, dan emosional berhasil menyampaikan perasaan serba salah dengan mendalam.",
        imageUrl: "raisa.jpg.png", // URL Gambar Cover Raisa
        spotifyUrl: "https://open.spotify.com/intl-id/track/3jMXORZIqN8biiXVJXP3vk?si=03dcf0eafe9d4e83"
    },
    {
        title: "Dan...",
        artist: "Sheila On 7",
        reason: "Musik mereka secara umum memiliki melodi yang ringan, mudah dicerna, dan gampang dinyanyikan.",
        imageUrl: "Dan___.jpeg", // URL Gambar Cover Sheila On 7
        spotifyUrl: "https://open.spotify.com/intl-id/track/1MdjZzEInrmDBXf8zs0nKS?si=ea825f700b4a477b"
    },
     {
        title: "Tampar",
        artist: "Juicy Luicy",
        reason: "Meskipun liriknya penuh kepedihan, musik yang disajikan oleh Juicy Luicy cenderung santai, ringan, dan menyenangkan.",
        imageUrl: "Tampar - Juicy Luicy.jpeg", // URL Gambar Cover Juicy Luicy
        spotifyUrl: "https://open.spotify.com/intl-id/track/2RHm5IDIZ8fYRGzBIo7exV?si=9c4a8133bd2146e1"
    },

];

// Fungsi untuk membuat kartu (card) HTML dari data lagu
function createMusicCard(song) {
    // Membuat elemen div utama untuk kartu
    const card = document.createElement('div');
    card.classList.add('music-card');

    // Menggunakan template literal untuk membuat struktur HTML di dalam kartu
    card.innerHTML = `
        <div class="card-header">
            <a href="${song.spotifyUrl}" target="_blank">
                <img src="${song.imageUrl}" alt="Cover ${song.title}" class="album-cover">
            </a>
            <div class="song-info">
                <a href="${song.spotifyUrl}" target="_blank" class="song-title">${song.title}</a>
                <p class="song-artist">${song.artist}</p>
            </div>
        </div>
        <div class="card-body">
            <p class="alasan-label">Alasan Suka</p>
            <p class="alasan-suka">${song.reason}</p>
        </div>
    `;
    
    return card;
}

// Menjalankan fungsi setelah DOM dimuat
document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('music-grid');
    
    // Loop melalui array favoriteSongs dan tambahkan kartu ke kontainer
    favoriteSongs.forEach(song => {
        const cardElement = createMusicCard(song);
        gridContainer.appendChild(cardElement);
    });
});