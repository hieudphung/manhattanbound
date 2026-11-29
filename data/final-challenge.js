window.QUESTION_BANKS = window.QUESTION_BANKS || {};
window.QUESTION_BANKS.challenge = [
  {
    "scene": 1,
    "sceneTitle": "Leaving LaGuardia",
    "skill": "Airport connection",
    "tag": "Read the destination display",
    "context": "You have your carry-on at Terminal B. Your plan is the free bus to Jackson Heights, then the subway to Midtown.",
    "question": "Which display matches both the route and the outbound destination?",
    "type": "bus",
    "options": [
      {
        "title": "Q70",
        "sub": "LaGuardia Link",
        "destination": "LGA AIRPORT / TERMINALS B-C"
      },
      {
        "title": "M60",
        "sub": "Select Bus Service",
        "destination": "MANHATTAN / 125 ST"
      },
      {
        "title": "Q70",
        "sub": "LaGuardia Link",
        "destination": "WOODSIDE / VIA JACKSON HTS"
      }
    ],
    "answer": 2,
    "explanation": "Choose the Q70 heading away from the airport toward Woodside via Jackson Heights. The airport-bound Q70 goes the other way; the M60 is a different paid route.",
    "feedback": [
      "This Q70 display points toward the airport terminals. You need the outbound direction toward Jackson Heights and Woodside.",
      "The M60 goes toward Upper Manhattan on a different paid route; it is not the planned free Jackson Heights connection.",
      "Choose the Q70 heading away from the airport toward Woodside via Jackson Heights. The airport-bound Q70 goes the other way; the M60 is a different paid route."
    ]
  },
  {
    "scene": 1,
    "sceneTitle": "Leaving LaGuardia",
    "skill": "Airport connection",
    "tag": "Choose your connection",
    "context": "You boarded the outbound Q70. Its simplified stop list appears below. Your planned 7 transfer is at 74 St-Broadway.",
    "question": "Where should you leave this bus?",
    "type": "station",
    "options": [
      {
        "title": "Jackson Hts / Roosevelt Av",
        "sub": "Jackson Hts / Roosevelt Av",
        "lines": [
          "Jackson Hts / Roosevelt Av"
        ]
      },
      {
        "title": "61 St-Woodside",
        "sub": "61 St-Woodside",
        "lines": [
          "61 St-Woodside"
        ]
      },
      {
        "title": "Terminal C",
        "sub": "Terminal C",
        "lines": [
          "Terminal C"
        ]
      }
    ],
    "answer": 0,
    "explanation": "Jackson Hts-Roosevelt Av and 74 St-Broadway form the connected subway complex for this plan. Woodside also connects to the 7 but is a later, different transfer.",
    "visual": {
      "kind": "stops",
      "heading": "Q70 toward Woodside",
      "stops": [
        "Terminal B",
        "Jackson Hts / Roosevelt Av",
        "61 St-Woodside"
      ]
    },
    "feedback": [
      "Jackson Hts-Roosevelt Av and 74 St-Broadway form the connected subway complex for this plan. Woodside also connects to the 7 but is a later, different transfer.",
      "Woodside also connects to the 7, but this journey plans the earlier Jackson Heights / 74 St-Broadway transfer.",
      "Terminal C is another airport terminal, not the planned subway connection."
    ]
  },
  {
    "scene": 2,
    "sceneTitle": "Jackson Heights",
    "skill": "Subway direction",
    "tag": "Find your subway route",
    "context": "At the Jackson Heights subway complex, you have paid with OMNY. Your next planned transfer is Grand Central. Identify the subway route before choosing a platform.",
    "question": "Which route serves Grand Central?",
    "type": "route-id",
    "options": [
      {
        "title": "E",
        "sub": "Route E",
        "routes": [
          "E"
        ]
      },
      {
        "title": "7",
        "sub": "Route 7",
        "routes": [
          "7"
        ]
      },
      {
        "title": "R",
        "sub": "Route R",
        "routes": [
          "R"
        ]
      }
    ],
    "answer": 1,
    "explanation": "Route 7 serves Grand Central-42 St. The E and R do not stop there. The 7 belongs to the Flushing Line, a line name used for both directions; it does not mean a train is Flushing-bound. Choose the direction separately using the platform destination.",
    "feedback": [
      "The E uses the Eighth Avenue route through Manhattan and does not stop at Grand Central.",
      "Route 7 serves Grand Central-42 St. The E and R do not stop there. The 7 belongs to the Flushing Line, a line name used for both directions; it does not mean a train is Flushing-bound. Choose the direction separately using the platform destination.",
      "The R does not serve Grand Central. Identify route 7 before choosing its direction."
    ]
  },
  {
    "scene": 2,
    "sceneTitle": "Jackson Heights",
    "skill": "Subway direction",
    "tag": "Read beyond the color",
    "context": "You reach the 7 platforms at 74 St-Broadway. The departure displays all list the 7 local service, but their destinations differ.",
    "question": "Which destination takes you toward your planned Manhattan transfer?",
    "type": "display",
    "options": [
      {
        "title": "Flushing-Main St",
        "sub": "7 Local"
      },
      {
        "title": "34 St-Hudson Yards",
        "sub": "7 Local"
      },
      {
        "title": "Mets-Willets Point",
        "sub": "7 Local"
      }
    ],
    "answer": 1,
    "explanation": "34 St-Hudson Yards is the Manhattan-bound destination. Flushing-Main St and Mets-Willets Point are in Queens, away from this trip.",
    "feedback": [
      "Flushing-Main St is the Queens-bound destination, away from the planned Manhattan transfer.",
      "34 St-Hudson Yards is the Manhattan-bound destination. Flushing-Main St and Mets-Willets Point are in Queens, away from this trip.",
      "Mets-Willets Point is in Queens, away from the planned Manhattan transfer."
    ]
  },
  {
    "scene": 3,
    "sceneTitle": "On the 7",
    "skill": "Stop recognition",
    "tag": "Locate your transfer",
    "context": "You are on the Manhattan-bound 7. A simplified route strip shows the next part of your trip. You need the Lexington Avenue 6.",
    "question": "At which station should you change trains?",
    "type": "station",
    "options": [
      {
        "title": "Vernon Blvd-Jackson Av",
        "sub": "Vernon Blvd-Jackson Av",
        "lines": [
          "Vernon Blvd-Jackson Av"
        ]
      },
      {
        "title": "Times Sq-42 St",
        "sub": "Times Sq-42 St",
        "lines": [
          "Times Sq-42 St"
        ]
      },
      {
        "title": "Grand Central-42 St",
        "sub": "Grand Central-42 St",
        "lines": [
          "Grand Central-42 St"
        ]
      }
    ],
    "answer": 2,
    "explanation": "Grand Central-42 St offers an in-station connection from the 7 to the 6. Times Square has other transfers, and Vernon Blvd-Jackson Av does not provide this connection.",
    "visual": {
      "kind": "stops",
      "heading": "7 toward 34 St-Hudson Yards / selected stops",
      "stops": [
        "Vernon Blvd-Jackson Av",
        "Grand Central-42 St: 4 / 5 / 6",
        "5 Av",
        "Times Sq-42 St"
      ]
    },
    "feedback": [
      "Vernon Blvd-Jackson Av does not provide the planned connection to the Lexington Avenue 6.",
      "Times Square is beyond Grand Central on this train and does not provide this direct 6 transfer.",
      "Grand Central-42 St offers an in-station connection from the 7 to the 6. Times Square has other transfers, and Vernon Blvd-Jackson Av does not provide this connection."
    ]
  },
  {
    "scene": 3,
    "sceneTitle": "On the 7",
    "skill": "Stop recognition",
    "tag": "Act on an announcement",
    "context": "Your 7 train is still in Queens. You hear: \"Next stop: Grand Central-42 St. Transfer is available to the 4, 5 and 6 trains.\"",
    "question": "What should you plan to do at the next stop?",
    "type": "action",
    "options": [
      {
        "title": "Leave the 7 and find the 6",
        "sub": "Change trains inside the station"
      },
      {
        "title": "Remain aboard for Times Square",
        "sub": "Transfer later"
      },
      {
        "title": "Leave the station for the hotel",
        "sub": "Walk from 42nd Street"
      }
    ],
    "answer": 0,
    "explanation": "Get off the 7 at Grand Central and follow the internal Lexington Avenue transfer signs. You still need the 6 to 51 St before the planned walk.",
    "feedback": [
      "Get off the 7 at Grand Central and follow the internal Lexington Avenue transfer signs. You still need the 6 to 51 St before the planned walk.",
      "Staying aboard for Times Square passes the intended Grand Central connection to the 6.",
      "The planned walk begins near 51 St. At Grand Central, stay inside the station and transfer to the 6."
    ]
  },
  {
    "scene": 4,
    "sceneTitle": "Grand Central Transfer",
    "skill": "Transfers and service",
    "tag": "Stay inside the paid area",
    "context": "You have left the 7 platform. You still need a Lexington Avenue train; the hotel is not at street level here.",
    "question": "Which information keeps you on the planned in-station transfer?",
    "type": "transfer",
    "options": [
      {
        "title": "Exit",
        "sub": "Street",
        "lines": [
          "Exit",
          "Street"
        ],
        "routes": [],
        "exit": true
      },
      {
        "title": "4 / 5 / 6",
        "sub": "Lexington Av",
        "lines": [
          "Lexington Av"
        ],
        "routes": [
          "4",
          "5",
          "6"
        ],
        "service": ""
      },
      {
        "title": "S",
        "sub": "Shuttle to Times Sq",
        "lines": [
          "Shuttle to Times Sq"
        ],
        "routes": [
          "S"
        ],
        "service": ""
      }
    ],
    "answer": 1,
    "explanation": "Follow Lexington Av 4 / 5 / 6 transfer information without passing an Exit. The shuttle goes to Times Square, not 51 St. The panels do not specify a real corridor or staircase.",
    "feedback": [
      "Exit leads out of the paid station area. Follow the internal Lexington Avenue transfer instead.",
      "Follow Lexington Av 4 / 5 / 6 transfer information without passing an Exit. The shuttle goes to Times Square, not 51 St. The panels do not specify a real corridor or staircase.",
      "The shuttle heads toward Times Square, not the Lexington Avenue 6 platform."
    ]
  },
  {
    "scene": 4,
    "sceneTitle": "Grand Central Transfer",
    "skill": "Transfers and service",
    "tag": "Read the service information",
    "context": "At Grand Central, you need to reach 51 St. Assume regular weekday daytime service with no disruptions. Compare these simplified station service panels.",
    "question": "Which service should you board?",
    "type": "service-board",
    "options": [
      {
        "title": "4 / 5",
        "sub": "Uptown & The Bronx / Express",
        "routes": [
          "4",
          "5"
        ],
        "direction": "Uptown & The Bronx",
        "service": "Express",
        "stops": [
          "59 St",
          "86 St"
        ]
      },
      {
        "title": "6",
        "sub": "Downtown / Local",
        "routes": [
          "6"
        ],
        "direction": "Downtown",
        "service": "Local",
        "stops": [
          "33 St",
          "28 St"
        ]
      },
      {
        "title": "6",
        "sub": "Uptown & The Bronx / Local",
        "routes": [
          "6"
        ],
        "direction": "Uptown & The Bronx",
        "service": "Local",
        "stops": [
          "51 St",
          "59 St"
        ]
      }
    ],
    "answer": 2,
    "explanation": "Board the uptown 6 local. Its next-stops panel includes 51 St. The uptown 4 and 5 express services go directly to 59 St, while the downtown 6 goes toward 33 St and 28 St, away from your destination.",
    "feedback": [
      "The uptown express panel lists 59 St next and omits 51 St. This service skips your destination.",
      "The downtown local panel lists 33 St and 28 St. It runs south, away from 51 St.",
      "Board the uptown 6 local. Its next-stops panel includes 51 St. The uptown 4 and 5 express services go directly to 59 St, while the downtown 6 goes toward 33 St and 28 St, away from your destination."
    ]
  },
  {
    "scene": 5,
    "sceneTitle": "Arriving at 51 St",
    "skill": "Arrival and exits",
    "tag": "Time your exit",
    "context": "You are riding the uptown 6 toward your hotel near 51 St. The onboard display shows the train between stations; the doors are closed.",
    "question": "What should you do next?",
    "type": "action",
    "options": [
      {
        "title": "Prepare to exit at the next stop",
        "sub": "Leave when the doors open there"
      },
      {
        "title": "Wait until the following stop",
        "sub": "Leave at 59 St"
      },
      {
        "title": "Wait for Grand Central",
        "sub": "Use the departed station as your exit cue"
      }
    ],
    "answer": 0,
    "explanation": "Prepare to get off at the next stop, 51 St, and leave only after the train stops and the doors open. The display shows Grand Central behind you and 51 St next; staying for the following stop takes you to 59 St.",
    "visual": {
      "kind": "onboard",
      "route": "6",
      "direction": "Uptown",
      "previous": "Grand Central-42 St",
      "next": "51 St",
      "following": "59 St"
    },
    "feedback": [
      "Prepare to get off at the next stop, 51 St, and leave only after the train stops and the doors open. The display shows Grand Central behind you and 51 St next; staying for the following stop takes you to 59 St.",
      "The next stop is 51 St. Waiting for the following stop takes you to 59 St, farther north than the planned exit.",
      "Grand Central is labeled Departed, so it is already behind you. The next stop is 51 St; prepare to leave there."
    ]
  },
  {
    "scene": 5,
    "sceneTitle": "Arriving at 51 St",
    "skill": "Arrival and exits",
    "tag": "Compare the study exits",
    "context": "You have arrived at 51 St. This hypothetical station diagram places three study exits along Lexington Avenue. These are invented study markers, not verified MTA exits.",
    "question": "Which marked exit puts you closest to East 52nd Street on this diagram?",
    "type": "action",
    "options": [
      {
        "title": "Study exit B",
        "sub": "At Lexington Av and E 52 St"
      },
      {
        "title": "Study exit A",
        "sub": "At Lexington Av and E 51 St"
      },
      {
        "title": "Study exit C",
        "sub": "At Lexington Av and E 53 St"
      }
    ],
    "answer": 0,
    "explanation": "Study exit B is drawn directly at East 52nd Street. A is one block south and C is one block north. These markers explain how to compare exit locations; they are not claims about actual station exits, corridors or access.",
    "visual": {
      "kind": "station-exits"
    },
    "feedback": [
      "Study exit B is drawn directly at East 52nd Street. A is one block south and C is one block north. These markers explain how to compare exit locations; they are not claims about actual station exits, corridors or access.",
      "Study exit A is drawn at East 51st Street, one block south of the target street.",
      "Study exit C is drawn at East 53rd Street, one block north of the target street."
    ]
  },
  {
    "scene": 6,
    "sceneTitle": "Walking to the Hotel",
    "skill": "Street navigation",
    "tag": "Choose your first walking direction",
    "context": "For this walking scene, you emerge at Lexington Avenue and East 51st Street. Your hotel is the Hilton Garden Inn at 206 East 52nd Street. Use the north-up map.",
    "question": "Which way should you walk first to reach East 52nd Street?",
    "type": "action",
    "options": [
      {
        "title": "North along Lexington Av",
        "sub": "Toward E 52 St"
      },
      {
        "title": "South along Lexington Av",
        "sub": "Toward E 50 St"
      },
      {
        "title": "West along E 51 St",
        "sub": "Toward other avenues"
      }
    ],
    "answer": 0,
    "explanation": "Walk north along Lexington Avenue for one block, from East 51st Street to East 52nd Street. South goes toward East 50th Street. West along East 51st Street does not reach the next numbered street.",
    "visual": {
      "kind": "street-map",
      "startStreet": 51
    },
    "feedback": [
      "Walk north along Lexington Avenue for one block, from East 51st Street to East 52nd Street. South goes toward East 50th Street. West along East 51st Street does not reach the next numbered street.",
      "Walking south decreases the street numbers toward East 50th Street, away from East 52nd Street.",
      "Walking west stays on East 51st Street. Walk north first to reach East 52nd Street."
    ]
  },
  {
    "scene": 6,
    "sceneTitle": "Walking to the Hotel",
    "skill": "Street navigation",
    "tag": "Complete the hotel walk",
    "context": "You have reached Lexington Avenue and East 52nd Street. The same map now marks your new position. Your hotel is at 206 East 52nd Street, east of Third Avenue.",
    "question": "Which walking route gets you to the hotel?",
    "type": "action",
    "options": [
      {
        "title": "Turn east onto E 52 St",
        "sub": "Cross Third Avenue; continue toward number 206"
      },
      {
        "title": "Turn west onto E 52 St",
        "sub": "Continue toward Park and Fifth Avenues"
      },
      {
        "title": "Continue north on Lexington Av",
        "sub": "Head toward E 53 St"
      }
    ],
    "answer": 0,
    "explanation": "Turn east onto East 52nd Street, cross Third Avenue using marked crossings, and continue toward number 206. Confirm the hotel name and building number. West goes away from the hotel marker, and north on Lexington Avenue leaves East 52nd Street.",
    "visual": {
      "kind": "street-map",
      "startStreet": 52
    },
    "feedback": [
      "Turn east onto East 52nd Street, cross Third Avenue using marked crossings, and continue toward number 206. Confirm the hotel name and building number. West goes away from the hotel marker, and north on Lexington Avenue leaves East 52nd Street.",
      "West leads toward Park and Fifth Avenues, opposite the hotel marker east of Third Avenue.",
      "Continuing north reaches East 53rd Street. The hotel is on East 52nd Street."
    ]
  }
];
