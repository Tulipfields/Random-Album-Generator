console.log("JS loaded!");
const rnbAlbums = [
    {
      cover: "https://albumartexchange.com/covers/472835-confessions",  
      albumName: "Confessions",
      artist: "Usher",
    },
    {
      cover: "https://upload.wikimedia.org/wikipedia/en/2/28/Channel_ORANGE.jpg",  
      albumName: "Channel Orange",
      artist: "Frank Ocean",
    },
    {
      cover: "https://upload.wikimedia.org/wikipedia/en/8/83/AliciaKeys-SongsInAMinor-music-album.jpg",  
      albumName: "Songs in A Minor",
      artist: "Alicia Keys",
    },
    {
      cover: "https://upload.wikimedia.org/wikipedia/en/c/c4/Beyoncé_-_B%27Day.png",  
      albumName: "B'Day",
      artist: "Beyoncé",
    },
    {
      cover: "https://upload.wikimedia.org/wikipedia/en/thumb/a/ae/Drake_-_Take_Care_cover.jpg/250px-Drake_-_Take_Care_cover.jpg",  // placeholder URL
      albumName: "Take Care",
      artist: "Drake",
    },
    {
      cover: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/Good_Girl_Gone_Bad.png/250px-Good_Girl_Gone_Bad.png",  // placeholder URL
      albumName: "Good Girl Gone Bad",
      artist: "Rihanna",
    },
    {
      cover: "https://upload.wikimedia.org/wikipedia/en/6/6b/Janet_Jackson_–_The_Velvet_Rope_%28Official_Album_Cover%29.png",  // placeholder URL
      albumName: "The Velvet Rope",
      artist: "Janet Jackson",
    },
    {
      cover: "https://upload.wikimedia.org/wikipedia/en/4/4d/Black_Messiah.jpg",  // placeholder URL
      albumName: "Black Messiah",
      artist: "D’Angelo and The Vanguard",
    },
    {
      cover: "https://upload.wikimedia.org/wikipedia/vi/6/67/Amy_Winehouse_-_Back_to_Black_%28album%29.png",  // placeholder URL
      albumName: "Back to Black",
      artist: "Amy Winehouse",
    },
    {
      cover: "https://upload.wikimedia.org/wikipedia/en/d/dc/HEAUX-TALES-ep-cover.jpg",  // placeholder URL
      albumName: "Heaux Tales",
      artist: "Jazmine Sullivan",
    },
  ];
  
  // function to randomise an album

const randomAlb = () => {  
      const randomIndex = Math.floor(Math.random() * rnbAlbums.length)
      const album = rnbAlbums[randomIndex];
      
      document.getElementById("cover").src = album.cover;
      document.getElementById("albumTitle").textContent = album.albumName;
      document.getElementById("artistCard").textContent = album.artist;
};

const rnbButton = document.querySelectorAll('.genre')[4];

// attach the click event
rnbButton.addEventListener('click', randomAlb);

document.getElementById('restart').addEventListener("click", () => {
    window.location.reload();
  });