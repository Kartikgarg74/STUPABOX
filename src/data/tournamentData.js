// Sports tournament data
export const sports = [
  'Cricket',
  'Football',
  'Badminton',
  'Running',
  'Gym',
  'Cycling',
  'Swimming',
  'Kabaddi',
  'Yoga',
  'Basketball',
  'Chess',
  'Table Tennis'
];

export const competitionLevels = [
  'Corporate',
  'School',
  'College/University',
  'Club/Academy',
  'District',
  'State',
  'Zonal/Regional',
  'National',
  'International',
  'Local'
];

// Sample tournament data
export const tournaments = [
  {
    id: 1,
    tournament_name: "ICC Men's T20 World Cup",
    sport: "Cricket",
    level: "International",
    start_date: "2025-10-01",
    end_date: "2025-10-28",
    official_url: "https://www.t20worldcup.com/",
    streaming_partners: ["Disney+ Hotstar", "Star Sports", "ESPN+"],
    tournament_image: "https://resources.pulse.icc-cricket.com/ICC/photo/2023/06/23/6dcaf284-a890-4924-8f47-c13b50b44252/T20WC-logo.png",
    summary: "The ICC Men's T20 World Cup features top cricket teams from around the globe competing in the fastest format of the game."
  },
  {
    id: 2,
    tournament_name: "FIFA World Cup",
    sport: "Football",
    level: "International",
    start_date: "2026-06-10",
    end_date: "2026-07-12",
    official_url: "https://www.fifa.com/fifaplus/en/tournaments/mens/worldcup/2026",
    streaming_partners: ["Sony LIV", "ESPN", "Fox Sports"],
    tournament_image: "https://digitalhub.fifa.com/transform/752788b4-fbec-43c2-a43c-667cac21190d/FWC-2026-OV-Bid-Mark-White-Backgound-A",
    summary: "The most prestigious football tournament featuring 48 national teams competing for the world championship."
  },
  {
    id: 3,
    tournament_name: "All England Open Badminton Championships",
    sport: "Badminton",
    level: "International",
    start_date: "2026-03-15",
    end_date: "2026-03-21",
    official_url: "https://www.allenglandbadminton.com/",
    streaming_partners: ["BWF TV", "BBC Sport"],
    tournament_image: "https://img.olympics.com/images/image/private/t_s_w960/t_s_16_9_g_auto/f_auto/primary/zufslkpodolsvpgmskcc",
    summary: "One of the oldest and most prestigious badminton tournaments in the world."
  },
  {
    id: 4,
    tournament_name: "Boston Marathon",
    sport: "Running",
    level: "International",
    start_date: "2026-04-20",
    end_date: "2026-04-20",
    official_url: "https://www.baa.org/",
    streaming_partners: ["NBC Sports", "Olympic Channel"],
    tournament_image: "https://d3laewezlz9ul2.cloudfront.net/wp-content/uploads/2020/04/07134224/boston-marathon.jpg",
    summary: "The world's oldest annual marathon and one of the most prestigious road races."
  },
  {
    id: 5,
    tournament_name: "Mr. Olympia",
    sport: "Gym",
    level: "International",
    start_date: "2025-09-25",
    end_date: "2025-09-28",
    official_url: "https://mrolympia.com/",
    streaming_partners: ["ESPN", "Bodybuilding.com"],
    tournament_image: "https://cdn.shopify.com/s/files/1/0602/3115/0489/files/MRO_Logo_BLUE_NA_2000x.png",
    summary: "The most prestigious bodybuilding competition in the world."
  },
  {
    id: 6,
    tournament_name: "Tour de France",
    sport: "Cycling",
    level: "International",
    start_date: "2026-07-01",
    end_date: "2026-07-23",
    official_url: "https://www.letour.fr/en/",
    streaming_partners: ["Eurosport", "NBC Sports", "ITV"],
    tournament_image: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c8/Tour_de_France_logo.svg/1200px-Tour_de_France_logo.svg.png",
    summary: "The world's most famous and prestigious cycling race covering around 3,500 kilometers."
  },
  {
    id: 7,
    tournament_name: "FINA World Aquatics Championships",
    sport: "Swimming",
    level: "International",
    start_date: "2025-07-19",
    end_date: "2025-08-04",
    official_url: "https://www.fina.org/",
    streaming_partners: ["Olympic Channel", "NBC Sports"],
    tournament_image: "https://upload.wikimedia.org/wikipedia/en/3/30/World_Aquatics_Championships_logo.png",
    summary: "Biennial aquatics competition featuring swimming, diving, water polo, and synchronized swimming."
  },
  {
    id: 8,
    tournament_name: "Pro Kabaddi League",
    sport: "Kabaddi",
    level: "National",
    start_date: "2025-10-05",
    end_date: "2025-12-28",
    official_url: "https://www.prokabaddi.com/",
    streaming_partners: ["Disney+ Hotstar", "Star Sports"],
    tournament_image: "https://upload.wikimedia.org/wikipedia/en/2/2b/Pro_Kabaddi_League_Logo.png",
    summary: "India's premier kabaddi league featuring the best talent from across the country and international players."
  },
  {
    id: 9,
    tournament_name: "International Yoga Day Competition",
    sport: "Yoga",
    level: "International",
    start_date: "2026-06-21",
    end_date: "2026-06-21",
    official_url: "https://yoga.ayush.gov.in/",
    streaming_partners: ["YouTube", "Doordarshan"],
    tournament_image: "/images/Yoga.jpg",
    summary: "Global yoga competition held annually on International Yoga Day featuring participants from around the world."
  },
  {
    id: 10,
    tournament_name: "NBA Finals",
    sport: "Basketball",
    level: "National",
    start_date: "2026-06-01",
    end_date: "2026-06-18",
    official_url: "https://www.nba.com/finals",
    streaming_partners: ["ESPN", "ABC", "NBA TV"],
    tournament_image: "https://cdn.nba.com/manage/2020/10/Finals-2021-admin-logo.png",
    summary: "The annual championship series of the National Basketball Association (NBA)."
  },
  {
    id: 11,
    tournament_name: "FIDE World Chess Championship",
    sport: "Chess",
    level: "International",
    start_date: "2025-11-10",
    end_date: "2025-12-02",
    official_url: "https://www.fide.com/",
    streaming_partners: ["Chess.com", "FIDE YouTube"],
    tournament_image: "https://images.chesscomfiles.com/uploads/v1/news/1083579.be8ad186.630x354o.c71d3a3dcc65.png",
    summary: "Biennial chess tournament that determines the World Chess Champion."
  },
  {
    id: 12,
    tournament_name: "ITTF World Table Tennis Championships",
    sport: "Table Tennis",
    level: "International",
    start_date: "2025-05-17",
    end_date: "2025-05-26",
    official_url: "https://www.ittf.com/",
    streaming_partners: ["ITTF TV", "Eurosport"],
    tournament_image: "https://upload.wikimedia.org/wikipedia/en/5/53/ITTF_Logo.png",
    summary: "Annual competition featuring the world's best table tennis players competing for individual and team titles."
  },
  {
    id: 13,
    tournament_name: "Corporate Cricket League",
    sport: "Cricket",
    level: "Corporate",
    start_date: "2025-09-15",
    end_date: "2025-09-30",
    official_url: "https://corporatecricketleague.com/",
    streaming_partners: ["YouTube"],
    tournament_image: "https://example.com/ccl_logo.png",
    summary: "Annual cricket tournament for corporate teams showcasing talent from leading companies."
  },
  {
    id: 14,
    tournament_name: "Inter-School Football Championship",
    sport: "Football",
    level: "School",
    start_date: "2025-11-05",
    end_date: "2025-11-20",
    official_url: "https://schoolsports.org/football",
    streaming_partners: ["Local Sports Network"],
    tournament_image: "https://example.com/school_football.png",
    summary: "Prestigious football tournament for school teams competing for regional championship."
  },
  {
    id: 15,
    tournament_name: "University Badminton Championships",
    sport: "Badminton",
    level: "College/University",
    start_date: "2025-08-10",
    end_date: "2025-08-15",
    official_url: "https://universitysports.org/badminton",
    streaming_partners: ["University Sports Network"],
    tournament_image: "https://example.com/university_badminton.png",
    summary: "Annual badminton tournament featuring top university players competing for individual and team honors."
  },
  {
    id: 16,
    tournament_name: "District Chess Tournament",
    sport: "Chess",
    level: "District",
    start_date: "2025-10-25",
    end_date: "2025-10-26",
    official_url: "https://districtchess.org/",
    streaming_partners: ["Local Chess Association YouTube"],
    tournament_image: "https://example.com/district_chess.png",
    summary: "District-level chess competition for all age groups with qualification for state championships."
  }
];

// For stats display
export const sportStats = [
  { name: 'Cricket', count: tournaments.filter(t => t.sport === 'Cricket').length },
  { name: 'Football', count: tournaments.filter(t => t.sport === 'Football').length },
  { name: 'Badminton', count: tournaments.filter(t => t.sport === 'Badminton').length },
  { name: 'Running', count: tournaments.filter(t => t.sport === 'Running').length },
  { name: 'Others', count: tournaments.filter(t => !['Cricket', 'Football', 'Badminton', 'Running'].includes(t.sport)).length },
];

export const levelStats = [
  { name: 'International', count: tournaments.filter(t => t.level === 'International').length },
  { name: 'National', count: tournaments.filter(t => t.level === 'National').length },
  { name: 'State', count: tournaments.filter(t => t.level === 'State').length },
  { name: 'Corporate', count: tournaments.filter(t => t.level === 'Corporate').length },
  { name: 'Others', count: tournaments.filter(t => !['International', 'National', 'State', 'Corporate'].includes(t.level)).length },
];

export const monthlyTournamentStats = [
  { month: 'Jan', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 0).length },
  { month: 'Feb', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 1).length },
  { month: 'Mar', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 2).length },
  { month: 'Apr', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 3).length },
  { month: 'May', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 4).length },
  { month: 'Jun', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 5).length },
  { month: 'Jul', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 6).length },
  { month: 'Aug', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 7).length },
  { month: 'Sep', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 8).length },
  { month: 'Oct', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 9).length },
  { month: 'Nov', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 10).length },
  { month: 'Dec', count: tournaments.filter(t => new Date(t.start_date).getMonth() === 11).length },
];