// Map data. Edit with editor.html, then use Export .js to replace this file.
(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else (root.SIM_MAPS = root.SIM_MAPS || {})[data.id] = data;
})(typeof self !== 'undefined' ? self : this,
// SIM_MAP_BEGIN
{
 "id": "ascent",
 "name": "Ascent",
 "width": 1000,
 "height": 1000,
 "metersPerUnit": 0.1429,
 "note": "Callout positions from Riot map data (valorant-api.com), in official minimap orientation: defenders left, attackers right, A top, B bottom. Zone shapes and walls are approximate; refine in editor.html over the minimap image.",
 "zones": [
  {
   "id": "def_spawn",
   "name": "Defender Spawn",
   "elevation": 0,
   "poly": [
    [
     40,
     300
    ],
    [
     230,
     300
    ],
    [
     230,
     560
    ],
    [
     40,
     560
    ]
   ]
  },
  {
   "id": "a_heaven",
   "name": "A Heaven",
   "elevation": 3.5,
   "poly": [
    [
     200,
     90
    ],
    [
     290,
     90
    ],
    [
     290,
     230
    ],
    [
     200,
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
     290,
     70
    ],
    [
     450,
     70
    ],
    [
     450,
     230
    ],
    [
     290,
     230
    ]
   ]
  },
  {
   "id": "a_wine",
   "name": "A Wine",
   "elevation": 0,
   "poly": [
    [
     450,
     20
    ],
    [
     540,
     20
    ],
    [
     540,
     130
    ],
    [
     450,
     130
    ]
   ]
  },
  {
   "id": "a_main",
   "name": "A Main",
   "elevation": 0,
   "poly": [
    [
     450,
     130
    ],
    [
     580,
     130
    ],
    [
     580,
     230
    ],
    [
     450,
     230
    ]
   ]
  },
  {
   "id": "a_lobby",
   "name": "A Lobby",
   "elevation": 0,
   "poly": [
    [
     580,
     170
    ],
    [
     760,
     170
    ],
    [
     760,
     420
    ],
    [
     700,
     420
    ],
    [
     700,
     340
    ],
    [
     580,
     340
    ]
   ]
  },
  {
   "id": "att_spawn",
   "name": "Attacker Spawn",
   "elevation": 0,
   "poly": [
    [
     700,
     420
    ],
    [
     940,
     420
    ],
    [
     940,
     660
    ],
    [
     700,
     660
    ]
   ]
  },
  {
   "id": "a_garden",
   "name": "A Garden",
   "elevation": 0,
   "poly": [
    [
     230,
     230
    ],
    [
     340,
     230
    ],
    [
     340,
     360
    ],
    [
     230,
     360
    ]
   ]
  },
  {
   "id": "a_tree",
   "name": "A Tree",
   "elevation": 0,
   "poly": [
    [
     340,
     230
    ],
    [
     470,
     230
    ],
    [
     470,
     310
    ],
    [
     340,
     310
    ]
   ]
  },
  {
   "id": "mid_cubby",
   "name": "Mid Cubby",
   "elevation": 0,
   "poly": [
    [
     420,
     310
    ],
    [
     500,
     310
    ],
    [
     500,
     380
    ],
    [
     420,
     380
    ]
   ]
  },
  {
   "id": "catwalk",
   "name": "Mid Catwalk",
   "elevation": 0,
   "poly": [
    [
     440,
     380
    ],
    [
     590,
     380
    ],
    [
     590,
     440
    ],
    [
     440,
     440
    ]
   ]
  },
  {
   "id": "mid_top",
   "name": "Mid Top",
   "elevation": 0,
   "poly": [
    [
     590,
     340
    ],
    [
     700,
     340
    ],
    [
     700,
     520
    ],
    [
     590,
     520
    ]
   ]
  },
  {
   "id": "courtyard",
   "name": "Mid Courtyard",
   "elevation": 0,
   "poly": [
    [
     440,
     440
    ],
    [
     590,
     440
    ],
    [
     590,
     570
    ],
    [
     440,
     570
    ]
   ]
  },
  {
   "id": "mid_bottom",
   "name": "Mid Bottom",
   "elevation": 0,
   "poly": [
    [
     350,
     440
    ],
    [
     440,
     440
    ],
    [
     440,
     560
    ],
    [
     350,
     560
    ]
   ]
  },
  {
   "id": "market",
   "name": "Mid Market",
   "elevation": 0,
   "poly": [
    [
     230,
     400
    ],
    [
     350,
     400
    ],
    [
     350,
     640
    ],
    [
     230,
     640
    ]
   ]
  },
  {
   "id": "mid_link",
   "name": "Mid Link",
   "elevation": 0,
   "poly": [
    [
     460,
     570
    ],
    [
     570,
     570
    ],
    [
     570,
     670
    ],
    [
     460,
     670
    ]
   ]
  },
  {
   "id": "b_lobby",
   "name": "B Lobby",
   "elevation": 0,
   "poly": [
    [
     600,
     660
    ],
    [
     800,
     660
    ],
    [
     800,
     780
    ],
    [
     600,
     780
    ]
   ]
  },
  {
   "id": "b_main",
   "name": "B Main",
   "elevation": 0,
   "poly": [
    [
     360,
     670
    ],
    [
     600,
     670
    ],
    [
     600,
     760
    ],
    [
     360,
     760
    ]
   ]
  },
  {
   "id": "b_site",
   "name": "B Site",
   "elevation": 0,
   "poly": [
    [
     170,
     640
    ],
    [
     360,
     640
    ],
    [
     360,
     830
    ],
    [
     170,
     830
    ]
   ]
  },
  {
   "id": "b_boathouse",
   "name": "B Boathouse",
   "elevation": 0,
   "poly": [
    [
     180,
     830
    ],
    [
     340,
     830
    ],
    [
     340,
     940
    ],
    [
     180,
     940
    ]
   ]
  },
  {
   "id": "b_stairs",
   "name": "B Stairs",
   "elevation": 0,
   "poly": [
    [
     80,
     560
    ],
    [
     170,
     560
    ],
    [
     170,
     720
    ],
    [
     80,
     720
    ]
   ]
  }
 ],
 "paths": [
  {
   "a": "def_spawn",
   "b": "a_garden",
   "seconds": null
  },
  {
   "a": "a_garden",
   "b": "a_heaven",
   "seconds": null
  },
  {
   "a": "a_heaven",
   "b": "a_site",
   "seconds": null
  },
  {
   "a": "a_garden",
   "b": "a_site",
   "seconds": null
  },
  {
   "a": "a_site",
   "b": "a_wine",
   "seconds": null
  },
  {
   "a": "a_site",
   "b": "a_main",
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
   "a": "a_tree",
   "b": "a_site",
   "seconds": null
  },
  {
   "a": "a_tree",
   "b": "a_garden",
   "seconds": null
  },
  {
   "a": "a_tree",
   "b": "mid_cubby",
   "seconds": null
  },
  {
   "a": "mid_cubby",
   "b": "catwalk",
   "seconds": null
  },
  {
   "a": "catwalk",
   "b": "mid_top",
   "seconds": null
  },
  {
   "a": "catwalk",
   "b": "courtyard",
   "seconds": null
  },
  {
   "a": "mid_top",
   "b": "courtyard",
   "seconds": null
  },
  {
   "a": "mid_top",
   "b": "att_spawn",
   "seconds": null
  },
  {
   "a": "courtyard",
   "b": "mid_bottom",
   "seconds": null
  },
  {
   "a": "mid_bottom",
   "b": "market",
   "seconds": null
  },
  {
   "a": "market",
   "b": "def_spawn",
   "seconds": null
  },
  {
   "a": "market",
   "b": "b_site",
   "seconds": null
  },
  {
   "a": "courtyard",
   "b": "mid_link",
   "seconds": null
  },
  {
   "a": "mid_link",
   "b": "b_main",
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
  },
  {
   "a": "b_main",
   "b": "b_site",
   "seconds": null
  },
  {
   "a": "b_site",
   "b": "b_boathouse",
   "seconds": null
  },
  {
   "a": "b_site",
   "b": "b_stairs",
   "seconds": null
  },
  {
   "a": "b_stairs",
   "b": "def_spawn",
   "seconds": null
  }
 ],
 "walls": [
  {
   "x1": 40,
   "y1": 300,
   "x2": 230,
   "y2": 300,
   "base": 0,
   "height": 8
  },
  {
   "x1": 230,
   "y1": 230,
   "x2": 230,
   "y2": 310,
   "base": 0,
   "height": 8
  },
  {
   "x1": 230,
   "y1": 350,
   "x2": 230,
   "y2": 450,
   "base": 0,
   "height": 8
  },
  {
   "x1": 230,
   "y1": 510,
   "x2": 230,
   "y2": 640,
   "base": 0,
   "height": 8
  },
  {
   "x1": 40,
   "y1": 560,
   "x2": 100,
   "y2": 560,
   "base": 0,
   "height": 8
  },
  {
   "x1": 150,
   "y1": 560,
   "x2": 230,
   "y2": 560,
   "base": 0,
   "height": 8
  },
  {
   "x1": 350,
   "y1": 560,
   "x2": 440,
   "y2": 560,
   "base": 0,
   "height": 8
  },
  {
   "x1": 40,
   "y1": 300,
   "x2": 40,
   "y2": 560,
   "base": 0,
   "height": 8
  },
  {
   "x1": 200,
   "y1": 90,
   "x2": 290,
   "y2": 90,
   "base": 0,
   "height": 8
  },
  {
   "x1": 290,
   "y1": 70,
   "x2": 290,
   "y2": 90,
   "base": 0,
   "height": 8
  },
  {
   "x1": 290,
   "y1": 90,
   "x2": 290,
   "y2": 230,
   "base": 0,
   "height": 4.4
  },
  {
   "x1": 200,
   "y1": 230,
   "x2": 242.5,
   "y2": 230,
   "base": 0,
   "height": 8
  },
  {
   "x1": 277.5,
   "y1": 230,
   "x2": 295,
   "y2": 230,
   "base": 0,
   "height": 8
  },
  {
   "x1": 335,
   "y1": 230,
   "x2": 367.5,
   "y2": 230,
   "base": 0,
   "height": 8
  },
  {
   "x1": 422.5,
   "y1": 230,
   "x2": 580,
   "y2": 230,
   "base": 0,
   "height": 8
  },
  {
   "x1": 200,
   "y1": 90,
   "x2": 200,
   "y2": 230,
   "base": 0,
   "height": 8
  },
  {
   "x1": 290,
   "y1": 70,
   "x2": 450,
   "y2": 70,
   "base": 0,
   "height": 8
  },
  {
   "x1": 450,
   "y1": 20,
   "x2": 450,
   "y2": 75,
   "base": 0,
   "height": 8
  },
  {
   "x1": 450,
   "y1": 125,
   "x2": 450,
   "y2": 152.5,
   "base": 0,
   "height": 8
  },
  {
   "x1": 450,
   "y1": 207.5,
   "x2": 450,
   "y2": 230,
   "base": 0,
   "height": 8
  },
  {
   "x1": 450,
   "y1": 20,
   "x2": 540,
   "y2": 20,
   "base": 0,
   "height": 8
  },
  {
   "x1": 540,
   "y1": 20,
   "x2": 540,
   "y2": 130,
   "base": 0,
   "height": 8
  },
  {
   "x1": 450,
   "y1": 130,
   "x2": 580,
   "y2": 130,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 130,
   "x2": 580,
   "y2": 175,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 225,
   "x2": 580,
   "y2": 340,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 170,
   "x2": 760,
   "y2": 170,
   "base": 0,
   "height": 8
  },
  {
   "x1": 760,
   "y1": 170,
   "x2": 760,
   "y2": 420,
   "base": 0,
   "height": 8
  },
  {
   "x1": 700,
   "y1": 420,
   "x2": 705,
   "y2": 420,
   "base": 0,
   "height": 8
  },
  {
   "x1": 755,
   "y1": 420,
   "x2": 940,
   "y2": 420,
   "base": 0,
   "height": 8
  },
  {
   "x1": 700,
   "y1": 340,
   "x2": 700,
   "y2": 447.5,
   "base": 0,
   "height": 8
  },
  {
   "x1": 700,
   "y1": 492.5,
   "x2": 700,
   "y2": 660,
   "base": 0,
   "height": 8
  },
  {
   "x1": 580,
   "y1": 340,
   "x2": 700,
   "y2": 340,
   "base": 0,
   "height": 8
  },
  {
   "x1": 940,
   "y1": 420,
   "x2": 940,
   "y2": 660,
   "base": 0,
   "height": 8
  },
  {
   "x1": 600,
   "y1": 660,
   "x2": 720,
   "y2": 660,
   "base": 0,
   "height": 8
  },
  {
   "x1": 780,
   "y1": 660,
   "x2": 940,
   "y2": 660,
   "base": 0,
   "height": 8
  },
  {
   "x1": 340,
   "y1": 230,
   "x2": 340,
   "y2": 247.5,
   "base": 0,
   "height": 8
  },
  {
   "x1": 340,
   "y1": 292.5,
   "x2": 340,
   "y2": 360,
   "base": 0,
   "height": 8
  },
  {
   "x1": 340,
   "y1": 830,
   "x2": 340,
   "y2": 940,
   "base": 0,
   "height": 8
  },
  {
   "x1": 230,
   "y1": 360,
   "x2": 340,
   "y2": 360,
   "base": 0,
   "height": 8
  },
  {
   "x1": 470,
   "y1": 230,
   "x2": 470,
   "y2": 310,
   "base": 0,
   "height": 8
  },
  {
   "x1": 340,
   "y1": 310,
   "x2": 425,
   "y2": 310,
   "base": 0,
   "height": 8
  },
  {
   "x1": 465,
   "y1": 310,
   "x2": 500,
   "y2": 310,
   "base": 0,
   "height": 8
  },
  {
   "x1": 500,
   "y1": 310,
   "x2": 500,
   "y2": 380,
   "base": 0,
   "height": 8
  },
  {
   "x1": 420,
   "y1": 380,
   "x2": 440,
   "y2": 380,
   "base": 0,
   "height": 8
  },
  {
   "x1": 500,
   "y1": 380,
   "x2": 590,
   "y2": 380,
   "base": 0,
   "height": 8
  },
  {
   "x1": 420,
   "y1": 310,
   "x2": 420,
   "y2": 380,
   "base": 0,
   "height": 8
  },
  {
   "x1": 590,
   "y1": 340,
   "x2": 590,
   "y2": 387.5,
   "base": 0,
   "height": 8
  },
  {
   "x1": 590,
   "y1": 432.5,
   "x2": 590,
   "y2": 450,
   "base": 0,
   "height": 8
  },
  {
   "x1": 590,
   "y1": 510,
   "x2": 590,
   "y2": 570,
   "base": 0,
   "height": 8
  },
  {
   "x1": 350,
   "y1": 440,
   "x2": 460,
   "y2": 440,
   "base": 0,
   "height": 8
  },
  {
   "x1": 570,
   "y1": 440,
   "x2": 590,
   "y2": 440,
   "base": 0,
   "height": 8
  },
  {
   "x1": 440,
   "y1": 380,
   "x2": 440,
   "y2": 455,
   "base": 0,
   "height": 8
  },
  {
   "x1": 440,
   "y1": 545,
   "x2": 440,
   "y2": 570,
   "base": 0,
   "height": 8
  },
  {
   "x1": 590,
   "y1": 520,
   "x2": 700,
   "y2": 520,
   "base": 0,
   "height": 8
  },
  {
   "x1": 440,
   "y1": 570,
   "x2": 492.5,
   "y2": 570,
   "base": 0,
   "height": 8
  },
  {
   "x1": 537.5,
   "y1": 570,
   "x2": 590,
   "y2": 570,
   "base": 0,
   "height": 8
  },
  {
   "x1": 350,
   "y1": 400,
   "x2": 350,
   "y2": 477.5,
   "base": 0,
   "height": 8
  },
  {
   "x1": 350,
   "y1": 522.5,
   "x2": 350,
   "y2": 640,
   "base": 0,
   "height": 8
  },
  {
   "x1": 230,
   "y1": 400,
   "x2": 350,
   "y2": 400,
   "base": 0,
   "height": 8
  },
  {
   "x1": 170,
   "y1": 640,
   "x2": 270,
   "y2": 640,
   "base": 0,
   "height": 8
  },
  {
   "x1": 310,
   "y1": 640,
   "x2": 360,
   "y2": 640,
   "base": 0,
   "height": 8
  },
  {
   "x1": 570,
   "y1": 570,
   "x2": 570,
   "y2": 670,
   "base": 0,
   "height": 8
  },
  {
   "x1": 360,
   "y1": 670,
   "x2": 492.5,
   "y2": 670,
   "base": 0,
   "height": 8
  },
  {
   "x1": 537.5,
   "y1": 670,
   "x2": 600,
   "y2": 670,
   "base": 0,
   "height": 8
  },
  {
   "x1": 460,
   "y1": 570,
   "x2": 460,
   "y2": 670,
   "base": 0,
   "height": 8
  },
  {
   "x1": 800,
   "y1": 660,
   "x2": 800,
   "y2": 780,
   "base": 0,
   "height": 8
  },
  {
   "x1": 600,
   "y1": 780,
   "x2": 800,
   "y2": 780,
   "base": 0,
   "height": 8
  },
  {
   "x1": 600,
   "y1": 660,
   "x2": 600,
   "y2": 685,
   "base": 0,
   "height": 8
  },
  {
   "x1": 600,
   "y1": 745,
   "x2": 600,
   "y2": 780,
   "base": 0,
   "height": 8
  },
  {
   "x1": 360,
   "y1": 760,
   "x2": 600,
   "y2": 760,
   "base": 0,
   "height": 8
  },
  {
   "x1": 360,
   "y1": 640,
   "x2": 360,
   "y2": 685,
   "base": 0,
   "height": 8
  },
  {
   "x1": 360,
   "y1": 745,
   "x2": 360,
   "y2": 830,
   "base": 0,
   "height": 8
  },
  {
   "x1": 170,
   "y1": 830,
   "x2": 235,
   "y2": 830,
   "base": 0,
   "height": 8
  },
  {
   "x1": 285,
   "y1": 830,
   "x2": 360,
   "y2": 830,
   "base": 0,
   "height": 8
  },
  {
   "x1": 170,
   "y1": 560,
   "x2": 170,
   "y2": 657.5,
   "base": 0,
   "height": 8
  },
  {
   "x1": 170,
   "y1": 702.5,
   "x2": 170,
   "y2": 830,
   "base": 0,
   "height": 8
  },
  {
   "x1": 180,
   "y1": 940,
   "x2": 340,
   "y2": 940,
   "base": 0,
   "height": 8
  },
  {
   "x1": 180,
   "y1": 830,
   "x2": 180,
   "y2": 940,
   "base": 0,
   "height": 8
  },
  {
   "x1": 80,
   "y1": 720,
   "x2": 170,
   "y2": 720,
   "base": 0,
   "height": 8
  },
  {
   "x1": 80,
   "y1": 560,
   "x2": 80,
   "y2": 720,
   "base": 0,
   "height": 8
  },
  {
   "x1": 395,
   "y1": 150,
   "x2": 425,
   "y2": 150,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 425,
   "y1": 150,
   "x2": 425,
   "y2": 180,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 425,
   "y1": 180,
   "x2": 395,
   "y2": 180,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 395,
   "y1": 180,
   "x2": 395,
   "y2": 150,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 225,
   "y1": 715,
   "x2": 265,
   "y2": 715,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 265,
   "y1": 715,
   "x2": 265,
   "y2": 750,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 265,
   "y1": 750,
   "x2": 225,
   "y2": 750,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 225,
   "y1": 750,
   "x2": 225,
   "y2": 715,
   "base": 0,
   "height": 2.2
  },
  {
   "x1": 530,
   "y1": 515,
   "x2": 560,
   "y2": 515,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 560,
   "y1": 515,
   "x2": 560,
   "y2": 545,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 560,
   "y1": 545,
   "x2": 530,
   "y2": 545,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 530,
   "y1": 545,
   "x2": 530,
   "y2": 515,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 320,
   "y1": 110,
   "x2": 340,
   "y2": 110,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 340,
   "y1": 110,
   "x2": 340,
   "y2": 130,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 340,
   "y1": 130,
   "x2": 320,
   "y2": 130,
   "base": 0,
   "height": 1.2
  },
  {
   "x1": 320,
   "y1": 130,
   "x2": 320,
   "y2": 110,
   "base": 0,
   "height": 1.2
  }
 ],
 "spots": [
  {
   "id": "def_spawn",
   "name": "Defender Spawn",
   "zone": "def_spawn",
   "x": 132,
   "y": 434,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "a_rafters",
   "name": "A Rafters",
   "zone": "a_heaven",
   "x": 239,
   "y": 144,
   "elevation": 3.5,
   "cover": "half"
  },
  {
   "id": "a_heaven_back",
   "name": "A Heaven Back",
   "zone": "a_heaven",
   "x": 215,
   "y": 105,
   "elevation": 3.5,
   "cover": "three_quarter"
  },
  {
   "id": "a_heaven_rail",
   "name": "A Heaven Rail",
   "zone": "a_heaven",
   "x": 282,
   "y": 150,
   "elevation": 3.5,
   "cover": "half"
  },
  {
   "id": "a_heaven_stairs",
   "name": "A Heaven Stairs",
   "zone": "a_heaven",
   "x": 260,
   "y": 215,
   "elevation": 3.5,
   "cover": "half"
  },
  {
   "id": "a_site",
   "name": "A Site",
   "zone": "a_site",
   "x": 350,
   "y": 142,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "a_hell",
   "name": "A Hell",
   "zone": "a_site",
   "x": 305,
   "y": 210,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "a_generator",
   "name": "A Generator",
   "zone": "a_site",
   "x": 435,
   "y": 165,
   "elevation": 0,
   "cover": "three_quarter"
  },
  {
   "id": "a_site_back",
   "name": "A Site Back",
   "zone": "a_site",
   "x": 310,
   "y": 85,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "a_wine",
   "name": "A Wine",
   "zone": "a_wine",
   "x": 486,
   "y": 58,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "a_main",
   "name": "A Main",
   "zone": "a_main",
   "x": 484,
   "y": 201,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "a_main_back",
   "name": "A Main Back",
   "zone": "a_main",
   "x": 565,
   "y": 190,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "a_lobby",
   "name": "A Lobby",
   "zone": "a_lobby",
   "x": 603,
   "y": 259,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "att_spawn",
   "name": "Attacker Spawn",
   "zone": "att_spawn",
   "x": 817,
   "y": 569,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "a_garden",
   "name": "A Garden",
   "zone": "a_garden",
   "x": 285,
   "y": 309,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "a_window",
   "name": "A Window",
   "zone": "a_garden",
   "x": 241,
   "y": 292,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "a_tree",
   "name": "A Tree",
   "zone": "a_tree",
   "x": 398,
   "y": 295,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "a_tree_exit",
   "name": "A Tree Exit",
   "zone": "a_tree",
   "x": 395,
   "y": 240,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "mid_cubby",
   "name": "Mid Cubby",
   "zone": "mid_cubby",
   "x": 455,
   "y": 336,
   "elevation": 0,
   "cover": "three_quarter"
  },
  {
   "id": "catwalk",
   "name": "Mid Catwalk",
   "zone": "catwalk",
   "x": 525,
   "y": 411,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "mid_top",
   "name": "Mid Top",
   "zone": "mid_top",
   "x": 665,
   "y": 380,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "mid_top_corner",
   "name": "Mid Top Corner",
   "zone": "mid_top",
   "x": 605,
   "y": 505,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "courtyard",
   "name": "Mid Courtyard",
   "zone": "courtyard",
   "x": 493,
   "y": 488,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "courtyard_box",
   "name": "Courtyard Box",
   "zone": "courtyard",
   "x": 545,
   "y": 530,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "mid_bottom",
   "name": "Mid Bottom",
   "zone": "mid_bottom",
   "x": 397,
   "y": 495,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "market",
   "name": "Mid Market",
   "zone": "market",
   "x": 298,
   "y": 497,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "mid_pizza",
   "name": "Mid Pizza",
   "zone": "market",
   "x": 306,
   "y": 447,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "market_door",
   "name": "Market Door",
   "zone": "market",
   "x": 290,
   "y": 625,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "mid_link",
   "name": "Mid Link",
   "zone": "mid_link",
   "x": 514,
   "y": 617,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "b_lobby",
   "name": "B Lobby",
   "zone": "b_lobby",
   "x": 717,
   "y": 678,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "b_main",
   "name": "B Main",
   "zone": "b_main",
   "x": 405,
   "y": 712,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "b_main_back",
   "name": "B Main Back",
   "zone": "b_main",
   "x": 580,
   "y": 740,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "b_site",
   "name": "B Site",
   "zone": "b_site",
   "x": 285,
   "y": 737,
   "elevation": 0,
   "cover": "none"
  },
  {
   "id": "b_site_box",
   "name": "B Site Box",
   "zone": "b_site",
   "x": 245,
   "y": 700,
   "elevation": 0,
   "cover": "three_quarter"
  },
  {
   "id": "b_site_back",
   "name": "B Site Back",
   "zone": "b_site",
   "x": 190,
   "y": 800,
   "elevation": 0,
   "cover": "half"
  },
  {
   "id": "b_boathouse",
   "name": "B Boathouse",
   "zone": "b_boathouse",
   "x": 270,
   "y": 887,
   "elevation": 0,
   "cover": "three_quarter"
  },
  {
   "id": "b_stairs",
   "name": "B Stairs",
   "zone": "b_stairs",
   "x": 125,
   "y": 640,
   "elevation": 0,
   "cover": "half"
  }
 ],
 "visOverrides": {}
}
// SIM_MAP_END
);
