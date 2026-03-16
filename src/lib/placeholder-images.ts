export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  cities?: string[];
};

export const PlaceHolderImages: ImagePlaceholder[] = [
  {
    "id": "hero-1",
    "description": "Outdoor advertising billboard 1",
    "imageUrl": "/hero%20section/hero-1.webp",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-2",
    "description": "Outdoor advertising billboard 2",
    "imageUrl": "/hero%20section/hero-2.webp",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-3",
    "description": "Outdoor advertising billboard 3",
    "imageUrl": "/hero%20section/hero-3.webp",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-4",
    "description": "Outdoor advertising billboard 4",
    "imageUrl": "/hero%20section/hero-4.webp",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-5",
    "description": "Outdoor advertising billboard 5",
    "imageUrl": "/hero%20section/hero-5.webp",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-6",
    "description": "Outdoor advertising billboard 6",
    "imageUrl": "/hero%20section/hero-6.webp",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-7",
    "description": "Outdoor advertising billboard 7",
    "imageUrl": "/hero%20section/hero-7.webp",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-8",
    "description": "Outdoor advertising billboard 8",
    "imageUrl": "/hero%20section/hero-8.webp",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-9",
    "description": "Outdoor advertising billboard 9",
    "imageUrl": "/hero%20section/hero-9.webp",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "about-us-image",
    "description": "A professional team in an office setting.",
    "imageUrl": "https://images.unsplash.com/photo-1603201667141-5a2d4c673378",
    "imageHint": "office team"
  },
  {
    "id": "team-work-image",
    "description": "A collaborative team working together in a modern office.",
    "imageUrl": "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
    "imageHint": "team work"
  },
  {
    "id": "media-site-1",
    "description": "A billboard in a prime urban location.",
    "imageUrl": "/amcom/1.jpeg",
    "imageHint": "billboard highway"
  },
  {
    "id": "media-site-2",
    "description": "Advertising space on a public bus.",
    "imageUrl": "/amcom/2.jpeg",
    "imageHint": "bus advertising"
  },
  {
    "id": "media-site-3",
    "description": "A large hoarding overlooking a commercial area.",
    "imageUrl": "/amcom/3.jpeg",
    "imageHint": "hoarding city"
  },
  {
    "id": "media-site-4",
    "description": "A digital billboard at night.",
    "imageUrl": "/amcom/4.jpeg",
    "imageHint": "digital billboard"
  },
  {
    "id": "media-site-5",
    "description": "A billboard in a suburban area.",
    "imageUrl": "/amcom/5.jpeg",
    "imageHint": "billboard street"
  },
  {
    "id": "media-site-6",
    "description": "Street-level outdoor advertising.",
    "imageUrl": "/amcom/6.jpeg",
    "imageHint": "street advertising"
  },
  {
    "id": "coverage-assam",
    "description": "A one-horned rhinoceros in Northeast India.",
    "imageUrl": "/image/rhino.jpg",
    "imageHint": "rhino assam",
    "cities": [
      "Guwahati", "Dibrugarh", "Silchar", "Jorhat", "Tinsukia", 
      "Tezpur", "Nagaon", "Bongaigaon", "Dhubri", "Kokrajhar", 
      "Goalpara", "Mangaldoi", "Udalguri", "Barpeta", "Nalbari", 
      "Karbi Anglong", "Dima Hasao"
    ]
  },
  {
    "id": "coverage-arunachal",
    "description": "A scenic view of Arunachal Pradesh.",
    "imageUrl": "/image/ap.jpg",
    "imageHint": "Arunachal Pradesh",
    "cities": ["Itanagar", "Banderdewa", "Naharlagun", "Ziro", "Pasighat"]
  },
  {
    "id": "coverage-manipur",
    "description": "A scenic view of Manipur.",
    "imageUrl": "/image/manipur.jpg",
    "imageHint": "Manipur landscape",
    "cities": ["Imphal", "Churachandpur", "Thoubal"]
  },
  {
    "id": "coverage-meghalaya",
    "description": "A scenic view of Meghalaya.",
    "imageUrl": "/image/meghalaya.jpg",
    "imageHint": "Meghalaya landscape",
    "cities": ["Shillong", "Tura", "Jowai"]
  },
  {
    "id": "coverage-mizoram",
    "description": "A scenic view of Mizoram.",
    "imageUrl": "/image/Mizoram.webp",
    "imageHint": "Mizoram landscape",
    "cities": ["Aizawl", "Lunglei", "Champhai"]
  },
  {
    "id": "coverage-nagaland",
    "description": "A scenic view of Nagaland.",
    "imageUrl": "/image/Nagaland.jpg",
    "imageHint": "Nagaland landscape",
    "cities": ["Kohima", "Dimapur", "Mokokchung"]
  },
  {
    "id": "coverage-tripura",
    "description": "A scenic view of Tripura.",
    "imageUrl": "/image/tripura.jpg",
    "imageHint": "Tripura landscape",
    "cities": ["Agartala", "Udaipur", "Dharmanagar"]
  },
  {
    "id": "coverage-sikkim",
    "description": "A scenic view of Sikkim.",
    "imageUrl": "/image/sk.jpg",
    "imageHint": "Sikkim mountains",
    "cities": ["Gangtok", "Pelling", "Namchi"]
  },
  {
    "id": "solution-hoarding",
    "description": "A large billboard on a busy city street.",
    "imageUrl": "/amcom/hoarding.JPG",
    "imageHint": "billboard city"
  },
  {
    "id": "solution-unipole",
    "description": "A tall unipole billboard on a highway.",
    "imageUrl": "/amcom/bilboard.JPG",
    "imageHint": "unipole billboard"
  },
  {
    "id": "solution-bus-shelter",
    "description": "An advertisement at a bus shelter on a city street.",
    "imageUrl": "/amcom/bus.jpeg",
    "imageHint": "bus shelter ad"
  },
  {
    "id": "solution-pole-kiosk",
    "description": "Advertising kiosks on street lamp poles.",
    "imageUrl": "/amcom/pole.jpg",
    "imageHint": "pole kiosk"
  },
  {
    "id": "solution-bus",
    "description": "A city bus with an advertisement on its side.",
    "imageUrl": "/amcom/auto.jpeg",
    "imageHint": "bus advertising"
  },
  {
    "id": "solution-mall",
    "description": "Advertising displays inside a modern shopping mall.",
    "imageUrl": "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5",
    "imageHint": "mall advertising"
  },
  {
    "id": "solution-led",
    "description": "A bright LED digital screen advertising in a city center.",
    "imageUrl": "/amcom/led.JPG",
    "imageHint": "led advertising"
  },
  {
    "id": "solution-wall-painting",
    "description": "A large mural painted on the side of a building for advertising.",
    "imageUrl": "/amcom/wall.JPG",
    "imageHint": "mural advertising"
  },
  {
    "id": "solution-retail",
    "description": "A retail promotion setup in a store.",
    "imageUrl": "/amcom/retail.jpeg",
    "imageHint": "retail promotion"
  }
];
