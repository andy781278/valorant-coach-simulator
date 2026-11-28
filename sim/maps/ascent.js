// Map data. Edit with sim/editor.html, then use Export .js to replace this file.
(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else (root.SIM_MAPS = root.SIM_MAPS || {})[data.id] = data;
})(typeof self !== 'undefined' ? self : this,
// SIM_MAP_BEGIN
{
 "id": "ascent",
 "name": "Ascent (rough draft)",
 "width": 1000,
 "height": 1000,
 "metersPerUnit": 0.12,
 "note": "Rough draft from memory of the layout. Geometry is approximate. Refine in sim/editor.html with a reference image.",
 "zones": [
  {
   "id": "def_spawn",
   "name": "Defender Spawn",
   "elevation": 0,
   "poly": [
    [
     380,
     40
    ],
    [
     620,
     40
    ],
    [
     620,
     170
    ],
    [
     380,
     170
    ]
   ]
  },
  {
   "id": "mid_top",
   "name": "Mid Top",
   "elevation": 0,
   "poly": [
    [
     450,
     170
    ],
    [
     580,
     170
    ],
    [
     580,
     330
    ],
    [
     450,
     330
    ]
   ]
  },
  {
   "id": "a_garden",
   "name": "A Garden",
   "elevation": 0,
   "poly": [
    [
     320,
     170
    ],
    [
     420,
     170
    ],
    [
     420,
     290
    ],
    [
     320,
     290
    ]
   ]
  },
  {
   "id": "a_heaven",
   "name": "A Heaven",
   "elevation": 3.5,
   "poly": [
    [
     180,
     170
    ],
    [
     320,
     170
    ],
    [
     320,
     230
    ],
    [
     180,
     230
    ]
   ]
  },
  {
   "id": "a_site",
   "name": "A Site",
   "elevation": 0,
   "poly": [
    [
     140,
     230
    ],
    [
     320,
     230
    ],
    [
     320,
     450
    ],
    [
     140,
     450
    ]
   ]
  },
  {
   "id": "a_tree",
   "name": "A Tree",
   "elevation": 0,
   "poly": [
    [
     320,
     290
    ],
    [
     420,
     290
    ],
    [
     420,
     420
    ],
    [
     320,
     420
    ]
   ]
  },
  {
   "id": "catwalk",
   "name": "Catwalk",
   "elevation": 0,
   "poly": [
    [
     420,
     330
    ],
    [
     460,
     330
    ],
    [
     460,
     520
    ],
    [
     420,
     520
    ]
   ]
  },
  {
   "id": "mid_courtyard",
   "name": "Mid Courtyard",
   "elevation": 0,
   "poly": [
    [
     460,
     330
    ],
    [
     580,
     330
    ],
    [
     580,
     560
    ],
    [
     460,
     560
    ]
   ]
  },
  {
   "id": "link",
   "name": "Mid Link",
   "elevation": 0,
   "poly": [
    [
     580,
     250
    ],
    [
     680,
     250
    ],
    [
     680,
     400
    ],
    [
     580,
     400
    ]
   ]
  },
  {
   "id": "market",
   "name": "Market",
   "elevation": 0,
   "poly": [
    [
     580,
     400
    ],
    [
     680,
     400
    ],
    [
     680,
     520
    ],
    [
     580,
     520
    ]
   ]
  },
  {
   "id": "a_main",
   "name": "A Main",
   "elevation": 0,
   "poly": [
    [
     60,
     450
    ],
    [
     200,
     450
    ],
    [
     200,
     690
    ],
    [
     60,
     690
    ]
   ]
  },
  {
   "id": "a_rafters",
   "name": "A Rafters",
   "elevation": 3,
   "poly": [
    [
     200,
     450
    ],
    [
     260,
     450
    ],
    [
     260,
     520
    ],
    [
     200,
     520
    ]
   ]
  },
  {
   "id": "a_lobby",
   "name": "A Lobby",
   "elevation": 0,
   "poly": [
    [
     60,
     690
    ],
    [
     330,
     690
    ],
    [
     330,
     830
    ],
    [
     60,
     830
    ]
   ]
  },
  {
   "id": "att_spawn",
   "name": "Attacker Spawn",
   "elevation": 0,
   "poly": [
    [
     330,
     760
    ],
    [
     680,
     760
    ],
    [
     680,
     960
    ],
    [
     330,
     960
    ]
   ]
  },
  {
   "id": "mid_bottom",
   "name": "Mid Bottom",
   "elevation": 0,
   "poly": [
    [
     460,
     560
    ],
    [
     580,
     560
    ],
    [
     580,
     760
    ],
    [
     460,
     760
    ]
   ]
  },
  {
   "id": "b_back",
   "name": "B Stairs",
   "elevation": 0,
   "poly": [
    [
     620,
     130
    ],
    [
     800,
     130
    ],
    [
     800,
     250
    ],
    [
     620,
     250
    ]
   ]
  },
  {
   "id": "b_site",
   "name": "B Site",
   "elevation": 0,
   "poly": [
    [
     680,
     250
    ],
    [
     880,
     250
    ],
    [
     880,
     480
    ],
    [
     680,
     480
    ]
   ]
  },
  {
   "id": "b_boathouse",
   "name": "B Boathouse",
   "elevation": 0,
   "poly": [
    [
     880,
     250
    ],
    [
     950,
     250
    ],
    [
     950,
     380
    ],
    [
     880,
     380
    ]
   ]
  },
  {
   "id": "b_main",
   "name": "B Main",
   "elevation": 0,
   "poly": [
    [
     800,
     480
    ],
    [
     900,
     480
    ],
    [
     900,
     720
    ],
    [
     800,
     720
    ]
   ]
  },
  {
   "id": "b_lobby",
   "name": "B Lobby",
   "elevation": 0,
   "poly": [
    [
     680,
     720
    ],
    [
     900,
     720
    ],
    [
     900,
     840
    ],
    [
     680,
     840
    ]
   ]
  }
 ],
 "paths": [
  {
   "a": "def_spawn",
   "b": "mid_top",
   "seconds": null
  },
  {
   "a": "def_spawn",
   "b": "a_garden",
   "seconds": null
  },
  {
   "a": "def_spawn",
   "b": "b_back",
   "seconds": null
  },
  {
   "a": "a_garden",
   "b": "a_heaven",
   "seconds": null
  },
  {
   "a": "a_garden",
   "b": "a_site",
   "seconds": null
  },
  {
   "a": "a_garden",
   "b": "a_tree",
   "seconds": null
  },
  {
   "a": "a_heaven",
   "b": "a_site",
   "seconds": null
  },
  {
   "a": "a_site",
   "b": "a_tree",
   "seconds": null
  },
  {
   "a": "a_tree",
   "b": "catwalk",
   "seconds": null
  },
  {
   "a": "catwalk",
   "b": "mid_courtyard",
   "seconds": null
  },
  {
   "a": "mid_top",
   "b": "mid_courtyard",
   "seconds": null
  },
  {
   "a": "mid_top",
   "b": "link",
   "seconds": null
  },
  {
   "a": "link",
   "b": "market",
   "seconds": null
  },
  {
   "a": "link",
   "b": "b_back",
   "seconds": null
  },
  {
   "a": "market",
   "b": "mid_courtyard",
   "seconds": null
  },
  {
   "a": "market",
   "b": "b_site",
   "seconds": null
  },
  {
   "a": "a_main",
   "b": "a_site",
   "seconds": null
  },
  {
   "a": "a_main",
   "b": "a_rafters",
   "seconds": null
  },
  {
   "a": "a_rafters",
   "b": "a_site",
   "seconds": null
  },
  {
   "a": "a_main",
   "b": "a_lobby",
   "seconds": null
  },
  {
   "a": "a_lobby",
   "b": "att_spawn",
   "seconds": null
  },
  {
   "a": "mid_bottom",
   "b": "mid_courtyard",
   "seconds": null
  },
  {
   "a": "mid_bottom",
   "b": "att_spawn",
   "seconds": null
  },
  {
   "a": "b_back",
   "b": "b_site",
   "seconds": null
  },
  {
   "a": "b_site",
   "b": "b_boathouse",
   "seconds": null
  },
  {
   "a": "b_main",
   "b": "b_site",
   "seconds": null
  },
  {
   "a": "b_main",
   "b": "b_lobby",
   "seconds": null
  },
  {
   "a": "b_lobby",
   "b": "att_spawn",
   "seconds": null
  }
 ],
 "walls": [
  {
   "x1": 380,
   "y1": 40,
   "x2": 620,
   "y2": 40,
   "base": 0,
   "height": 8
  },
  {
   "x1": 180,
   "y1": 170,
   "x2": 385,
   "y2": 170,
   "base": 0,
   "height": 8
  },
  {
   "x1": 415,
   "y1": 170,
   "x2": 490,
   "y2": 170,
   "base": 0,
   "height": 8
  },
  {
   "x1": 540,
   "y1": 170,
   "x2": 620,
   "y2": 170,
   "base": 0,
   "height": 8
  },
  {
   "x1": 380,
   "y1": 40,
   "x2": 380,
   "y2": 170,
   "base": 0,
   "height": 8
  },
  {
   "x1": 620,
   "y1": 40,
   "x2": 620,
   "y2": 135,
   "base": 0,
   "height": 8
  },
  {
   "x1": 620,
   "y1": 165,
   "x2": 620,
   "y2": 250,
   "base": 0,
   "height": 8
  },
  {
   "x1": 420,
   "y1": 330,
   "x2": 490,
   "y2": 330,
   "base": 0,
   "height": 8
  },
  {
   "x1": 550,
   "y1": 330,
   "x2": 580,
   "y2": 330,
   "base": 0,
   "height": 8
  },
  {
   "x1": 450,
   "y1": 170,
   "x2": 450,
   "y2": 330,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 170,
   "x2": 580,
   "y2": 270,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 310,
   "x2": 580,
   "y2": 443,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 478,
   "x2": 580,
   "y2": 760,
   "base": 0,
   "height": 8
  },
  {
   "x1": 320,
   "y1": 290,
   "x2": 350,
   "y2": 290,
   "base": 0,
   "height": 8
  },
  {
   "x1": 390,
   "y1": 290,
   "x2": 420,
   "y2": 290,
   "base": 0,
   "height": 8
  },
  {
   "x1": 320,
   "y1": 170,
   "x2": 320,
   "y2": 185,
   "base": 0,
   "height": 8
  },
  {
   "x1": 320,
   "y1": 215,
   "x2": 320,
   "y2": 240,
   "base": 0,
   "height": 8
  },
  {
   "x1": 320,
   "y1": 280,
   "x2": 320,
   "y2": 330,
   "base": 0,
   "height": 8
  },
  {
   "x1": 320,
   "y1": 380,
   "x2": 320,
   "y2": 450,
   "base": 0,
   "height": 8
  },
  {
   "x1": 420,
   "y1": 170,
   "x2": 420,
   "y2": 360,
   "base": 0,
   "height": 8
  },
  {
   "x1": 420,
   "y1": 390,
   "x2": 420,
   "y2": 520,
   "base": 0,
   "height": 8
  },
  {
   "x1": 140,
   "y1": 230,
   "x2": 180,
   "y2": 230,
   "base": 0,
   "height": 8
  },
  {
   "x1": 180,
   "y1": 230,
   "x2": 320,
   "y2": 230,
   "base": 0,
   "height": 4.4
  },
  {
   "x1": 180,
   "y1": 170,
   "x2": 180,
   "y2": 230,
   "base": 0,
   "height": 8
  },
  {
   "x1": 60,
   "y1": 450,
   "x2": 145,
   "y2": 450,
   "base": 0,
   "height": 8
  },
  {
   "x1": 195,
   "y1": 450,
   "x2": 200,
   "y2": 450,
   "base": 0,
   "height": 8
  },
  {
   "x1": 200,
   "y1": 450,
   "x2": 260,
   "y2": 450,
   "base": 0,
   "height": 3.9
  },
  {
   "x1": 260,
   "y1": 450,
   "x2": 320,
   "y2": 450,
   "base": 0,
   "height": 8
  },
  {
   "x1": 140,
   "y1": 230,
   "x2": 140,
   "y2": 450,
   "base": 0,
   "height": 8
  },
  {
   "x1": 320,
   "y1": 420,
   "x2": 420,
   "y2": 420,
   "base": 0,
   "height": 8
  },
  {
   "x1": 200,
   "y1": 520,
   "x2": 260,
   "y2": 520,
   "base": 0,
   "height": 8
  },
  {
   "x1": 420,
   "y1": 520,
   "x2": 460,
   "y2": 520,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 520,
   "x2": 680,
   "y2": 520,
   "base": 0,
   "height": 8
  },
  {
   "x1": 460,
   "y1": 520,
   "x2": 460,
   "y2": 760,
   "base": 0,
   "height": 8
  },
  {
   "x1": 460,
   "y1": 560,
   "x2": 490,
   "y2": 560,
   "base": 0,
   "height": 8
  },
  {
   "x1": 550,
   "y1": 560,
   "x2": 580,
   "y2": 560,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 250,
   "x2": 630,
   "y2": 250,
   "base": 0,
   "height": 8
  },
  {
   "x1": 670,
   "y1": 250,
   "x2": 715,
   "y2": 250,
   "base": 0,
   "height": 8
  },
  {
   "x1": 765,
   "y1": 250,
   "x2": 950,
   "y2": 250,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 400,
   "x2": 610,
   "y2": 400,
   "base": 0,
   "height": 8
  },
  {
   "x1": 650,
   "y1": 400,
   "x2": 680,
   "y2": 400,
   "base": 0,
   "height": 8
  },
  {
   "x1": 680,
   "y1": 250,
   "x2": 680,
   "y2": 420,
   "base": 0,
   "height": 8
  },
  {
   "x1": 680,
   "y1": 460,
   "x2": 680,
   "y2": 520,
   "base": 0,
   "height": 8
  },
  {
   "x1": 680,
   "y1": 720,
   "x2": 680,
   "y2": 773,
   "base": 0,
   "height": 8
  },
  {
   "x1": 680,
   "y1": 828,
   "x2": 680,
   "y2": 960,
   "base": 0,
   "height": 8
  },
  {
   "x1": 60,
   "y1": 690,
   "x2": 95,
   "y2": 690,
   "base": 0,
   "height": 8
  },
  {
   "x1": 165,
   "y1": 690,
   "x2": 330,
   "y2": 690,
   "base": 0,
   "height": 8
  },
  {
   "x1": 60,
   "y1": 450,
   "x2": 60,
   "y2": 830,
   "base": 0,
   "height": 8
  },
  {
   "x1": 200,
   "y1": 450,
   "x2": 200,
   "y2": 520,
   "base": 0,
   "height": 3.9
  },
  {
   "x1": 200,
   "y1": 520,
   "x2": 200,
   "y2": 690,
   "base": 0,
   "height": 8
  },
  {
   "x1": 260,
   "y1": 450,
   "x2": 260,
   "y2": 520,
   "base": 0,
   "height": 8
  },
  {
   "x1": 60,
   "y1": 830,
   "x2": 330,
   "y2": 830,
   "base": 0,
   "height": 8
  },
  {
   "x1": 330,
   "y1": 690,
   "x2": 330,
   "y2": 768,
   "base": 0,
   "height": 8
  },
  {
   "x1": 330,
   "y1": 823,
   "x2": 330,
   "y2": 960,
   "base": 0,
   "height": 8
  },
  {
   "x1": 330,
   "y1": 760,
   "x2": 490,
   "y2": 760,
   "base": 0,
   "height": 8
  },
  {
   "x1": 550,
   "y1": 760,
   "x2": 680,
   "y2": 760,
   "base": 0,
   "height": 8
  },
  {
   "x1": 330,
   "y1": 960,
   "x2": 680,
   "y2": 960,
   "base": 0,
   "height": 8
  },
  {
   "x1": 620,
   "y1": 130,
   "x2": 800,
   "y2": 130,
   "base": 0,
   "height": 8
  },
  {
   "x1": 800,
   "y1": 130,
   "x2": 800,
   "y2": 250,
   "base": 0,
   "height": 8
  },
  {
   "x1": 800,
   "y1": 480,
   "x2": 800,
   "y2": 720,
   "base": 0,
   "height": 8
  },
  {
   "x1": 680,
   "y1": 480,
   "x2": 813,
   "y2": 480,
   "base": 0,
   "height": 8
  },
  {
   "x1": 868,
   "y1": 480,
   "x2": 900,
   "y2": 480,
   "base": 0,
   "height": 8
  },
  {
   "x1": 880,
   "y1": 250,
   "x2": 880,
   "y2": 295,
   "base": 0,
   "height": 8
  },
  {
   "x1": 880,
   "y1": 335,
   "x2": 880,
   "y2": 480,
   "base": 0,
   "height": 8
  },
  {
   "x1": 880,
   "y1": 380,
   "x2": 950,
   "y2": 380,
   "base": 0,
   "height": 8
  },
  {
   "x1": 950,
   "y1": 250,
   "x2": 950,
   "y2": 380,
   "base": 0,
   "height": 8
  },
  {
   "x1": 680,
   "y1": 720,
   "x2": 820,
   "y2": 720,
   "base": 0,
   "height": 8
  },
  {
   "x1": 880,
   "y1": 720,
   "x2": 900,
   "y2": 720,
   "base": 0,
   "height": 8
  },
  {
   "x1": 900,
   "y1": 480,
   "x2": 900,
   "y2": 840,
   "base": 0,
   "height": 8
  },
  {
   "x1": 680,
   "y1": 840,
   "x2": 900,
   "y2": 840,
   "base": 0,
   "height": 8
  },
  {
   "x1": 225,
   "y1": 330,
   "x2": 260,
   "y2": 330,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 260,
   "y1": 330,
   "x2": 260,
   "y2": 365,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 260,
   "y1": 365,
   "x2": 225,
   "y2": 365,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 225,
   "y1": 365,
   "x2": 225,
   "y2": 330,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 175,
   "y1": 395,
   "x2": 200,
   "y2": 395,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 200,
   "y1": 395,
   "x2": 200,
   "y2": 420,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 200,
   "y1": 420,
   "x2": 175,
   "y2": 420,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 175,
   "y1": 420,
   "x2": 175,
   "y2": 395,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 750,
   "y1": 330,
   "x2": 790,
   "y2": 330,
   "base": 0,
   "height": 2.5
  },
  {
   "x1": 790,
   "y1": 330,
   "x2": 790,
   "y2": 370,
   "base": 0,
   "height": 2.5
  },
  {
   "x1": 790,
   "y1": 370,
   "x2": 750,
   "y2": 370,
   "base": 0,
   "height": 2.5
  },
  {
   "x1": 750,
   "y1": 370,
   "x2": 750,
   "y2": 330,
   "base": 0,
   "height": 2.5
  },
  {
   "x1": 820,
   "y1": 420,
   "x2": 845,
   "y2": 420,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 845,
   "y1": 420,
   "x2": 845,
   "y2": 445,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 845,
   "y1": 445,
   "x2": 820,
   "y2": 445,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 820,
   "y1": 445,
   "x2": 820,
   "y2": 420,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 505,
   "y1": 430,
   "x2": 535,
   "y2": 430,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 535,
   "y1": 430,
   "x2": 535,
   "y2": 460,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 535,
   "y1": 460,
   "x2": 505,
   "y2": 460,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 505,
   "y1": 460,
   "x2": 505,
   "y2": 430,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 600,
   "y1": 450,
   "x2": 625,
   "y2": 450,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 625,
   "y1": 450,
   "x2": 625,
   "y2": 475,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 625,
   "y1": 475,
   "x2": 600,
   "y2": 475,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 600,
   "y1": 475,
   "x2": 600,
   "y2": 450,
   "base": 0,
   "height": 1.2
  }
 ],
 "spots": [
  {
   "id": "def_spawn",
   "name": "Defender Spawn",
   "zone": "def_spawn",
   "x": 500,
   "y": 100,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "mid_top_corner",
   "name": "Mid Top Corner",
   "zone": "mid_top",
   "x": 470,
   "y": 190,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "mid_top_door",
   "name": "Mid Top Door",
   "zone": "mid_top",
   "x": 515,
   "y": 310,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "garden_door",
   "name": "Garden Door",
   "zone": "a_garden",
   "x": 370,
   "y": 190,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "garden_corner",
   "name": "Garden Corner",
   "zone": "a_garden",
   "x": 405,
   "y": 275,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "heaven_rail",
   "name": "Heaven Rail",
   "zone": "a_heaven",
   "x": 250,
   "y": 222,
   "elevation": 3.5,
   "cover": "half"
  },
  {
   "id": "heaven_back",
   "name": "Heaven Back",
   "zone": "a_heaven",
   "x": 200,
   "y": 185,
   "elevation": 3.5,
   "cover": "three_quarter"
  },
  {
   "id": "a_hell",
   "name": "A Hell",
   "zone": "a_site",
   "x": 160,
   "y": 245,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "a_generator",
   "name": "A Generator",
   "zone": "a_site",
   "x": 245,
   "y": 375,
   "elevation": 0,
   "cover": "three_quarter"
  },
  {
   "id": "a_wine",
   "name": "A Wine",
   "zone": "a_site",
   "x": 300,
   "y": 250,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "a_default",
   "name": "A Default",
   "zone": "a_site",
   "x": 215,
   "y": 300,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "a_main_exit",
   "name": "A Main Exit",
   "zone": "a_site",
   "x": 170,
   "y": 435,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "tree_corner",
   "name": "Tree Corner",
   "zone": "a_tree",
   "x": 335,
   "y": 400,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "tree_door",
   "name": "Tree Door",
   "zone": "a_tree",
   "x": 400,
   "y": 310,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "catwalk_top",
   "name": "Catwalk Top",
   "zone": "catwalk",
   "x": 440,
   "y": 345,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "catwalk_bottom",
   "name": "Catwalk Bottom",
   "zone": "catwalk",
   "x": 440,
   "y": 505,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "mid_box",
   "name": "Mid Box",
   "zone": "mid_courtyard",
   "x": 520,
   "y": 475,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "mid_cubby",
   "name": "Mid Cubby",
   "zone": "mid_courtyard",
   "x": 565,
   "y": 345,
   "elevation": 0,
   "cover": "three_quarter"
  },
  {
   "id": "courtyard_center",
   "name": "Courtyard Center",
   "zone": "mid_courtyard",
   "x": 520,
   "y": 390,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "link_corner",
   "name": "Link Corner",
   "zone": "link",
   "x": 665,
   "y": 265,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "market_window",
   "name": "Market Window",
   "zone": "market",
   "x": 595,
   "y": 420,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "market_door",
   "name": "Market Door",
   "zone": "market",
   "x": 665,
   "y": 440,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "a_main_mouth",
   "name": "A Main Mouth",
   "zone": "a_main",
   "x": 170,
   "y": 470,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "a_main_back",
   "name": "A Main Back",
   "zone": "a_main",
   "x": 100,
   "y": 660,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "rafters",
   "name": "A Rafters",
   "zone": "a_rafters",
   "x": 230,
   "y": 465,
   "elevation": 3,
   "cover": "half"
  },
  {
   "id": "a_lobby",
   "name": "A Lobby",
   "zone": "a_lobby",
   "x": 200,
   "y": 760,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "att_spawn",
   "name": "Attacker Spawn",
   "zone": "att_spawn",
   "x": 500,
   "y": 880,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "mid_bottom",
   "name": "Mid Bottom",
   "zone": "mid_bottom",
   "x": 520,
   "y": 700,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "mid_pizza",
   "name": "Mid Pizza",
   "zone": "mid_bottom",
   "x": 565,
   "y": 580,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "b_stairs",
   "name": "B Stairs",
   "zone": "b_back",
   "x": 740,
   "y": 235,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "b_default",
   "name": "B Default",
   "zone": "b_site",
   "x": 770,
   "y": 390,
   "elevation": 0,
   "cover": "three_quarter"
  },
  {
   "id": "b_back_site",
   "name": "B Back Site",
   "zone": "b_site",
   "x": 700,
   "y": 265,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "b_pillar",
   "name": "B Pillar",
   "zone": "b_site",
   "x": 835,
   "y": 430,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "b_main_exit",
   "name": "B Main Exit",
   "zone": "b_site",
   "x": 850,
   "y": 470,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "boathouse",
   "name": "B Boathouse",
   "zone": "b_boathouse",
   "x": 915,
   "y": 300,
   "elevation": 0,
   "cover": "three_quarter"
  },
  {
   "id": "b_main_mouth",
   "name": "B Main Mouth",
   "zone": "b_main",
   "x": 850,
   "y": 500,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "b_main_back",
   "name": "B Main Back",
   "zone": "b_main",
   "x": 880,
   "y": 700,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "b_lobby",
   "name": "B Lobby",
   "zone": "b_lobby",
   "x": 780,
   "y": 790,
   "elevation": 0,
   "cover": "none"
  }
 ],
 "visOverrides": {}
}
// SIM_MAP_END
);
