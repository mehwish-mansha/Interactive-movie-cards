let movieCard = [
    {
        title: "Tangled",
        rating: 4.3,
        description: "A Disney animated film about a young woman named Rapunzel who has been locked in a tower since birth.",       
        image: "./resources/Tangled.jfif"
    },
    {
        title: "Zootopia",
        rating: 4.5,
        description: "A cute animated film about a rabbit and a fox solving a mystery in a world of talking animals.",
        image: "./resources/Zootropolis  2016 ‧ Animation_Comedy.jfif"
    },
    {
        title: "Finding Nemo",
        rating: 4.2,
        description: "A young clownfish named Nemo gets caught in a net and is taken to a dentist's office.",
        image: "./resources/Finding Nemo.jfif"
    },
    {
        title: "Toy Story",
        rating: 4.4,
        description: "A story about a boy and his toys that come to life and go on an adventure.",
        image: "./resources/Toy Story (1995).jfif"
    },
    {
        title: "The Lion King",
        rating: 4.6,
        description: "A Disney animated film about a young lion named Simba who must reclaim his throne as king of the Pride Lands.",
        image: "./resources/lion king.jfif"
    },
    {
        title: "TMonsters, Inc.",
        rating: 4.3,
        description: "A story about monsters who generate their city's power by scaring children, but things change when a new monster named Mike moves in.",
        image: "./resources/Monsters, Inc_ 👹.jfif"

    },
    {
        title: "Moana",
        rating: 4.4,
        description: "A Disney animated film about a young Polynesian girl who sets out on a journey to save her people.",      
        image: "./resources/Moana- Nov 2016.jfif"
    },
    {
        title: "Avatar: The Way of Water",
        rating: 4.5,
        description: "A sequel to the 2009 film Avatar, set in the same fictional universe.",
        image: "./resources/Avatar the way of water Movie Poster Design.jfif"
    },
    {
        title: "Coco",
        rating: 4.6,
        description: "A young boy   named Miguel embarks on a journey to the Land of the Dead to discover his family's history.",
        image: "./resources/Disney COCO 2017_ family movie poster.jfif"
    },
    {
        title: "The Croods",
        rating: 4.1,
        description: "An animated film about a prehistoric family who must leave their cave and explore the world outside.",
        image: "./resources/The croods.jfif"
    },
    {
        title:"Abominable",
        rating:4.3,
        description:"A young girl discovers a Yeti on the roof of her apartment building and embarks on a journey to help him return to his family.",
        image:"./resources/abominable.jfif"
    },
    {
        title:"Raya and the Last Dragon",
        rating:4.4,
        description:"A young warrior named Raya sets out on a quest to find the last dragon and save her kingdom from an ancient evil.",
        image:"./resources/rava.jfif"
    },
    {
        title: "Brave",
        rating: 4.2,
        description: "A Scottish princess named Merida defies tradition and sets out on a journey to change her fate.",
        image: "./resources/brave.jfif"
    },
    {
        title:"Shrek",
        rating:4.5,
        description:"An ogre named Shrek goes on a quest to rescue a princess and ends up finding true love.",
        image:"./resources/Shrek (2001).jfif"
    },
    {
        title: "Mulan",
        rating: 4.3,
        description: "A young Chinese princess named Mulan takes on the role of a warrior to protect her country.",
        image: "./resources/mulan.jfif"
    },
    {
        title: "Turning Red",
        rating: 4.1,
        description: "A young girl named Red turns into a giant pink blob and goes on a journey to find her true self.",            
        image: "./resources/Wallpaper Disney Pixar Turning Red.jfif"
    },
    {
        title: "Zootopia",
        rating: 4.5,
        description: "A cute animated film about a rabbit and a fox solving a mystery in a world of talking animals.",
        image: "./resources/Zootropolis  2016 ‧ Animation_Comedy.jfif"
    },
    {
        title: "Drifting Home",
        rating: 4.0,
        description: "A group of kids get stranded on a drifting apartment building and must find their way back home.",
        image: "./resources/drfiting home.jfif"
    },
    {
        title: "Encanto",
        rating: 4.4,
        description: "A magical family in Colombia must come together to save their home from destruction.",
        image: "./resources/encanto.jfif"
    },
    {
        title: "Ferdinand",
        rating: 4.2,
        description: "A gentle bull named Ferdinand goes on a journey to find his place in the world.",
        image: "./resources/ferdinand.jfif"
    }
]

movieCard.map((movie)=>{
    let card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML += `
        <div class="movie-info">
            <div class="card-front card-face">
            <img src="${movie.image}" alt="${movie.title}">
            <h3 class="title">${movie.title}</h3>
            </div>
            <div class="card-back card-face">
                <p class="rating">${movie.rating} ⭐</p>
                <p class="description">${movie.description}</p>
            </div>
        </div>
    `;
    card.dataset.rating = movie.rating;
    document.querySelector('.movie-container').appendChild(card);
});

const filter = document.getElementById('ratingFilter');
const cards = document.querySelectorAll('.movie-card');

filter.addEventListener('change', () => {
  const minRating = parseFloat(filter.value);

  cards.forEach(card => {
    const cardRating = parseFloat(card.dataset.rating);
    if (cardRating >= minRating) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});
