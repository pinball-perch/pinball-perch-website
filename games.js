// This list feeds both the Rentals page and the Reserve form.
// EDIT THIS LIST. status: "available", "soon" (put the date in until), "pending" (shows "Rental pending"), or "rented" (until = return date).
// rating: Pinside rating number, or null to show a dash.
var GAMES = [
  {name:"Stranger Things",                         status:"available", until:"",          price:200, year:2019, company:"Stern",               edition:"Pro", url:"https://sternpinball.com/game/stranger-things/", rating:8.0, img:"bg-stranger-things.jpg"},
  {name:"Pulp Fiction",                            status:"available", until:"",          price:200, year:2023, company:"Chicago Gaming Company", rating:8.4, img:"bg-pulp-fiction.jpg"},
  {name:"NBA Fastbreak",                           status:"available", until:"",          price:150, year:1997, company:"Bally",               rating:7.8, img:"bg-nba-fastbreak.jpg"},
  {name:"King Kong",                               status:"soon",      until:"Early 2027", price:200, year:2025, company:"Stern",               edition:"Pro", url:"https://sternpinball.com/game/king-kong/", rating:8.5, img:"bg-king-kong.jpg"},
  {name:"Dungeons & Dragons",                      status:"soon",      until:"Early 2027", price:200, year:2025, company:"Stern",               edition:"Pro", url:"https://sternpinball.com/game/dungeons-dragons/", rating:8.4, img:"bg-dungeons-dragons.jpg"},
  {name:"Fallout",                                 status:"pending",   until:"",          price:300, year:2026, company:"Stern",               edition:"Pro", url:"https://sternpinball.com/game/fallout/", rating:8.2, img:"bg-fallout.jpg"},
  {name:"Transformers: More Than Meets the Eye",   status:"soon",      until:"Early 2027", price:200, year:2026, company:"Stern",               edition:"Pro", url:"https://sternpinball.com/game/transformers-more-than-meets-the-eye/", rating:8.1, img:"bg-transformers.jpg"},
  {name:"John Wick",                               status:"soon",      until:"Early 2027", price:200, year:2024, company:"Stern",               edition:"Pro", url:"https://sternpinball.com/game/john-wick/", rating:7.8, img:"bg-john-wick.jpg"},
  {name:"Star Wars: Fall of the Empire",           status:"pending",   until:"",          price:200, year:2025, company:"Stern",               edition:"Pro", url:"https://sternpinball.com/game/star-wars-fall-of-the-empire/", rating:7.4, img:"bg-star-wars-fote.jpg"}
];
