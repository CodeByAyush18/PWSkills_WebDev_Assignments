// Q6. Playlist Management System using Closures

// Task 1: Creates a function that returns a closure (the playlist manager)
function createPlaylist(playlistName) {
    const songs = []; // Private array retained by the closure

    // The inner object/methods are the closure
    return {
        // Closure method to add a song
        add: (song, artist) => {
            songs.push({ song, artist });
        },
        // Closure method to list songs
        list: () => {
            if (songs.length === 0) {
                console.log(`${playlistName} Playlist: is empty.`);
                return;
            }
            const songList = songs.map(s => `${s.song} by ${s.artist}`).join(', ');
            console.log(`${playlistName} Playlist: ${songList}`);
        }
    };
}

// Task 2: Function to interact with the playlist closure's 'add' method
function addSong(playlistManager, songName, artist) {
    playlistManager.add(songName, artist);
}

// Task 3: Function to interact with the playlist closure's 'list' method
function listSongs(playlistManager) {
    playlistManager.list();
}

// --- Testing ---
const myPlaylist = createPlaylist("My Favorites");

addSong(myPlaylist, "Song1", "KK");
addSong(myPlaylist, "Song2", "Shreya Ghoshal");
addSong(myPlaylist, "Song3", "Sonu Nigam");

console.log('\n--- Q6 Playlist Management Test ---');
listSongs(myPlaylist); 
// Expected Output: My Favorites Playlist: Song1 by Artist1, Song2 by Artist2, Song3 by Artist3