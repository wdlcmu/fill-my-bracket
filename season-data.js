/* Fill My Bracket - season data (projected field + rankings snapshots).
   THE RE-BASE POINT: a refresh replaces this file's field block with the
   newest bracketology projection and appends one rankings snapshot.
   Field: ESPN Bracketology (Joe Lunardi), updated Dec. 1, 2026,
   installed Dec. 7, 2026. It replaces the CBS Sports Nov. 27, 2026
   field because ESPN published the fresher complete projection,
   read whole from ESPN and corroborated in secondary reports. Its
   teams' ap fields carry the Dec. 7, 2026 AP ranks.
   Rankings: Preseason AP Top 25 (Oct. 19, 2026) + AP Top 25, Week 1
   (Nov. 9, 2026) + AP Top 25, Week 2 (Nov. 16, 2026) + AP Top 25,
   Week 3 (Nov. 23, 2026) + AP Top 25, Week 4 (Nov. 30, 2026) +
   AP Top 25, Week 5 (Dec. 7, 2026). */
window.FMB_SEASON = {
 "field": {
  "id": "mens-projected-2027-2026-12-01",
  "label": "Mock bracket - projected 2027 field, Dec 1, 2026",
  "tournament": "men",
  "asOf": "2026-12-01",
  "asOfLabel": "Field projected Dec 1, 2026",
  "sourceName": "ESPN Bracketology (Joe Lunardi)",
  "sourceDate": "Dec. 1, 2026",
  "crossCheck": "ESPN's bracketology page, read whole on Dec. 7, 2026, shows this update dated Dec. 1, 2026 (7:45 AM ET). Its grid was corroborated in secondary reports: SI's West Virginia report matches the Midwest region team for team, Gonzaga and St. John's reports match their pods, and Kentucky and Florida reports match the SEC seed lines. CBS Sports has published no complete update newer than its Nov. 27, 2026 field, so the ESPN Dec. 1 field is the freshest complete projection and is installed.",
  "regions": [
   {
    "name": "East",
    "host": "New York",
    "slots": [
     {
      "seed": 1,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-1-florida",
        "name": "Florida",
        "conf": "SEC",
        "mascot": "Gators",
        "colors": "orange and blue",
        "ap": 9
       }
      ]
     },
     {
      "seed": 16,
      "playIn": true,
      "teams": [
       {
        "id": "men27-east-16-american",
        "name": "American",
        "conf": "Patriot",
        "mascot": "Eagles",
        "colors": "red and blue",
        "ap": null
       },
       {
        "id": "men27-east-16-siena",
        "name": "Siena",
        "conf": "MAAC",
        "mascot": "Saints",
        "colors": "green and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 8,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-8-baylor",
        "name": "Baylor",
        "conf": "Big 12",
        "mascot": "Bears",
        "colors": "green and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 9,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-9-minnesota",
        "name": "Minnesota",
        "conf": "Big Ten",
        "mascot": "Golden Gophers",
        "colors": "maroon and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 5,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-5-miami",
        "name": "Miami",
        "conf": "ACC",
        "mascot": "Hurricanes",
        "colors": "orange and green",
        "ap": 16
       }
      ]
     },
     {
      "seed": 12,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-12-saint-marys",
        "name": "Saint Mary's",
        "conf": "West Coast",
        "mascot": "Gaels",
        "colors": "navy and red",
        "ap": null
       }
      ]
     },
     {
      "seed": 4,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-4-ucla",
        "name": "UCLA",
        "conf": "Big Ten",
        "mascot": "Bruins",
        "colors": "blue and gold",
        "ap": 12
       }
      ]
     },
     {
      "seed": 13,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-13-uc-santa-barbara",
        "name": "UC Santa Barbara",
        "conf": "Big West",
        "mascot": "Gauchos",
        "colors": "blue and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 6,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-6-indiana",
        "name": "Indiana",
        "conf": "Big Ten",
        "mascot": "Hoosiers",
        "colors": "cream and crimson",
        "ap": 15
       }
      ]
     },
     {
      "seed": 11,
      "playIn": true,
      "teams": [
       {
        "id": "men27-east-11-georgia",
        "name": "Georgia",
        "conf": "SEC",
        "mascot": "Bulldogs",
        "colors": "red and black",
        "ap": null
       },
       {
        "id": "men27-east-11-xavier",
        "name": "Xavier",
        "conf": "Big East",
        "mascot": "Musketeers",
        "colors": "blue and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 3,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-3-texas-tech",
        "name": "Texas Tech",
        "conf": "Big 12",
        "mascot": "Red Raiders",
        "colors": "red and black",
        "ap": 8
       }
      ]
     },
     {
      "seed": 14,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-14-furman",
        "name": "Furman",
        "conf": "Southern",
        "mascot": "Paladins",
        "colors": "purple and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 7,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-7-texas-a-m",
        "name": "Texas A&M",
        "conf": "SEC",
        "mascot": "Aggies",
        "colors": "maroon and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 10,
      "playIn": true,
      "teams": [
       {
        "id": "men27-east-10-iowa",
        "name": "Iowa",
        "conf": "Big Ten",
        "mascot": "Hawkeyes",
        "colors": "black and gold",
        "ap": null
       },
       {
        "id": "men27-east-10-oklahoma-state",
        "name": "Oklahoma State",
        "conf": "Big 12",
        "mascot": "Cowboys",
        "colors": "orange and black",
        "ap": null
       }
      ]
     },
     {
      "seed": 2,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-2-virginia",
        "name": "Virginia",
        "conf": "ACC",
        "mascot": "Cavaliers",
        "colors": "navy and orange",
        "ap": 11
       }
      ]
     },
     {
      "seed": 15,
      "playIn": false,
      "teams": [
       {
        "id": "men27-east-15-western-kentucky",
        "name": "Western Kentucky",
        "conf": "Conference USA",
        "mascot": "Hilltoppers",
        "colors": "red and white",
        "ap": null
       }
      ]
     }
    ]
   },
   {
    "name": "South",
    "host": "San Antonio",
    "slots": [
     {
      "seed": 1,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-1-houston",
        "name": "Houston",
        "conf": "Big 12",
        "mascot": "Cougars",
        "colors": "red and white",
        "ap": 1
       }
      ]
     },
     {
      "seed": 16,
      "playIn": true,
      "teams": [
       {
        "id": "men27-south-16-tennessee-state",
        "name": "Tennessee State",
        "conf": "OVC",
        "mascot": "Tigers",
        "colors": "navy and white",
        "ap": null
       },
       {
        "id": "men27-south-16-bethune-cookman",
        "name": "Bethune-Cookman",
        "conf": "SWAC",
        "mascot": "Wildcats",
        "colors": "maroon and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 8,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-8-ole-miss",
        "name": "Ole Miss",
        "conf": "SEC",
        "mascot": "Rebels",
        "colors": "navy and red",
        "ap": 21
       }
      ]
     },
     {
      "seed": 9,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-9-cincinnati",
        "name": "Cincinnati",
        "conf": "Big 12",
        "mascot": "Bearcats",
        "colors": "red and black",
        "ap": null
       }
      ]
     },
     {
      "seed": 5,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-5-nebraska",
        "name": "Nebraska",
        "conf": "Big Ten",
        "mascot": "Cornhuskers",
        "colors": "scarlet and cream",
        "ap": 24
       }
      ]
     },
     {
      "seed": 12,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-12-memphis",
        "name": "Memphis",
        "conf": "American",
        "mascot": "Tigers",
        "colors": "blue and gray",
        "ap": null
       }
      ]
     },
     {
      "seed": 4,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-4-st-johns",
        "name": "St. John's",
        "conf": "Big East",
        "mascot": "Red Storm",
        "colors": "red and white",
        "ap": 7
       }
      ]
     },
     {
      "seed": 13,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-13-murray-state",
        "name": "Murray State",
        "conf": "Missouri Valley",
        "mascot": "Racers",
        "colors": "navy and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 6,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-6-byu",
        "name": "BYU",
        "conf": "Big 12",
        "mascot": "Cougars",
        "colors": "navy and white",
        "ap": 19
       }
      ]
     },
     {
      "seed": 11,
      "playIn": true,
      "teams": [
       {
        "id": "men27-south-11-wichita-state",
        "name": "Wichita State",
        "conf": "American",
        "mascot": "Shockers",
        "colors": "black and yellow",
        "ap": null
       },
       {
        "id": "men27-south-11-marquette",
        "name": "Marquette",
        "conf": "Big East",
        "mascot": "Golden Eagles",
        "colors": "blue and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 3,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-3-vanderbilt",
        "name": "Vanderbilt",
        "conf": "SEC",
        "mascot": "Commodores",
        "colors": "black and gold",
        "ap": 10
       }
      ]
     },
     {
      "seed": 14,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-14-mcneese",
        "name": "McNeese",
        "conf": "Southland",
        "mascot": "Cowboys",
        "colors": "purple and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 7,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-7-creighton",
        "name": "Creighton",
        "conf": "Big East",
        "mascot": "Bluejays",
        "colors": "blue and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 10,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-10-grand-canyon",
        "name": "Grand Canyon",
        "conf": "Mountain West",
        "mascot": "Antelopes",
        "colors": "purple and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 2,
      "playIn": false,
      "teams": [
       {
        "id": "men27-south-2-louisville",
        "name": "Louisville",
        "conf": "ACC",
        "mascot": "Cardinals",
        "colors": "red and black",
        "ap": 18
       }
      ]
     },
     {
      "seed": 15,
      "playIn": true,
      "teams": [
       {
        "id": "men27-south-15-montana-state",
        "name": "Montana State",
        "conf": "Big Sky",
        "mascot": "Bobcats",
        "colors": "blue and gold",
        "ap": null
       },
       {
        "id": "men27-south-15-penn",
        "name": "Penn",
        "conf": "Ivy League",
        "mascot": "Quakers",
        "colors": "red and blue",
        "ap": null
       }
      ]
     }
    ]
   },
   {
    "name": "Midwest",
    "host": "Kansas City",
    "slots": [
     {
      "seed": 1,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-1-illinois",
        "name": "Illinois",
        "conf": "Big Ten",
        "mascot": "Fighting Illini",
        "colors": "orange and blue",
        "ap": 2
       }
      ]
     },
     {
      "seed": 16,
      "playIn": true,
      "teams": [
       {
        "id": "men27-midwest-16-howard",
        "name": "Howard",
        "conf": "MEAC",
        "mascot": "Bison",
        "colors": "navy and white",
        "ap": null
       },
       {
        "id": "men27-midwest-16-queens",
        "name": "Queens",
        "conf": "Atlantic Sun",
        "mascot": "Royals",
        "colors": "navy and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 8,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-8-west-virginia",
        "name": "West Virginia",
        "conf": "Big 12",
        "mascot": "Mountaineers",
        "colors": "blue and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 9,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-9-arkansas",
        "name": "Arkansas",
        "conf": "SEC",
        "mascot": "Razorbacks",
        "colors": "cardinal and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 5,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-5-alabama",
        "name": "Alabama",
        "conf": "SEC",
        "mascot": "Crimson Tide",
        "colors": "crimson and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 12,
      "playIn": true,
      "teams": [
       {
        "id": "men27-midwest-12-michigan",
        "name": "Michigan",
        "conf": "Big Ten",
        "mascot": "Wolverines",
        "colors": "maize and blue",
        "ap": null
       },
       {
        "id": "men27-midwest-12-depaul",
        "name": "DePaul",
        "conf": "Big East",
        "mascot": "Blue Demons",
        "colors": "blue and scarlet",
        "ap": null
       }
      ]
     },
     {
      "seed": 4,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-4-duke",
        "name": "Duke",
        "conf": "ACC",
        "mascot": "Blue Devils",
        "colors": "blue and white",
        "ap": 6
       }
      ]
     },
     {
      "seed": 13,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-13-vcu",
        "name": "VCU",
        "conf": "Atlantic 10",
        "mascot": "Rams",
        "colors": "black and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 6,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-6-usc",
        "name": "USC",
        "conf": "Big Ten",
        "mascot": "Trojans",
        "colors": "cardinal and gold",
        "ap": 22
       }
      ]
     },
     {
      "seed": 11,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-11-high-point",
        "name": "High Point",
        "conf": "Big South",
        "mascot": "Panthers",
        "colors": "purple and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 3,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-3-texas",
        "name": "Texas",
        "conf": "SEC",
        "mascot": "Longhorns",
        "colors": "burnt orange and white",
        "ap": 3
       }
      ]
     },
     {
      "seed": 14,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-14-unc-wilmington",
        "name": "UNC Wilmington",
        "conf": "CAA",
        "mascot": "Seahawks",
        "colors": "teal and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 7,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-7-utah-state",
        "name": "Utah State",
        "conf": "Pac-12",
        "mascot": "Aggies",
        "colors": "navy and white",
        "ap": 25
       }
      ]
     },
     {
      "seed": 10,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-10-virginia-tech",
        "name": "Virginia Tech",
        "conf": "ACC",
        "mascot": "Hokies",
        "colors": "maroon and orange",
        "ap": null
       }
      ]
     },
     {
      "seed": 2,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-2-kansas",
        "name": "Kansas",
        "conf": "Big 12",
        "mascot": "Jayhawks",
        "colors": "blue and crimson",
        "ap": 5
       }
      ]
     },
     {
      "seed": 15,
      "playIn": false,
      "teams": [
       {
        "id": "men27-midwest-15-james-madison",
        "name": "James Madison",
        "conf": "Sun Belt",
        "mascot": "Dukes",
        "colors": "purple and gold",
        "ap": null
       }
      ]
     }
    ]
   },
   {
    "name": "West",
    "host": "Los Angeles",
    "slots": [
     {
      "seed": 1,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-1-arizona",
        "name": "Arizona",
        "conf": "Big 12",
        "mascot": "Wildcats",
        "colors": "red and blue",
        "ap": 13
       }
      ]
     },
     {
      "seed": 16,
      "playIn": true,
      "teams": [
       {
        "id": "men27-west-16-umass-lowell",
        "name": "UMass Lowell",
        "conf": "America East",
        "mascot": "River Hawks",
        "colors": "navy and red",
        "ap": null
       },
       {
        "id": "men27-west-16-liu",
        "name": "LIU",
        "conf": "NEC",
        "mascot": "Sharks",
        "colors": "black and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 8,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-8-missouri",
        "name": "Missouri",
        "conf": "SEC",
        "mascot": "Tigers",
        "colors": "black and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 9,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-9-tcu",
        "name": "TCU",
        "conf": "Big 12",
        "mascot": "Horned Frogs",
        "colors": "purple and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 5,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-5-gonzaga",
        "name": "Gonzaga",
        "conf": "Pac-12",
        "mascot": "Bulldogs",
        "colors": "navy and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 12,
      "playIn": true,
      "teams": [
       {
        "id": "men27-west-12-north-carolina",
        "name": "North Carolina",
        "conf": "ACC",
        "mascot": "Tar Heels",
        "colors": "Carolina blue and white",
        "ap": null
       },
       {
        "id": "men27-west-12-seton-hall",
        "name": "Seton Hall",
        "conf": "Big East",
        "mascot": "Pirates",
        "colors": "blue and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 4,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-4-tennessee",
        "name": "Tennessee",
        "conf": "SEC",
        "mascot": "Volunteers",
        "colors": "orange and white",
        "ap": 17
       }
      ]
     },
     {
      "seed": 13,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-13-miami-ohio",
        "name": "Miami (Ohio)",
        "conf": "MAC",
        "mascot": "RedHawks",
        "colors": "red and white",
        "ap": null
       }
      ]
     },
     {
      "seed": 6,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-6-lsu",
        "name": "LSU",
        "conf": "SEC",
        "mascot": "Tigers",
        "colors": "purple and gold",
        "ap": 14
       }
      ]
     },
     {
      "seed": 11,
      "playIn": true,
      "teams": [
       {
        "id": "men27-west-11-ohio-state",
        "name": "Ohio State",
        "conf": "Big Ten",
        "mascot": "Buckeyes",
        "colors": "scarlet and gray",
        "ap": null
       },
       {
        "id": "men27-west-11-notre-dame",
        "name": "Notre Dame",
        "conf": "ACC",
        "mascot": "Fighting Irish",
        "colors": "navy and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 3,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-3-uconn",
        "name": "UConn",
        "conf": "Big East",
        "mascot": "Huskies",
        "colors": "navy and white",
        "ap": 20
       }
      ]
     },
     {
      "seed": 14,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-14-wright-state",
        "name": "Wright State",
        "conf": "Horizon",
        "mascot": "Raiders",
        "colors": "green and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 7,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-7-iowa-state",
        "name": "Iowa State",
        "conf": "Big 12",
        "mascot": "Cyclones",
        "colors": "cardinal and gold",
        "ap": null
       }
      ]
     },
     {
      "seed": 10,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-10-pittsburgh",
        "name": "Pittsburgh",
        "conf": "ACC",
        "mascot": "Panthers",
        "colors": "blue and gold",
        "ap": 23
       }
      ]
     },
     {
      "seed": 2,
      "playIn": false,
      "teams": [
       {
        "id": "men27-west-2-michigan-state",
        "name": "Michigan State",
        "conf": "Big Ten",
        "mascot": "Spartans",
        "colors": "green and white",
        "ap": 4
       }
      ]
     },
     {
      "seed": 15,
      "playIn": true,
      "teams": [
       {
        "id": "men27-west-15-central-arkansas",
        "name": "Central Arkansas",
        "conf": "Atlantic Sun",
        "mascot": "Bears",
        "colors": "purple and gray",
        "ap": null
       },
       {
        "id": "men27-west-15-st-thomas",
        "name": "St. Thomas",
        "conf": "Summit",
        "mascot": "Tommies",
        "colors": "purple and gray",
        "ap": null
       }
      ]
     }
    ]
   }
  ]
 },
 "rankings": {
  "snapshots": [
   {
    "date": "2026-11-08",
    "pollName": "Preseason AP Top 25",
    "pollSource": "The Associated Press",
    "pollReleaseDate": "2026-10-19",
    "pollNote": "Still the latest AP poll published as of Nov. 8, 2026. The first in-season poll lands Monday, Nov. 9, 2026.",
    "modelName": "Bart Torvik T-Rank",
    "modelReadDate": "2026-11-01",
    "firstSnapshot": true,
    "rows": [
     {
      "rank": 1,
      "team": "Florida",
      "firstPlaceVotes": 47,
      "modelRank": 3,
      "prevRank": null,
      "projectedSeed": "Midwest 1"
     },
     {
      "rank": 2,
      "team": "Duke",
      "firstPlaceVotes": 10,
      "modelRank": 1,
      "prevRank": null,
      "projectedSeed": "East 1"
     },
     {
      "rank": 3,
      "team": "Illinois",
      "firstPlaceVotes": 2,
      "modelRank": 7,
      "prevRank": null,
      "projectedSeed": "South 2"
     },
     {
      "rank": 4,
      "team": "UConn",
      "firstPlaceVotes": 0,
      "modelRank": 13,
      "prevRank": null,
      "projectedSeed": "Midwest 2"
     },
     {
      "rank": 5,
      "team": "Arizona",
      "firstPlaceVotes": 0,
      "modelRank": 2,
      "prevRank": null,
      "projectedSeed": "West 1"
     },
     {
      "rank": 6,
      "team": "Michigan State",
      "firstPlaceVotes": 0,
      "modelRank": 11,
      "prevRank": null,
      "projectedSeed": "West 2"
     },
     {
      "rank": 7,
      "team": "Texas",
      "firstPlaceVotes": 0,
      "modelRank": 18,
      "prevRank": null,
      "projectedSeed": "West 4"
     },
     {
      "rank": 8,
      "team": "Tennessee",
      "firstPlaceVotes": 0,
      "modelRank": 16,
      "prevRank": null,
      "projectedSeed": "South 4"
     },
     {
      "rank": 9,
      "team": "Virginia",
      "firstPlaceVotes": 0,
      "modelRank": 5,
      "prevRank": null,
      "projectedSeed": "South 3"
     },
     {
      "rank": 10,
      "team": "Houston",
      "firstPlaceVotes": 0,
      "modelRank": 6,
      "prevRank": null,
      "projectedSeed": "South 1"
     },
     {
      "rank": 11,
      "team": "Louisville",
      "firstPlaceVotes": 0,
      "modelRank": 9,
      "prevRank": null,
      "projectedSeed": "West 6"
     },
     {
      "rank": 12,
      "team": "Arkansas",
      "firstPlaceVotes": 0,
      "modelRank": 21,
      "prevRank": null,
      "projectedSeed": "East 5"
     },
     {
      "rank": 13,
      "team": "St. John's",
      "firstPlaceVotes": 0,
      "modelRank": 33,
      "prevRank": null,
      "projectedSeed": "Midwest 5"
     },
     {
      "rank": 14,
      "team": "Miami",
      "firstPlaceVotes": 0,
      "modelRank": 12,
      "prevRank": null,
      "projectedSeed": "Midwest 6"
     },
     {
      "rank": 15,
      "team": "Gonzaga",
      "firstPlaceVotes": 0,
      "modelRank": 8,
      "prevRank": null,
      "projectedSeed": "Midwest 4"
     },
     {
      "rank": 16,
      "team": "Michigan",
      "firstPlaceVotes": 0,
      "modelRank": 14,
      "prevRank": null,
      "projectedSeed": "South 5"
     },
     {
      "rank": 17,
      "team": "Kansas",
      "firstPlaceVotes": 0,
      "modelRank": 4,
      "prevRank": null,
      "projectedSeed": "East 3"
     },
     {
      "rank": 18,
      "team": "Iowa State",
      "firstPlaceVotes": 0,
      "modelRank": 10,
      "prevRank": null,
      "projectedSeed": "East 4"
     },
     {
      "rank": 19,
      "team": "Texas Tech",
      "firstPlaceVotes": 0,
      "modelRank": 17,
      "prevRank": null,
      "projectedSeed": "Midwest 3"
     },
     {
      "rank": 20,
      "team": "Alabama",
      "firstPlaceVotes": 0,
      "modelRank": 20,
      "prevRank": null,
      "projectedSeed": "East 2"
     },
     {
      "rank": 21,
      "team": "USC",
      "firstPlaceVotes": 0,
      "modelRank": 37,
      "prevRank": null,
      "projectedSeed": null
     },
     {
      "rank": 22,
      "team": "UCLA",
      "firstPlaceVotes": 0,
      "modelRank": 24,
      "prevRank": null,
      "projectedSeed": "South 9"
     },
     {
      "rank": 23,
      "team": "Kentucky",
      "firstPlaceVotes": 0,
      "modelRank": 26,
      "prevRank": null,
      "projectedSeed": "South 7"
     },
     {
      "rank": 24,
      "team": "Vanderbilt",
      "firstPlaceVotes": 0,
      "modelRank": 22,
      "prevRank": null,
      "projectedSeed": "West 3"
     },
     {
      "rank": 25,
      "team": "BYU",
      "firstPlaceVotes": 0,
      "modelRank": 23,
      "prevRank": null,
      "projectedSeed": "Midwest 8"
     }
    ],
    "othersReceivingVotes": "Missouri 167, Nebraska 70, Purdue 53, Ohio State 39, North Carolina 20, TCU 17, Saint Louis 13, VCU 12, Iowa 12, Virginia Tech 10, Indiana 8, Texas A&M 6, Villanova 6, Auburn 4, Marquette 3, Nevada 2, Grand Canyon 2, Utah State 2, Santa Clara 1"
   },
   {
    "date": "2026-11-09",
    "pollName": "AP Top 25, Week 1",
    "pollSource": "The Associated Press",
    "pollReleaseDate": "2026-11-09",
    "pollNote": "First in-season AP poll, released Monday, Nov. 9, 2026. Florida stays No. 1 with 53 of 60 first-place votes; Duke holds the other 7. UCLA is the biggest riser (22 to 9); Arizona and Arkansas are the biggest fallers among ranked teams (down 7 each). Iowa State (was 18) fell out; Nebraska enters at 25. No newer complete CBS Sports or ESPN bracketology had been published as of Nov. 9, so the projected field still carries the CBS Sports preseason projection (Oct. 30, 2026), not re-dated.",
    "modelName": "Bart Torvik T-Rank",
    "modelReadDate": "2026-11-01",
    "firstSnapshot": false,
    "rows": [
     {
      "rank": 1,
      "team": "Florida",
      "firstPlaceVotes": 53,
      "modelRank": 3,
      "prevRank": 1,
      "projectedSeed": "Midwest 1"
     },
     {
      "rank": 2,
      "team": "Duke",
      "firstPlaceVotes": 7,
      "modelRank": 1,
      "prevRank": 2,
      "projectedSeed": "East 1"
     },
     {
      "rank": 3,
      "team": "Illinois",
      "firstPlaceVotes": 0,
      "modelRank": 7,
      "prevRank": 3,
      "projectedSeed": "South 2"
     },
     {
      "rank": 4,
      "team": "UConn",
      "firstPlaceVotes": 0,
      "modelRank": 13,
      "prevRank": 4,
      "projectedSeed": "Midwest 2"
     },
     {
      "rank": 5,
      "team": "Michigan State",
      "firstPlaceVotes": 0,
      "modelRank": 11,
      "prevRank": 6,
      "projectedSeed": "West 2"
     },
     {
      "rank": 6,
      "team": "Virginia",
      "firstPlaceVotes": 0,
      "modelRank": 5,
      "prevRank": 9,
      "projectedSeed": "South 3"
     },
     {
      "rank": 7,
      "team": "Texas",
      "firstPlaceVotes": 0,
      "modelRank": 18,
      "prevRank": 7,
      "projectedSeed": "West 4"
     },
     {
      "rank": 8,
      "team": "Houston",
      "firstPlaceVotes": 0,
      "modelRank": 6,
      "prevRank": 10,
      "projectedSeed": "South 1"
     },
     {
      "rank": 9,
      "team": "UCLA",
      "firstPlaceVotes": 0,
      "modelRank": 24,
      "prevRank": 22,
      "projectedSeed": "South 9"
     },
     {
      "rank": 10,
      "team": "Louisville",
      "firstPlaceVotes": 0,
      "modelRank": 9,
      "prevRank": 11,
      "projectedSeed": "West 6"
     },
     {
      "rank": 11,
      "team": "Tennessee",
      "firstPlaceVotes": 0,
      "modelRank": 16,
      "prevRank": 8,
      "projectedSeed": "South 4"
     },
     {
      "rank": 12,
      "team": "Arizona",
      "firstPlaceVotes": 0,
      "modelRank": 2,
      "prevRank": 5,
      "projectedSeed": "West 1"
     },
     {
      "rank": 13,
      "team": "St. John's",
      "firstPlaceVotes": 0,
      "modelRank": 33,
      "prevRank": 13,
      "projectedSeed": "Midwest 5"
     },
     {
      "rank": 14,
      "team": "Gonzaga",
      "firstPlaceVotes": 0,
      "modelRank": 8,
      "prevRank": 15,
      "projectedSeed": "Midwest 4"
     },
     {
      "rank": 15,
      "team": "Kansas",
      "firstPlaceVotes": 0,
      "modelRank": 4,
      "prevRank": 17,
      "projectedSeed": "East 3"
     },
     {
      "rank": 16,
      "team": "Texas Tech",
      "firstPlaceVotes": 0,
      "modelRank": 17,
      "prevRank": 19,
      "projectedSeed": "Midwest 3"
     },
     {
      "rank": 17,
      "team": "Miami",
      "firstPlaceVotes": 0,
      "modelRank": 12,
      "prevRank": 14,
      "projectedSeed": "Midwest 6"
     },
     {
      "rank": 18,
      "team": "Alabama",
      "firstPlaceVotes": 0,
      "modelRank": 20,
      "prevRank": 20,
      "projectedSeed": "East 2"
     },
     {
      "rank": 19,
      "team": "Arkansas",
      "firstPlaceVotes": 0,
      "modelRank": 21,
      "prevRank": 12,
      "projectedSeed": "East 5"
     },
     {
      "rank": 20,
      "team": "Michigan",
      "firstPlaceVotes": 0,
      "modelRank": 14,
      "prevRank": 16,
      "projectedSeed": "South 5"
     },
     {
      "rank": 21,
      "team": "USC",
      "firstPlaceVotes": 0,
      "modelRank": 37,
      "prevRank": 21,
      "projectedSeed": null
     },
     {
      "rank": 22,
      "team": "Vanderbilt",
      "firstPlaceVotes": 0,
      "modelRank": 22,
      "prevRank": 24,
      "projectedSeed": "West 3"
     },
     {
      "rank": 23,
      "team": "BYU",
      "firstPlaceVotes": 0,
      "modelRank": 23,
      "prevRank": 25,
      "projectedSeed": "Midwest 8"
     },
     {
      "rank": 24,
      "team": "Kentucky",
      "firstPlaceVotes": 0,
      "modelRank": 26,
      "prevRank": 23,
      "projectedSeed": "South 7"
     },
     {
      "rank": 25,
      "team": "Nebraska",
      "firstPlaceVotes": 0,
      "modelRank": 15,
      "prevRank": null,
      "projectedSeed": "East 6"
     }
    ],
    "othersReceivingVotes": "Memphis 97, Saint Louis 67, Iowa State 57, North Carolina 20, Iowa 15, Baylor 14, TCU 13, Marquette 10, Indiana 7, Nevada 5, Texas A&M 5, High Point 3, Santa Clara 2, East Texas A&M 1, Creighton 1, Utah State 1"
   },
   {
    "date": "2026-11-16",
    "pollName": "AP Top 25, Week 2",
    "pollSource": "The Associated Press",
    "pollReleaseDate": "2026-11-16",
    "pollNote": "Second in-season AP poll, released Monday, Nov. 16, 2026. Florida stays No. 1 with 56 of 59 first-place votes; Michigan State holds the other 3 and climbs to No. 2. Texas Tech and Vanderbilt are the biggest risers (up 7 each); Louisville is the biggest faller (down 13, from 10 to 23). Kentucky (was 24) fell out; LSU enters at 25. The projected field is now ESPN Bracketology (Joe Lunardi, updated Nov. 10, 2026), the freshest complete projection: the 1-seeds are Florida, Illinois, Duke and UConn, with Arizona off the 1 line. LSU has no model rank in the Nov. 1, 2026 Torvik read this page carries, so none is shown for LSU.",
    "modelName": "Bart Torvik T-Rank",
    "modelReadDate": "2026-11-01",
    "firstSnapshot": false,
    "rows": [
     {
      "rank": 1,
      "team": "Florida",
      "firstPlaceVotes": 56,
      "modelRank": 3,
      "prevRank": 1,
      "projectedSeed": "East 1"
     },
     {
      "rank": 2,
      "team": "Michigan State",
      "firstPlaceVotes": 3,
      "modelRank": 11,
      "prevRank": 5,
      "projectedSeed": "Midwest 2"
     },
     {
      "rank": 3,
      "team": "UConn",
      "firstPlaceVotes": 0,
      "modelRank": 13,
      "prevRank": 4,
      "projectedSeed": "West 1"
     },
     {
      "rank": 4,
      "team": "Virginia",
      "firstPlaceVotes": 0,
      "modelRank": 5,
      "prevRank": 6,
      "projectedSeed": "East 2"
     },
     {
      "rank": 5,
      "team": "Duke",
      "firstPlaceVotes": 0,
      "modelRank": 1,
      "prevRank": 2,
      "projectedSeed": "Midwest 1"
     },
     {
      "rank": 6,
      "team": "Texas",
      "firstPlaceVotes": 0,
      "modelRank": 18,
      "prevRank": 7,
      "projectedSeed": "East 3"
     },
     {
      "rank": 7,
      "team": "UCLA",
      "firstPlaceVotes": 0,
      "modelRank": 24,
      "prevRank": 9,
      "projectedSeed": "West 4"
     },
     {
      "rank": 8,
      "team": "Houston",
      "firstPlaceVotes": 0,
      "modelRank": 6,
      "prevRank": 8,
      "projectedSeed": "South 2"
     },
     {
      "rank": 9,
      "team": "Texas Tech",
      "firstPlaceVotes": 0,
      "modelRank": 17,
      "prevRank": 16,
      "projectedSeed": "East 4"
     },
     {
      "rank": 10,
      "team": "Illinois",
      "firstPlaceVotes": 0,
      "modelRank": 7,
      "prevRank": 3,
      "projectedSeed": "South 1"
     },
     {
      "rank": 11,
      "team": "Kansas",
      "firstPlaceVotes": 0,
      "modelRank": 4,
      "prevRank": 15,
      "projectedSeed": "West 2"
     },
     {
      "rank": 12,
      "team": "Arizona",
      "firstPlaceVotes": 0,
      "modelRank": 2,
      "prevRank": 12,
      "projectedSeed": "Midwest 3"
     },
     {
      "rank": 13,
      "team": "St. John's",
      "firstPlaceVotes": 0,
      "modelRank": 33,
      "prevRank": 13,
      "projectedSeed": "South 4"
     },
     {
      "rank": 14,
      "team": "Tennessee",
      "firstPlaceVotes": 0,
      "modelRank": 16,
      "prevRank": 11,
      "projectedSeed": "South 5"
     },
     {
      "rank": 15,
      "team": "Vanderbilt",
      "firstPlaceVotes": 0,
      "modelRank": 22,
      "prevRank": 22,
      "projectedSeed": "West 5"
     },
     {
      "rank": 16,
      "team": "Alabama",
      "firstPlaceVotes": 0,
      "modelRank": 20,
      "prevRank": 18,
      "projectedSeed": "Midwest 4"
     },
     {
      "rank": 17,
      "team": "Miami",
      "firstPlaceVotes": 0,
      "modelRank": 12,
      "prevRank": 17,
      "projectedSeed": "East 5"
     },
     {
      "rank": 18,
      "team": "Michigan",
      "firstPlaceVotes": 0,
      "modelRank": 14,
      "prevRank": 20,
      "projectedSeed": "South 6"
     },
     {
      "rank": 19,
      "team": "USC",
      "firstPlaceVotes": 0,
      "modelRank": 37,
      "prevRank": 21,
      "projectedSeed": "West 7"
     },
     {
      "rank": 20,
      "team": "Arkansas",
      "firstPlaceVotes": 0,
      "modelRank": 21,
      "prevRank": 19,
      "projectedSeed": "Midwest 6"
     },
     {
      "rank": 21,
      "team": "BYU",
      "firstPlaceVotes": 0,
      "modelRank": 23,
      "prevRank": 23,
      "projectedSeed": "West 6"
     },
     {
      "rank": 22,
      "team": "Gonzaga",
      "firstPlaceVotes": 0,
      "modelRank": 8,
      "prevRank": 14,
      "projectedSeed": "West 3"
     },
     {
      "rank": 23,
      "team": "Louisville",
      "firstPlaceVotes": 0,
      "modelRank": 9,
      "prevRank": 10,
      "projectedSeed": "South 3"
     },
     {
      "rank": 24,
      "team": "Nebraska",
      "firstPlaceVotes": 0,
      "modelRank": 15,
      "prevRank": 25,
      "projectedSeed": "East 6"
     },
     {
      "rank": 25,
      "team": "LSU",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": null,
      "projectedSeed": "South 11"
     }
    ],
    "othersReceivingVotes": "Memphis 172, Texas A&M 31, Iowa State 30, Kentucky 17, TCU 14, Baylor 11, High Point 9, Saint Louis 8, Xavier 6, Santa Clara 3, Notre Dame 3, Minnesota 2, Utah State 2, North Carolina 1"
   },
   {
    "date": "2026-11-23",
    "pollName": "AP Top 25, Week 3",
    "pollSource": "The Associated Press",
    "pollReleaseDate": "2026-11-23",
    "pollNote": "Third in-season AP poll, released Monday, Nov. 23, 2026. Houston leaps seven spots to No. 1 with 55 of 59 first-place votes after winning the Players Era 8 tournament; Virginia holds the other 4 and rises to No. 2. Duke is the biggest faller (down 11, from 5 to 16); Michigan State falls 9 (2 to 11) and UConn 7 (3 to 10). Indiana and Memphis enter the Top 25; Arkansas (was 20) and Michigan (was 18, the reigning champion) fell out. The projected field is ESPN Bracketology (Joe Lunardi, updated Nov. 17, 2026), the freshest complete projection that could be pulled whole from its primary source: the 1-seeds are Florida, Duke, Michigan State and UConn, with Illinois off the 1 line. Indiana and Memphis have no model rank in the Nov. 1, 2026 Torvik read this page carries, so none is shown for them.",
    "modelName": "Bart Torvik T-Rank",
    "modelReadDate": "2026-11-01",
    "firstSnapshot": false,
    "rows": [
     {
      "rank": 1,
      "team": "Houston",
      "firstPlaceVotes": 55,
      "modelRank": 6,
      "prevRank": 8,
      "projectedSeed": "Midwest 2"
     },
     {
      "rank": 2,
      "team": "Virginia",
      "firstPlaceVotes": 4,
      "modelRank": 5,
      "prevRank": 4,
      "projectedSeed": "South 2"
     },
     {
      "rank": 3,
      "team": "Florida",
      "firstPlaceVotes": 0,
      "modelRank": 3,
      "prevRank": 1,
      "projectedSeed": "South 1"
     },
     {
      "rank": 4,
      "team": "Illinois",
      "firstPlaceVotes": 0,
      "modelRank": 7,
      "prevRank": 10,
      "projectedSeed": "East 2"
     },
     {
      "rank": 5,
      "team": "Texas Tech",
      "firstPlaceVotes": 0,
      "modelRank": 17,
      "prevRank": 9,
      "projectedSeed": "East 3"
     },
     {
      "rank": 6,
      "team": "UCLA",
      "firstPlaceVotes": 0,
      "modelRank": 24,
      "prevRank": 7,
      "projectedSeed": "West 3"
     },
     {
      "rank": 7,
      "team": "Texas",
      "firstPlaceVotes": 0,
      "modelRank": 18,
      "prevRank": 6,
      "projectedSeed": "Midwest 3"
     },
     {
      "rank": 8,
      "team": "Arizona",
      "firstPlaceVotes": 0,
      "modelRank": 2,
      "prevRank": 12,
      "projectedSeed": "South 3"
     },
     {
      "rank": 9,
      "team": "Tennessee",
      "firstPlaceVotes": 0,
      "modelRank": 16,
      "prevRank": 14,
      "projectedSeed": "East 5"
     },
     {
      "rank": 10,
      "team": "UConn",
      "firstPlaceVotes": 0,
      "modelRank": 13,
      "prevRank": 3,
      "projectedSeed": "East 1"
     },
     {
      "rank": 11,
      "team": "Michigan State",
      "firstPlaceVotes": 0,
      "modelRank": 11,
      "prevRank": 2,
      "projectedSeed": "Midwest 1"
     },
     {
      "rank": 12,
      "team": "Kansas",
      "firstPlaceVotes": 0,
      "modelRank": 4,
      "prevRank": 11,
      "projectedSeed": "West 2"
     },
     {
      "rank": 13,
      "team": "St. John's",
      "firstPlaceVotes": 0,
      "modelRank": 33,
      "prevRank": 13,
      "projectedSeed": "Midwest 4"
     },
     {
      "rank": 14,
      "team": "Vanderbilt",
      "firstPlaceVotes": 0,
      "modelRank": 22,
      "prevRank": 15,
      "projectedSeed": "Midwest 5"
     },
     {
      "rank": 15,
      "team": "Alabama",
      "firstPlaceVotes": 0,
      "modelRank": 20,
      "prevRank": 16,
      "projectedSeed": "West 4"
     },
     {
      "rank": 16,
      "team": "Duke",
      "firstPlaceVotes": 0,
      "modelRank": 1,
      "prevRank": 5,
      "projectedSeed": "West 1"
     },
     {
      "rank": 17,
      "team": "Miami",
      "firstPlaceVotes": 0,
      "modelRank": 12,
      "prevRank": 17,
      "projectedSeed": "South 5"
     },
     {
      "rank": 18,
      "team": "USC",
      "firstPlaceVotes": 0,
      "modelRank": 37,
      "prevRank": 19,
      "projectedSeed": "Midwest 7"
     },
     {
      "rank": 19,
      "team": "BYU",
      "firstPlaceVotes": 0,
      "modelRank": 23,
      "prevRank": 21,
      "projectedSeed": "West 6"
     },
     {
      "rank": 20,
      "team": "LSU",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": 25,
      "projectedSeed": "East 7"
     },
     {
      "rank": 21,
      "team": "Nebraska",
      "firstPlaceVotes": 0,
      "modelRank": 15,
      "prevRank": 24,
      "projectedSeed": "West 5"
     },
     {
      "rank": 22,
      "team": "Gonzaga",
      "firstPlaceVotes": 0,
      "modelRank": 8,
      "prevRank": 22,
      "projectedSeed": "East 4"
     },
     {
      "rank": 23,
      "team": "Indiana",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": null,
      "projectedSeed": "East 8"
     },
     {
      "rank": 24,
      "team": "Memphis",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": null,
      "projectedSeed": "West 12"
     },
     {
      "rank": 25,
      "team": "Louisville",
      "firstPlaceVotes": 0,
      "modelRank": 9,
      "prevRank": 23,
      "projectedSeed": "East 6"
     }
    ],
    "othersReceivingVotes": "Texas A&M 96, Minnesota 25, Iowa State 20, Arkansas 16, Baylor 13, High Point 10, Pittsburgh 5, West Virginia 4, Seton Hall 2, Michigan 2, Notre Dame 2, Utah State 2, Georgetown 1, Texas State 1"
   },
   {
    "date": "2026-11-30",
    "pollName": "AP Top 25, Week 4",
    "pollSource": "The Associated Press",
    "pollReleaseDate": "2026-11-30",
    "pollNote": "Fourth in-season AP poll, released Monday, Nov. 30, 2026. Houston holds No. 1 for a second week with 58 of 60 first-place votes; Virginia holds the other 2. Louisville is the biggest riser, vaulting 18 spots (25 to 7) after winning the Players Era 16 championship. Alabama is the biggest faller among teams still ranked (down 9, from 15 to 24); UCLA falls 8 and UConn 6. Gonzaga (was 22) and Memphis (was 24) fall out; Ole Miss and Pittsburgh enter. The projected field is CBS Sports Bracketology, Thanksgiving-week update dated Nov. 27, 2026: the 1-seeds are Houston, Florida, Illinois and Arizona, with Duke, Michigan State and UConn off the 1 line. Ole Miss and Pittsburgh have no model rank in the Nov. 1, 2026 Torvik read this page carries, so none is shown for them.",
    "modelName": "Bart Torvik T-Rank",
    "modelReadDate": "2026-11-01",
    "firstSnapshot": false,
    "rows": [
     {
      "rank": 1,
      "team": "Houston",
      "firstPlaceVotes": 58,
      "modelRank": 6,
      "prevRank": 1,
      "projectedSeed": "South 1"
     },
     {
      "rank": 2,
      "team": "Virginia",
      "firstPlaceVotes": 2,
      "modelRank": 5,
      "prevRank": 2,
      "projectedSeed": "East 2"
     },
     {
      "rank": 3,
      "team": "Florida",
      "firstPlaceVotes": 0,
      "modelRank": 3,
      "prevRank": 3,
      "projectedSeed": "East 1"
     },
     {
      "rank": 4,
      "team": "Illinois",
      "firstPlaceVotes": 0,
      "modelRank": 7,
      "prevRank": 4,
      "projectedSeed": "Midwest 1"
     },
     {
      "rank": 5,
      "team": "Texas",
      "firstPlaceVotes": 0,
      "modelRank": 18,
      "prevRank": 7,
      "projectedSeed": "Midwest 4"
     },
     {
      "rank": 6,
      "team": "Arizona",
      "firstPlaceVotes": 0,
      "modelRank": 2,
      "prevRank": 8,
      "projectedSeed": "West 1"
     },
     {
      "rank": 7,
      "team": "Louisville",
      "firstPlaceVotes": 0,
      "modelRank": 9,
      "prevRank": 25,
      "projectedSeed": "South 4"
     },
     {
      "rank": 8,
      "team": "Michigan State",
      "firstPlaceVotes": 0,
      "modelRank": 11,
      "prevRank": 11,
      "projectedSeed": "South 2"
     },
     {
      "rank": 9,
      "team": "Texas Tech",
      "firstPlaceVotes": 0,
      "modelRank": 17,
      "prevRank": 5,
      "projectedSeed": "East 4"
     },
     {
      "rank": 10,
      "team": "Kansas",
      "firstPlaceVotes": 0,
      "modelRank": 4,
      "prevRank": 12,
      "projectedSeed": "Midwest 2"
     },
     {
      "rank": 11,
      "team": "Tennessee",
      "firstPlaceVotes": 0,
      "modelRank": 16,
      "prevRank": 9,
      "projectedSeed": "South 3"
     },
     {
      "rank": 12,
      "team": "Vanderbilt",
      "firstPlaceVotes": 0,
      "modelRank": 22,
      "prevRank": 14,
      "projectedSeed": "West 2"
     },
     {
      "rank": 13,
      "team": "Duke",
      "firstPlaceVotes": 0,
      "modelRank": 1,
      "prevRank": 16,
      "projectedSeed": "Midwest 3"
     },
     {
      "rank": 14,
      "team": "UCLA",
      "firstPlaceVotes": 0,
      "modelRank": 24,
      "prevRank": 6,
      "projectedSeed": "South 5"
     },
     {
      "rank": 15,
      "team": "St. John's",
      "firstPlaceVotes": 0,
      "modelRank": 33,
      "prevRank": 13,
      "projectedSeed": "Midwest 5"
     },
     {
      "rank": 16,
      "team": "UConn",
      "firstPlaceVotes": 0,
      "modelRank": 13,
      "prevRank": 10,
      "projectedSeed": "East 3"
     },
     {
      "rank": 17,
      "team": "LSU",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": 20,
      "projectedSeed": "Midwest 8"
     },
     {
      "rank": 18,
      "team": "Nebraska",
      "firstPlaceVotes": 0,
      "modelRank": 15,
      "prevRank": 21,
      "projectedSeed": "West 3"
     },
     {
      "rank": 19,
      "team": "Indiana",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": 23,
      "projectedSeed": "South 6"
     },
     {
      "rank": 20,
      "team": "Miami",
      "firstPlaceVotes": 0,
      "modelRank": 12,
      "prevRank": 17,
      "projectedSeed": "East 6"
     },
     {
      "rank": 21,
      "team": "BYU",
      "firstPlaceVotes": 0,
      "modelRank": 23,
      "prevRank": 19,
      "projectedSeed": "West 6"
     },
     {
      "rank": 22,
      "team": "USC",
      "firstPlaceVotes": 0,
      "modelRank": 37,
      "prevRank": 18,
      "projectedSeed": "Midwest 10"
     },
     {
      "rank": 23,
      "team": "Ole Miss",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": null,
      "projectedSeed": "East 10"
     },
     {
      "rank": 24,
      "team": "Alabama",
      "firstPlaceVotes": 0,
      "modelRank": 20,
      "prevRank": 15,
      "projectedSeed": "West 5"
     },
     {
      "rank": 25,
      "team": "Pittsburgh",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": null,
      "projectedSeed": "East 8"
     }
    ],
    "othersReceivingVotes": "Creighton 111, Gonzaga 109, Memphis 86, Saint Mary's 41, Texas A&M 38, Utah State 38, Oregon State 10, Wichita State 8, High Point 7, Baylor 7, TCU 6, Notre Dame 5, Cincinnati 3, West Virginia 3, Missouri 3, Seton Hall 2, Iowa 2, Texas State 1, Arkansas 1"
   },
   {
    "date": "2026-12-07",
    "pollName": "AP Top 25, Week 5",
    "pollSource": "The Associated Press",
    "pollReleaseDate": "2026-12-07",
    "pollNote": "Fifth in-season AP poll, released Monday, Dec. 7, 2026. Houston holds No. 1 for a third week with 57 of 60 first-place votes; Illinois holds the other 3 and rises to No. 2. St. John's is the biggest riser, up 8 spots (15 to 7). Louisville is the biggest faller among teams still ranked (down 11, from 7 to 18); Virginia falls 9 and Arizona 7. Alabama (was 24) falls out; Utah State enters at No. 25. The projected field is ESPN Bracketology (Joe Lunardi), updated Dec. 1, 2026: the 1-seeds are unchanged - Houston, Florida, Illinois and Arizona. LSU, Indiana, Ole Miss, Pittsburgh and Utah State carry the model notes stated on the rankings page for the Nov. 1, 2026 Torvik read.",
    "modelName": "Bart Torvik T-Rank",
    "modelReadDate": "2026-11-01",
    "firstSnapshot": false,
    "rows": [
     {
      "rank": 1,
      "team": "Houston",
      "firstPlaceVotes": 57,
      "modelRank": 6,
      "prevRank": 1,
      "projectedSeed": "South 1"
     },
     {
      "rank": 2,
      "team": "Illinois",
      "firstPlaceVotes": 3,
      "modelRank": 7,
      "prevRank": 4,
      "projectedSeed": "Midwest 1"
     },
     {
      "rank": 3,
      "team": "Texas",
      "firstPlaceVotes": 0,
      "modelRank": 18,
      "prevRank": 5,
      "projectedSeed": "Midwest 3"
     },
     {
      "rank": 4,
      "team": "Michigan State",
      "firstPlaceVotes": 0,
      "modelRank": 11,
      "prevRank": 8,
      "projectedSeed": "West 2"
     },
     {
      "rank": 5,
      "team": "Kansas",
      "firstPlaceVotes": 0,
      "modelRank": 4,
      "prevRank": 10,
      "projectedSeed": "Midwest 2"
     },
     {
      "rank": 6,
      "team": "Duke",
      "firstPlaceVotes": 0,
      "modelRank": 1,
      "prevRank": 13,
      "projectedSeed": "Midwest 4"
     },
     {
      "rank": 7,
      "team": "St. John's",
      "firstPlaceVotes": 0,
      "modelRank": 33,
      "prevRank": 15,
      "projectedSeed": "South 4"
     },
     {
      "rank": 8,
      "team": "Texas Tech",
      "firstPlaceVotes": 0,
      "modelRank": 17,
      "prevRank": 9,
      "projectedSeed": "East 3"
     },
     {
      "rank": 9,
      "team": "Florida",
      "firstPlaceVotes": 0,
      "modelRank": 3,
      "prevRank": 3,
      "projectedSeed": "East 1"
     },
     {
      "rank": 10,
      "team": "Vanderbilt",
      "firstPlaceVotes": 0,
      "modelRank": 22,
      "prevRank": 12,
      "projectedSeed": "South 3"
     },
     {
      "rank": 11,
      "team": "Virginia",
      "firstPlaceVotes": 0,
      "modelRank": 5,
      "prevRank": 2,
      "projectedSeed": "East 2"
     },
     {
      "rank": 12,
      "team": "UCLA",
      "firstPlaceVotes": 0,
      "modelRank": 24,
      "prevRank": 14,
      "projectedSeed": "East 4"
     },
     {
      "rank": 13,
      "team": "Arizona",
      "firstPlaceVotes": 0,
      "modelRank": 2,
      "prevRank": 6,
      "projectedSeed": "West 1"
     },
     {
      "rank": 14,
      "team": "LSU",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": 17,
      "projectedSeed": "West 6"
     },
     {
      "rank": 15,
      "team": "Indiana",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": 19,
      "projectedSeed": "East 6"
     },
     {
      "rank": 16,
      "team": "Miami",
      "firstPlaceVotes": 0,
      "modelRank": 12,
      "prevRank": 20,
      "projectedSeed": "East 5"
     },
     {
      "rank": 17,
      "team": "Tennessee",
      "firstPlaceVotes": 0,
      "modelRank": 16,
      "prevRank": 11,
      "projectedSeed": "West 4"
     },
     {
      "rank": 18,
      "team": "Louisville",
      "firstPlaceVotes": 0,
      "modelRank": 9,
      "prevRank": 7,
      "projectedSeed": "South 2"
     },
     {
      "rank": 19,
      "team": "BYU",
      "firstPlaceVotes": 0,
      "modelRank": 23,
      "prevRank": 21,
      "projectedSeed": "South 6"
     },
     {
      "rank": 20,
      "team": "UConn",
      "firstPlaceVotes": 0,
      "modelRank": 13,
      "prevRank": 16,
      "projectedSeed": "West 3"
     },
     {
      "rank": 21,
      "team": "Ole Miss",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": 23,
      "projectedSeed": "South 8"
     },
     {
      "rank": 22,
      "team": "USC",
      "firstPlaceVotes": 0,
      "modelRank": 37,
      "prevRank": 22,
      "projectedSeed": "Midwest 6"
     },
     {
      "rank": 23,
      "team": "Pittsburgh",
      "firstPlaceVotes": 0,
      "modelRank": null,
      "prevRank": 25,
      "projectedSeed": "West 10"
     },
     {
      "rank": 24,
      "team": "Nebraska",
      "firstPlaceVotes": 0,
      "modelRank": 15,
      "prevRank": 18,
      "projectedSeed": "South 5"
     },
     {
      "rank": 25,
      "team": "Utah State",
      "firstPlaceVotes": 0,
      "modelRank": 59,
      "prevRank": null,
      "projectedSeed": "Midwest 7"
     }
    ],
    "othersReceivingVotes": "Texas A&M 74, Gonzaga 30, Cincinnati 14, TCU 14, Wichita State 13, High Point 13, West Virginia 10, Creighton 7, Oklahoma State 7, Oregon State 5, Iowa State 5, Seton Hall 4, Alabama 2, Kentucky 2, Memphis 2, Arkansas 1"
   }
  ]
 }
};
