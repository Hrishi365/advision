
export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  cities?: string[];
};

export const PlaceHolderImages: ImagePlaceholder[] = [
  {
    "id": "hero-billboard",
    "description": "Outdoor advertising billboard 1",
    "imageUrl": "/image/ad1.jpg",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-billboard-2",
    "description": "Outdoor advertising billboard 2",
    "imageUrl": "/image/ad2.jpg",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "hero-billboard-3",
    "description": "Outdoor advertising billboard 3",
    "imageUrl": "/image/ad3.jpg",
    "imageHint": "outdoor advertising"
  },
  {
    "id": "about-us-image",
    "description": "A professional team in an office setting.",
    "imageUrl": "https://images.unsplash.com/photo-1603201667141-5a2d4c673378",
    "imageHint": "office team"
  },
  {
    "id": "media-site-1",
    "description": "A billboard in a prime urban location.",
    "imageUrl": "https://images.unsplash.com/photo-1708674282655-3637d492dc74",
    "imageHint": "billboard highway"
  },
  {
    "id": "media-site-2",
    "description": "Advertising space on a public bus.",
    "imageUrl": "https://images.unsplash.com/photo-1763525398085-1a8f99182768",
    "imageHint": "bus advertising"
  },
  {
    "id": "media-site-3",
    "description": "A large hoarding overlooking a commercial area.",
    "imageUrl": "https://images.unsplash.com/photo-1647345009661-91dd6a5da03e",
    "imageHint": "hoarding city"
  },
  {
    "id": "media-site-4",
    "description": "A digital billboard at night.",
    "imageUrl": "https://images.unsplash.com/photo-1725111503088-6b90a4493976",
    "imageHint": "digital billboard"
  },
  {
    "id": "media-site-5",
    "description": "A billboard in a suburban area.",
    "imageUrl": "https://images.unsplash.com/photo-1599724439713-b6a8067f280e",
    "imageHint": "billboard street"
  },
  {
    "id": "media-site-6",
    "description": "Street-level outdoor advertising.",
    "imageUrl": "https://images.unsplash.com/photo-1759689843207-e193168bf0c7",
    "imageHint": "street advertising"
  },
    {
      "id": "coverage-assam",
      "description": "A one-horned rhinoceros in Assam.",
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
      "id": "solution-tram",
      "description": "An advertisement on the side of a city tram.",
      "imageUrl": "https://images.unsplash.com/photo-1570126352937-2349bf41a153",
      "imageHint": "tram advertising"
    },
    {
      "id": "solution-hoarding",
      "description": "A large billboard on a busy city street.",
      "imageUrl": "https://images.unsplash.com/photo-1637461281423-c707dfd12178",
      "imageHint": "billboard city"
    },
    {
      "id": "solution-bus-shelter",
      "description": "An advertisement at a bus shelter on a city street.",
      "imageUrl": "https://images.unsplash.com/photo-1599818496411-1372e9455920",
      "imageHint": "bus shelter ad"
    },
    {
      "id": "solution-bus",
      "description": "A city bus with an advertisement on its side.",
      "imageUrl": "https://images.unsplash.com/photo-1763525398085-1a8f99182768",
      "imageHint": "bus advertising"
    },
    {
      "id": "solution-wall-painting",
      "description": "A large mural painted on the side of a building for advertising.",
      "imageUrl": "https://images.unsplash.com/photo-160751376974-3c4c7b8a8b8f",
      "imageHint": "mural advertising"
    },
    {
      "id": "solution-auto-rickshaw",
      "description": "An auto rickshaw with an advertisement on the back.",
      "imageUrl": "https://images.unsplash.com/photo-1618524687552-3d8dbe706c48",
      "imageHint": "auto rickshaw ad"
    }
];
