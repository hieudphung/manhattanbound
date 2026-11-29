/* transfers lesson: three teaching sections, then guided practice. */
window.LESSONS = window.LESSONS || {};
window.QUESTION_BANKS = window.QUESTION_BANKS || {};
window.LESSONS["transfers"] = {
  "sections": [
    {
      "title": "Change trains inside the station",
      "paragraphs": [
        "At Grand Central-42 St, leave the 7 and follow the signs for the Lexington Avenue 4, 5, and 6 services.",
        "This is an in-station transfer. Follow transfer signs within the paid area rather than following an Exit sign and paying to re-enter."
      ],
      "visual": {
        "kind": "journey",
        "stops": [
          "Arrive on the 7",
          "Follow transfer signs",
          "Lexington Avenue 4 / 5 / 6"
        ]
      },
      "caption": "A service sequence, not a verified staircase or corridor layout."
    },
    {
      "title": "Choose uptown, not downtown",
      "paragraphs": [
        "Our destination, 51 St, is north of Grand Central at 42 St. Follow Uptown & The Bronx signs.",
        "Downtown & Brooklyn goes the opposite way. On a combined sign, Brooklyn applies to the 4 and 5; the 6 itself stays in Manhattan and the Bronx."
      ],
      "visual": {
        "kind": "signs",
        "type": "direction",
        "options": [
          {
            "title": "6",
            "sub": "Uptown & The Bronx / Local",
            "lines": [
              "Uptown &",
              "The Bronx"
            ],
            "routes": [
              "6"
            ],
            "service": "Local"
          },
          {
            "title": "4 / 5 / 6",
            "sub": "Downtown & Brooklyn",
            "lines": [
              "Downtown &",
              "Brooklyn"
            ],
            "routes": [
              "4",
              "5",
              "6"
            ]
          }
        ]
      },
      "caption": "Read the direction heading before choosing the local or express route."
    },
    {
      "title": "Use the 6 local for 51 St",
      "paragraphs": [
        "During regular weekday daytime service, the uptown 6 local stops at 51 St. The uptown 4 and 5 express trains skip it.",
        "Confirm both pieces of information: Uptown is the direction, and 6 Local is the service. Check current service notices before a real trip."
      ],
      "visual": {
        "kind": "signs",
        "type": "direction",
        "options": [
          {
            "title": "6",
            "sub": "Uptown & The Bronx / Local",
            "lines": [
              "Uptown &",
              "The Bronx"
            ],
            "routes": [
              "6"
            ],
            "service": "Local"
          },
          {
            "title": "4 / 5",
            "sub": "Uptown & The Bronx / Express",
            "lines": [
              "Uptown &",
              "The Bronx"
            ],
            "routes": [
              "4",
              "5"
            ],
            "service": "Express"
          }
        ]
      },
      "caption": "The two signs show service choices, not adjacent staircase positions."
    }
  ]
};
window.QUESTION_BANKS["transfers"] = [
  {
    "tag": "Make the stop at 51 St",
    "context": "It is regular weekday daytime service. You have reached the Lexington Avenue services at Grand Central.",
    "question": "Which train should you take to 51 St?",
    "type": "direction",
    "options": [
      {
        "title": "6",
        "sub": "Downtown / Local",
        "lines": [
          "Downtown"
        ],
        "routes": [
          "6"
        ],
        "service": "Local"
      },
      {
        "title": "6",
        "sub": "Uptown & The Bronx / Local",
        "lines": [
          "Uptown &",
          "The Bronx"
        ],
        "routes": [
          "6"
        ],
        "service": "Local"
      },
      {
        "title": "4 / 5",
        "sub": "Uptown & The Bronx / Express",
        "lines": [
          "Uptown &",
          "The Bronx"
        ],
        "routes": [
          "4",
          "5"
        ],
        "service": "Express"
      }
    ],
    "answer": 1,
    "explanation": "Choose the uptown 6 local. It travels north and serves 51 St.",
    "feedback": [
      "A downtown 6 runs away from 51 St. You need the uptown direction.",
      "The uptown 6 local makes the 51 St stop in our plan.",
      "During regular weekday daytime service, the 4 and 5 express trains skip 51 St. Use the 6 local."
    ]
  },
  {
    "tag": "Stay on the transfer route",
    "context": "You have left the 7 at Grand Central. You still need to reach the Lexington Avenue platform inside the paid area.",
    "question": "Which sign should you follow before choosing uptown local service?",
    "type": "transfer",
    "options": [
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
    "answer": 0,
    "explanation": "Follow the Lexington Avenue 4 / 5 / 6 transfer sign inside the station, then select the uptown 6 local.",
    "feedback": [
      "The Lexington Avenue routes include the 6. Stay inside the paid area and then check direction and local service.",
      "Exit leads out to the street. You can make this transfer without leaving the paid area.",
      "The shuttle takes you toward Times Square, not the Lexington Avenue 6 platform."
    ]
  }
];
