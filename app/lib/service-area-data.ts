export type ServiceArea = {
  name: string;
  slug: string;
  summary: string;
};

export type ServiceAreaSegment = {
  name: string;
  areas: ServiceArea[];
};

export const serviceAreaSegments: ServiceAreaSegment[] = [
  {
    name: "Seattle Neighborhoods",
    areas: [
      {
        name: "West Seattle",
        slug: "west-seattle",
        summary: "Lawn, landscape, and hardscape services throughout West Seattle.",
      },
      {
        name: "Alki",
        slug: "alki",
        summary: "Lawn care, hardscaping, and landscaping for Alki homes and properties near Alki Beach and Alki Point.",
      },
      {
        name: "Delridge",
        slug: "delridge",
        summary: "Lawn care, hardscaping, and landscaping for Delridge homes near Delridge Playfield and Delridge Community Center.",
      },
      {
        name: "Fauntleroy",
        slug: "fauntleroy",
        summary: "Lawn care, hardscaping, and landscaping for Fauntleroy homes near Lincoln Park and Fauntleroy Park.",
      },
      {
        name: "Admiral",
        slug: "admiral",
        summary: "Lawn care, hardscaping, and landscaping for Admiral District homes near Hiawatha Playfield and Hiawatha Community Center.",
      },
      {
        name: "Ballard",
        slug: "ballard",
        summary: "Landscape design and maintenance support for Ballard properties.",
      },
      {
        name: "Loyal Heights",
        slug: "loyal-heights",
        summary: "Lawn care, hardscaping, and landscaping for Loyal Heights homes near Loyal Heights Playfield and Loyal Heights Community Center.",
      },
      {
        name: "Sunset Hill",
        slug: "sunset-hill",
        summary: "Lawn care, hardscaping, and landscaping for Sunset Hill homes near Sunset Hill Park and Loyal Heights Playfield.",
      },
      {
        name: "Old Ballard",
        slug: "old-ballard",
        summary: "Lawn care, hardscaping, and landscaping for Old Ballard homes near Ballard Commons Park and Ballard Playground.",
      },
      {
        name: "Othello",
        slug: "othello",
        summary: "Lawn care, hardscaping, and landscaping for Othello homes near Othello Playground and Othello Station.",
      },
      {
        name: "Capitol Hill",
        slug: "capitol-hill",
        summary: "Detail-focused outdoor services for homes and multifamily lots.",
      },
      {
        name: "Fremont",
        slug: "fremont",
        summary: "Practical landscaping and scheduled lawn care for Fremont clients.",
      },
      {
        name: "Green Lake",
        slug: "green-lake",
        summary: "Planting, lawn care, and hardscape updates near Green Lake.",
      },
      {
        name: "Whittier Heights",
        slug: "whittier-heights",
        summary: "Lawn care, hardscaping, and landscaping for Whittier Heights homes in northwest Seattle.",
      },
      {
        name: "Phinney Ridge",
        slug: "phinney-ridge",
        summary: "Lawn care, hardscaping, and landscaping for Phinney Ridge homes in north Seattle.",
      },
      {
        name: "Magnolia",
        slug: "magnolia",
        summary: "Seattle climate-friendly landscape care and installation in Magnolia.",
      },
      {
        name: "Queen Anne",
        slug: "queen-anne",
        summary: "Professional lawn and landscape service for Queen Anne properties.",
      },
      {
        name: "Seward Park",
        slug: "seward-park",
        summary: "Lawn care, hardscaping, and landscaping for Seward Park homes near Lake Washington.",
      },
      {
        name: "Beacon Hill",
        slug: "beacon-hill",
        summary: "Reliable property maintenance and landscape improvements in Beacon Hill.",
      },
      {
        name: "Madrona",
        slug: "madrona",
        summary: "Custom landscape enhancements and recurring maintenance in Madrona.",
      },
      {
        name: "Mount Baker",
        slug: "mount-baker",
        summary: "Lawn care, hardscaping, and landscaping for Mount Baker homes and hillside properties.",
      },
      {
        name: "Rainier Valley",
        slug: "rainier-valley",
        summary: "Seasonal cleanup, lawn care, and planting services in Rainier Valley.",
      },
      {
        name: "Rainier Beach",
        slug: "rainier-beach",
        summary: "Lawn care, hardscaping, and landscaping for Rainier Beach homes near Rainier Beach Playfield and Be'er Sheva Park.",
      },
      {
        name: "South Park",
        slug: "south-park",
        summary: "Landscaping, lawn care, and hardscaping in South Park.",
      },
      {
        name: "Highland Park",
        slug: "highland-park",
        summary: "Lawn care, hardscaping, and landscaping for Highland Park homes near Highland Park Playground and Riverview Playfield.",
      },
      {
        name: "Georgetown",
        slug: "georgetown",
        summary: "Small-lot landscaping, hardscaping, and frontage upkeep in Georgetown.",
      },
      {
        name: "Columbia City",
        slug: "columbia-city",
        summary: "Lawn care, hardscaping, and landscaping for Columbia City homes and historic-district properties.",
      },
    ],
  },
  {
    name: "South of Seattle",
    areas: [
      {
        name: "White Center",
        slug: "white-center",
        summary: "Residential and commercial landscaping support in White Center.",
      },
      {
        name: "Burien",
        slug: "burien",
        summary: "Landscape planning, hardscape, and yard maintenance in Burien.",
      },
      {
        name: "Tukwila",
        slug: "tukwila",
        summary: "Reliable lawn and hardscape services for Tukwila-area properties.",
      },
      {
        name: "Renton",
        slug: "renton",
        summary: "Full-service landscaping and scheduled maintenance in Renton.",
      },
      {
        name: "Des Moines",
        slug: "des-moines",
        summary: "Outdoor upgrades and recurring lawn care in Des Moines.",
      },
      {
        name: "Kent",
        slug: "kent",
        summary: "Landscape services for homes and businesses across Kent.",
      },
      {
        name: "Normandy Park",
        slug: "normandy-park",
        summary: "Premium landscaping and property upkeep in Normandy Park.",
      },
      {
        name: "SeaTac",
        slug: "seatac",
        summary: "Lawn care, hardscaping, and landscaping for SeaTac homes and properties.",
      },
      {
        name: "Federal Way",
        slug: "federal-way",
        summary: "Lawn care, hardscaping, and landscaping for Federal Way homes and properties.",
      },
    ],
  },
];

export const allServiceAreas = serviceAreaSegments.flatMap((segment) => segment.areas);

export function getServiceAreaBySlug(areaSlug: string) {
  return allServiceAreas.find((area) => area.slug === areaSlug);
}
