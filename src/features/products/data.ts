import type { Product, ProductSpec } from "./types";

/**
 * Product names, categories, photos and publishable descriptive attributes
 * transcribed from PDN's public product catalogue. Verified measurements and
 * specifications await docs/old-products.txt and PDN confirmation; nothing here
 * is inferred or estimated.
 */
export const PRODUCTS: Product[] = [
    {
      "id": "glass-passenger-lift-bp749e7c09f8",
      "name": "Glass Passenger Lift",
      "categories": [
        "homes",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/Tj6OBJfXNJcfaB_P3zd7w.webp",
          "alt": "Glass Passenger Lift",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/8HphCPvDFS8hPnahyCwDH.webp",
          "alt": "Glass Passenger Lift, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/_63OJuruogV4UMjLqInCD.webp",
          "alt": "Glass Passenger Lift, view 3",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Malls"
        },
        {
          "label": "Door Style",
          "value": "Manual"
        },
        {
          "label": "Cabin Finish",
          "value": "Glass"
        }
      ]
    },
    {
      "id": "showroom-passenger-lift-bp777f956a59",
      "name": "Showroom Passenger Lift",
      "categories": [
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/4JHrg1O-6BccVFbitG0pH.webp",
          "alt": "Showroom Passenger Lift",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/5EMkfYvrb1WDHIr9cxZR6.webp",
          "alt": "Showroom Passenger Lift, view 2",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Showroom"
        },
        {
          "label": "Cabin Finish",
          "value": "Glass"
        }
      ]
    },
    {
      "id": "side-opening-elevator-door-bp08f27f5647",
      "name": "Side Opening Elevator Door",
      "categories": [
        "homes",
        "industrial",
        "platforms",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/OKu45ATCwvgXpE2csN72q.webp",
          "alt": "Side Opening Elevator Door",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/-BG3dFkDnL2wVCt-wFKbm.webp",
          "alt": "Side Opening Elevator Door, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/90aBIPisTsxsfGQEzevPu.webp",
          "alt": "Side Opening Elevator Door, view 3",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Door Opening Type",
          "value": "Telescopic"
        },
        {
          "label": "Door Operation",
          "value": "Automatic"
        },
        {
          "label": "Material",
          "value": "Mild Steel"
        },
        {
          "label": "Door Panel Finish",
          "value": "Powder Coated"
        }
      ]
    },
    {
      "id": "4-passenger-lift-bp81af7a5a88",
      "name": "4 Passenger Lift",
      "categories": [
        "homes",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/QLjQq1nHKMGD0T-ORAx1u.webp",
          "alt": "4 Passenger Lift",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Lift Type",
          "value": "Home Elevator"
        },
        {
          "label": "Drive Type",
          "value": "Hydraulic"
        },
        {
          "label": "Usage/Application",
          "value": "Residential"
        }
      ]
    },
    {
      "id": "automatic-commercial-passenger-elevator-bp6958c79770",
      "name": "Automatic Commercial Passenger Elevator",
      "categories": [
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/AE4p7jblMzEwWt1GDe9lw.webp",
          "alt": "Automatic Commercial Passenger Elevator",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Door Style",
          "value": "Automatic"
        },
        {
          "label": "Cabin Finish",
          "value": "SS"
        }
      ]
    },
    {
      "id": "old-lift-modification-services-bp10efa27797",
      "name": "Old Lift Modification Services",
      "categories": [
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/isj9KwgMH-8AXSx1nOnUt.webp",
          "alt": "Old Lift Modification Services",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/_sVEBx7CcOJ2q1pH6FGa0.webp",
          "alt": "Old Lift Modification Services, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/UnGsx4TuqLU8PnM9My5l4.webp",
          "alt": "Old Lift Modification Services, view 3",
          "width": 800,
          "height": 600
        }
      ],
      "specs": []
    },
    {
      "id": "stainless-elevator-doors-bpa9ffa15a8e",
      "name": "Stainless Steel Center opening Horizontal Elevator Doors",
      "categories": [
        "homes",
        "platforms",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/_XiuA4xxLVa0e2mgm223P.webp",
          "alt": "Stainless Steel Center opening Horizontal Elevator Doors",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/85A4bALGGT3dREMApTyy_.webp",
          "alt": "Stainless Steel Center opening Horizontal Elevator Doors, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/LhmEjUuZ0EeRB2J0bK_o2.webp",
          "alt": "Stainless Steel Center opening Horizontal Elevator Doors, view 3",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Door Operation",
          "value": "Automatic"
        },
        {
          "label": "Door Opening Type",
          "value": "Center Opening"
        },
        {
          "label": "Material",
          "value": "Stainless Steel"
        }
      ]
    },
    {
      "id": "stainless-steel-platform-lift-bp587712141a",
      "name": "Stainless Steel Platform Lift",
      "categories": [
        "homes",
        "platforms",
        "commercial"
      ],
      "photos": [
        {
          "src": "/images/products/x9mmTcxrcHH-bulXQ4QGV.webp",
          "alt": "Stainless Steel Platform Lift",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/gG2P4QSqT7ZI84A9PD-Oj.webp",
          "alt": "Stainless Steel Platform Lift, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/3bsKH3_ZouuCdqkfKRyX2.webp",
          "alt": "Stainless Steel Platform Lift, view 3",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Drive Type",
          "value": "Hydraulic"
        }
      ]
    },
    {
      "id": "stainless-steel-automatic-passenger-elevator-bp567a747ccc",
      "name": "Stainless Steel Automatic Passenger Elevator",
      "categories": [
        "homes",
        "hospitals",
        "industrial",
        "platforms",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/iaGVHypmV33ME3XrI1eBB.webp",
          "alt": "Stainless Steel Automatic Passenger Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/OzRTCWO54ukDT_mxPJDNd.webp",
          "alt": "Stainless Steel Automatic Passenger Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/ny9cx2-ALEPD9E4_3q_WX.webp",
          "alt": "Stainless Steel Automatic Passenger Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/cMS2RzciOm6IhVSMgijum.webp",
          "alt": "Stainless Steel Automatic Passenger Elevator, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/6twEuUeqDw_z8Bq-ZTnml.webp",
          "alt": "Stainless Steel Automatic Passenger Elevator, view 5",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/A7i8STEvCpCUjVXE0viuG.webp",
          "alt": "Stainless Steel Automatic Passenger Elevator, view 6",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Office"
        }
      ]
    },
    {
      "id": "villa-passenger-elevator-bp1588bb8834",
      "name": "Villa Passenger Elevator",
      "categories": [
        "homes",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/DJ1yOmwP1dRjgqlz8AfoF.webp",
          "alt": "Villa Passenger Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/HE88kot33CzhDDH4DZUGr.webp",
          "alt": "Villa Passenger Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/pFM45QczBFQOxWMDetuaA.webp",
          "alt": "Villa Passenger Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/Fa0p3EkCQZGFEQtGR_5ko.webp",
          "alt": "Villa Passenger Elevator, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/NAHr2oO7jQ9oT6rKjrplf.webp",
          "alt": "Villa Passenger Elevator, view 5",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Door Style",
          "value": "Automatic"
        },
        {
          "label": "Cabin Finish",
          "value": "Glass"
        },
        {
          "label": "Machine Type",
          "value": "Geared"
        }
      ]
    },
    {
      "id": "glass-home-lift-bp369796c07a",
      "name": "Glass Home Lift",
      "categories": [
        "homes"
      ],
      "photos": [
        {
          "src": "/images/products/0ZlEcAGmah5HA3xQDTm2f.webp",
          "alt": "Glass Home Lift",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/2v0K6p7meAakGGTQYnVcc.webp",
          "alt": "Glass Home Lift, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/Mwb2ykud-qVjCJ4hMAQAN.webp",
          "alt": "Glass Home Lift, view 3",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Brand",
          "value": "PDN ELEVATORS"
        },
        {
          "label": "Door Style",
          "value": "Manual"
        },
        {
          "label": "Usage/Application",
          "value": "Home"
        },
        {
          "label": "Cabin Finish",
          "value": "Glass"
        }
      ]
    },
    {
      "id": "outdoor-hydraulic-home-lift-bp8056869c40",
      "name": "Outdoor Hydraulic Home Lift",
      "categories": [
        "homes",
        "platforms"
      ],
      "photos": [
        {
          "src": "/images/products/y91LP1wDmdCdKsb5NzRiF.webp",
          "alt": "Outdoor Hydraulic Home Lift",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Door Style",
          "value": "Automatic"
        },
        {
          "label": "Machine room",
          "value": "Without Machine Room"
        }
      ]
    },
    {
      "id": "glass-passenger-elevator-bpa6cdaa8018",
      "name": "Glass Passenger Elevator",
      "categories": [
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/P_HtJiw2f9b1KX-xkJ5C5.webp",
          "alt": "Glass Passenger Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/O5LjcLczFgTvMBckPJ5PR.webp",
          "alt": "Glass Passenger Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/pOiWP4U1OFCskyzLVEn0J.webp",
          "alt": "Glass Passenger Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/9rImgsnzsrNIz6WBTMtkQ.webp",
          "alt": "Glass Passenger Elevator, view 4",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Drive Type",
          "value": "Hydraulic"
        },
        {
          "label": "Door Operation",
          "value": "Manual"
        }
      ]
    },
    {
      "id": "mall-passenger-elevator-bp084af63c84",
      "name": "Mall Passenger Elevator",
      "categories": [
        "commercial",
        "passenger"
      ],
      "photos": [],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Malls"
        },
        {
          "label": "Machine Room",
          "value": "With Machine Room"
        }
      ]
    },
    {
      "id": "4-passenger-lift-bpa9455d75c7",
      "name": "4 Passenger Lift",
      "categories": [
        "homes",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/0NoHXK43YIeo5-jxugpRy.webp",
          "alt": "4 Passenger Lift",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Residential"
        },
        {
          "label": "Machine Room",
          "value": "Without Machine Room"
        }
      ]
    },
    {
      "id": "hydraulic-passenger-elevator-bp7a1d8c115c",
      "name": "Hydraulic Passenger Elevator",
      "categories": [
        "homes",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/Uh3XYAaO4G3PVS4EXdwbu.webp",
          "alt": "Hydraulic Passenger Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/227VMB5ylj0FdhkgURa3Z.webp",
          "alt": "Hydraulic Passenger Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/aQoUM5vlkunvbg1idwKm-.webp",
          "alt": "Hydraulic Passenger Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/H-6OjMG04NktNr3Lep0pg.webp",
          "alt": "Hydraulic Passenger Elevator, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/VOvBhx55Yyyui3mat-5eM.webp",
          "alt": "Hydraulic Passenger Elevator, view 5",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Machine Room",
          "value": "Without Machine Room"
        }
      ]
    },
    {
      "id": "hydraulic-capsule-passenger-elevator-bp888ff7d6aa",
      "name": "Hydraulic Capsule Passenger Elevator",
      "categories": [
        "homes",
        "panoramic",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/sMzSDHL9_TFabqD6lz7p9.webp",
          "alt": "Hydraulic Capsule Passenger Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/EDgnwuh5rf8-2mKg79gl4.webp",
          "alt": "Hydraulic Capsule Passenger Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/Icg-KCVc7CdHOFMy3QoAQ.webp",
          "alt": "Hydraulic Capsule Passenger Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/kBJz9zc27op7VT0JR4D4q.webp",
          "alt": "Hydraulic Capsule Passenger Elevator, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/eAvsiEozdK9wZbbD5cbIt.webp",
          "alt": "Hydraulic Capsule Passenger Elevator, view 5",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/TyBSYgVSwqGjaIAZDj_9v.webp",
          "alt": "Hydraulic Capsule Passenger Elevator, view 6",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Door Style",
          "value": "Automatic"
        },
        {
          "label": "Type",
          "value": "Hydraulic Capsule Passenger Elevator"
        },
        {
          "label": "Material",
          "value": "SS"
        }
      ]
    },
    {
      "id": "passenger-lifts-maintenance-service-bp785a3f4f97",
      "name": "Passenger Lifts Maintenance Service",
      "categories": [
        "homes",
        "industrial",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/nEQnNK8IJoP2djs8xUl5I.webp",
          "alt": "Passenger Lifts Maintenance Service",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/qjzspSB2xCnY1vG8YwaxM.webp",
          "alt": "Passenger Lifts Maintenance Service, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/DIROGKr2VYruzSBN4L66t.webp",
          "alt": "Passenger Lifts Maintenance Service, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/6R2s2qK5ZyuXxJZdQBB4T.webp",
          "alt": "Passenger Lifts Maintenance Service, view 4",
          "width": 800,
          "height": 600
        }
      ],
      "specs": []
    },
    {
      "id": "15-hospital-passenger-lift-bp24772e1527",
      "name": "15 Hospital Passenger Lift",
      "categories": [
        "hospitals",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/2P_2p66JgvCA7lsWsFq07.webp",
          "alt": "15 Hospital Passenger Lift",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Hospital"
        }
      ]
    },
    {
      "id": "automatic-wooden-finish-door-elevator-bp7e7790a8f9",
      "name": "Automatic wooden finish door Elevator",
      "categories": [
        "homes",
        "platforms",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/hksJp_Q847FYD0qfIG4Sb.webp",
          "alt": "Automatic wooden finish door Elevator",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Residential"
        },
        {
          "label": "Color",
          "value": "MS Wood finish"
        },
        {
          "label": "Design Of Door",
          "value": "Center open"
        }
      ]
    },
    {
      "id": "automatic-passenger-elevator-bpf749c8f871",
      "name": "Automatic Passenger Elevator",
      "categories": [
        "homes",
        "platforms",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/cUlSHG0Q8sT8ZsKwnD1Hv.webp",
          "alt": "Automatic Passenger Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/76EqHGblOq7pWPw-UgZyj.webp",
          "alt": "Automatic Passenger Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/fL4-TohpYH_QanKR7Gcuw.webp",
          "alt": "Automatic Passenger Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/fLJD_0DaAIX5MqmtNfQ3b.webp",
          "alt": "Automatic Passenger Elevator, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/y-n2abm7Z6uK_FhsMrMPK.webp",
          "alt": "Automatic Passenger Elevator, view 5",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/P8wmx00c-zeTUnpIFpt0J.webp",
          "alt": "Automatic Passenger Elevator, view 6",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Lift Type",
          "value": "Passenger Lift"
        },
        {
          "label": "Material",
          "value": "Mild Steel"
        },
        {
          "label": "Drive Type",
          "value": "Traction - Gearless"
        }
      ]
    },
    {
      "id": "mrl-passenger-elevator-bp861599c881",
      "name": "MRL Passenger Elevator",
      "categories": [
        "homes",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/Mei_vgUtTGZnciwd3xKHN.webp",
          "alt": "MRL Passenger Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/tGVTpchBzvxxTNl5I3Ehx.webp",
          "alt": "MRL Passenger Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/u5C4lEKTRrpGpRLk0FPnZ.webp",
          "alt": "MRL Passenger Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/9jgANNZCi1GjosstsIxxi.webp",
          "alt": "MRL Passenger Elevator, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/qBs0fNLktfeiVkFvO9wQz.webp",
          "alt": "MRL Passenger Elevator, view 5",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/eMBH53O9OHQxJhWsr3QCw.webp",
          "alt": "MRL Passenger Elevator, view 6",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Machine Type",
          "value": "Gear less Machine"
        },
        {
          "label": "Machine Room",
          "value": "Without Machine Room"
        },
        {
          "label": "Cabin Finish",
          "value": "Stainless Steel, MS, Glass"
        }
      ]
    },
    {
      "id": "passenger-capsule-elevator-bp1f4487b849",
      "name": "Passenger Capsule Elevator",
      "categories": [
        "panoramic",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/O2aNV216ndukdcziPX8CD.webp",
          "alt": "Passenger Capsule Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/Vh6kx_fBsUiG_W8QEshnC.webp",
          "alt": "Passenger Capsule Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/qNN5_yiYQig_vz-PqP81o.webp",
          "alt": "Passenger Capsule Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/MUbev_5Vgm0NJ5wcoIIQH.webp",
          "alt": "Passenger Capsule Elevator, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/uLFvHey-YUfvkbCmAMIor.webp",
          "alt": "Passenger Capsule Elevator, view 5",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Material",
          "value": "Stainless Steel"
        },
        {
          "label": "Usage/Application",
          "value": "Malls"
        },
        {
          "label": "Cabin Finish",
          "value": "Glass"
        }
      ]
    },
    {
      "id": "automatic-passenger-lift-bp2166bf9516",
      "name": "Automatic Passenger Lift",
      "categories": [
        "homes",
        "platforms",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/4k3KDewuAoHOPiypGgWVa.webp",
          "alt": "Automatic Passenger Lift",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/rMNLHSy28-QtllchPebI4.webp",
          "alt": "Automatic Passenger Lift, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/dfzJdjS84yw9m6S3IPhGY.webp",
          "alt": "Automatic Passenger Lift, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/HjoNBw5n1zg4NJ_idb7cR.webp",
          "alt": "Automatic Passenger Lift, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/7NTT21ctXq4Z1yvUVqkwQ.webp",
          "alt": "Automatic Passenger Lift, view 5",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/vSs-BJLzF6HoAxHAFtStB.webp",
          "alt": "Automatic Passenger Lift, view 6",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Lift Type",
          "value": "Home Elevator"
        },
        {
          "label": "Drive Type",
          "value": "MRL Traction"
        },
        {
          "label": "Door Type",
          "value": "Auto Center Opening"
        }
      ]
    },
    {
      "id": "single-phase-residential-passenger-elevator-bp59c79af715",
      "name": "Single Phase Residential Passenger Elevator",
      "categories": [
        "homes",
        "passenger"
      ],
      "photos": [],
      "specs": [
        {
          "label": "Cabin Finish",
          "value": "Stainless Steel"
        },
        {
          "label": "Door Style",
          "value": "Automatic"
        }
      ]
    },
    {
      "id": "outdoor-residential-elevator-bpaece8a1100",
      "name": "Outdoor Residential Elevator",
      "categories": [
        "homes",
        "platforms",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/23L1Dk8OfokhjTnjiwUzI.webp",
          "alt": "Outdoor Residential Elevator",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Drive Type",
          "value": "Traction (MRL)"
        },
        {
          "label": "Door Operation",
          "value": "Automatic"
        }
      ]
    },
    {
      "id": "glass-residential-passenger-lift-bpfa1bff8a97",
      "name": "Glass Residential Passenger Lift",
      "categories": [
        "homes",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/dSc6Yap5C219xFoXPpFLr.webp",
          "alt": "Glass Residential Passenger Lift",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Drive Type",
          "value": "Traction (MRL)"
        },
        {
          "label": "Cabin Material",
          "value": "Glass & SS"
        }
      ]
    },
    {
      "id": "automatic-residential-lift-bp077c13ad31",
      "name": "Automatic Residential Lift",
      "categories": [
        "homes"
      ],
      "photos": [
        {
          "src": "/images/products/DG_3q4lpetAkKhJnPiK21.webp",
          "alt": "Automatic Residential Lift",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Cabin Finish",
          "value": "Stainless Steel"
        },
        {
          "label": "Door Style",
          "value": "Automatic"
        },
        {
          "label": "Drive Type",
          "value": "AC"
        }
      ]
    },
    {
      "id": "goods-cum-passenger-elevator-bp9c7f88ca1c",
      "name": "Goods Cum Passenger Elevator",
      "categories": [
        "combined",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/gWXqmnkA1iJQjwEpTW4Zy.webp",
          "alt": "Goods Cum Passenger Elevator",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Drive Type",
          "value": "Hydraulic"
        },
        {
          "label": "Cabin Finish",
          "value": "SS Hairline"
        },
        {
          "label": "Door Type",
          "value": "Auto Telescopic"
        }
      ]
    },
    {
      "id": "glass-auto-door-passenger-elevator-bp51a6fd59b7",
      "name": "Glass Auto Door Passenger Elevator",
      "categories": [
        "platforms",
        "passenger"
      ],
      "photos": [],
      "specs": [
        {
          "label": "Door Style",
          "value": "Automatic"
        },
        {
          "label": "Opening style",
          "value": "Center Opening"
        },
        {
          "label": "Machine Room",
          "value": "Without Machine Room"
        }
      ]
    },
    {
      "id": "designer-stainless-steel-elevators-bp519aa2621a",
      "name": "Designer Stainless Steel Elevators",
      "categories": [
        "homes",
        "commercial",
        "passenger"
      ],
      "photos": [],
      "specs": []
    },
    {
      "id": "residential-glass-lift-bp59a2617569",
      "name": "Residential Glass Lift",
      "categories": [
        "homes"
      ],
      "photos": [],
      "specs": [
        {
          "label": "Brand",
          "value": "PDN ELEVATORS"
        },
        {
          "label": "Machine Room",
          "value": "Without Machine Room"
        },
        {
          "label": "Usage/Application",
          "value": "Residential"
        }
      ]
    },
    {
      "id": "pdn-hydraulic-lift-for-home-bp5c1008a157",
      "name": "PDN Hydraulic Lift For Home",
      "categories": [
        "homes"
      ],
      "photos": [
        {
          "src": "/images/products/sbT82Mq6X9Nrh5vwRolqX.webp",
          "alt": "PDN Hydraulic Lift For Home",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Machine Room",
          "value": "Without Machine Room"
        }
      ]
    },
    {
      "id": "passenger-lift-maintenance-service-bp8faa575778",
      "name": "Passenger Lift Maintenance Service",
      "categories": [
        "homes",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/W1E_s1vJEplplfwIwOxUv.webp",
          "alt": "Passenger Lift Maintenance Service",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/r3A7fGEgb9V08w6sXoT-h.webp",
          "alt": "Passenger Lift Maintenance Service, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/xQw7di_UDMKbdesJ3T9IB.webp",
          "alt": "Passenger Lift Maintenance Service, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/41j-8orBwcpUy40O_sj2p.webp",
          "alt": "Passenger Lift Maintenance Service, view 4",
          "width": 800,
          "height": 600
        }
      ],
      "specs": []
    },
    {
      "id": "hospital-passenger-lift-bpc835a717cc",
      "name": "Hospital Passenger Lift",
      "categories": [
        "hospitals",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/ks3sgpknly59Z0nvjN-Ey.webp",
          "alt": "Hospital Passenger Lift",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Hospital"
        }
      ]
    },
    {
      "id": "elevator-maintenance-service-bp367858df9a",
      "name": "Elevator Maintenance service",
      "categories": [
        "homes",
        "industrial",
        "commercial"
      ],
      "photos": [
        {
          "src": "/images/products/nI4NfOlJSoBJpF-POpZuO.webp",
          "alt": "Elevator Maintenance service",
          "width": 800,
          "height": 600
        }
      ],
      "specs": []
    },
    {
      "id": "industrial-goods-elevator-bpdad50886a0",
      "name": "Industrial Goods Elevator",
      "categories": [
        "industrial"
      ],
      "photos": [
        {
          "src": "/images/products/kJ6jOsMCev1weEnbOcZbS.webp",
          "alt": "Industrial Goods Elevator",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Material",
          "value": "Stainless Steel"
        },
        {
          "label": "Usage/Application",
          "value": "Warehouses"
        },
        {
          "label": "Automation Grade",
          "value": "Automatic"
        }
      ]
    },
    {
      "id": "mild-steel-industrial-elevator-bp98916eaf77",
      "name": "Mild Steel Industrial Elevator",
      "categories": [
        "industrial"
      ],
      "photos": [
        {
          "src": "/images/products/eX_p--AneQvOSgF_O2pJx.webp",
          "alt": "Mild Steel Industrial Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/gFWfjSbsefmSNjr7p6RFB.webp",
          "alt": "Mild Steel Industrial Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/IA9_wQfp1V3prg4hVAX-D.webp",
          "alt": "Mild Steel Industrial Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/iVHoKlBSkCjySRHvxdDbe.webp",
          "alt": "Mild Steel Industrial Elevator, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/OqqmXYk7xDA2vW_OVR_0J.webp",
          "alt": "Mild Steel Industrial Elevator, view 5",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Material",
          "value": "Mild Steel"
        },
        {
          "label": "Door Style",
          "value": "Manual"
        },
        {
          "label": "Drive Type",
          "value": "AC"
        }
      ]
    },
    {
      "id": "elevator-installation-services-bp7976535178",
      "name": "Elevator Installation Services",
      "categories": [
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/s0q7nqo4j8r3FBfqMhtL_.webp",
          "alt": "Elevator Installation Services",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/1x_uNgdHSqp-1PGalzf76.webp",
          "alt": "Elevator Installation Services, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/-xifqb2kLqgsf_F9Df9_U.webp",
          "alt": "Elevator Installation Services, view 3",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Elevator Type",
          "value": "Passenger Lift"
        },
        {
          "label": "Lift Type",
          "value": "Home Elevator"
        },
        {
          "label": "Drive Type",
          "value": "MR Traction"
        }
      ]
    },
    {
      "id": "pdn-hotel-passenger-elevator-bpa069da90d0",
      "name": "PDN Hotel Passenger Elevator",
      "categories": [
        "hospitals",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/cyi_SV5xSODMEN4Qj8Scr.webp",
          "alt": "PDN Hotel Passenger Elevator",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/ZW1Uk86B12cDhiGg4SeT7.webp",
          "alt": "PDN Hotel Passenger Elevator, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/7JXK7fAvb_SeSXfjLKuGN.webp",
          "alt": "PDN Hotel Passenger Elevator, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/McsZPuJ-oa50WhCiyPjvr.webp",
          "alt": "PDN Hotel Passenger Elevator, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/OtVNW0MxePdHe12Xn2rJH.webp",
          "alt": "PDN Hotel Passenger Elevator, view 5",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/WXMcAbNeGmsBsVGhpjcdH.webp",
          "alt": "PDN Hotel Passenger Elevator, view 6",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Hotel"
        },
        {
          "label": "Machine Room",
          "value": "Without Machine Room"
        }
      ]
    },
    {
      "id": "hydraulic-passenger-lift-bpa38627a073",
      "name": "Hydraulic Passenger Lift",
      "categories": [
        "homes",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/El1yTAJUpVaaMQbmSftjH.webp",
          "alt": "Hydraulic Passenger Lift",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/39Npva_2L_rHyq3cKEA7E.webp",
          "alt": "Hydraulic Passenger Lift, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/oi-Q2NuMP04GVPwueLukT.webp",
          "alt": "Hydraulic Passenger Lift, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/w3ZBh_cQpxXbsCKyPdpY0.webp",
          "alt": "Hydraulic Passenger Lift, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/pxaBQzxEg7-Te44LpygS4.webp",
          "alt": "Hydraulic Passenger Lift, view 5",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Residential"
        },
        {
          "label": "Door Style",
          "value": "Automatic"
        }
      ]
    },
    {
      "id": "hydraulic-home-elevators-bp595c1276b9",
      "name": "Hydraulic Home Elevators",
      "categories": [
        "homes"
      ],
      "photos": [
        {
          "src": "/images/products/kgC6vG-VYAnaUqewB30D3.webp",
          "alt": "Hydraulic Home Elevators",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Machine Room",
          "value": "Without Machine Room"
        }
      ]
    },
    {
      "id": "hydraulic-goods-lift-bp409b10b98a",
      "name": "Hydraulic Goods Lift",
      "categories": [
        "industrial",
        "commercial"
      ],
      "photos": [
        {
          "src": "/images/products/WYtcqw5ze3taYZCP3smiW.webp",
          "alt": "Hydraulic Goods Lift",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/sz8kvWsWmkLc8T2-kn8Gs.webp",
          "alt": "Hydraulic Goods Lift, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/7gIa7dMR-JXypV28GtugF.webp",
          "alt": "Hydraulic Goods Lift, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/9svOHuZfYTdpgO7BEBKSp.webp",
          "alt": "Hydraulic Goods Lift, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/PmQZulIk1kan6NI6C3IyD.webp",
          "alt": "Hydraulic Goods Lift, view 5",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Lift Type",
          "value": "Goods Lift"
        },
        {
          "label": "Power Source",
          "value": "Hand Operated"
        }
      ]
    },
    {
      "id": "glass-capsule-elevator-bpc0e198a161",
      "name": "Glass Capsule Elevator",
      "categories": [
        "panoramic",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/wyumKE2eQdIniLolL_mQ8.webp",
          "alt": "Glass Capsule Elevator",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Malls"
        },
        {
          "label": "Cabin Finish",
          "value": "Glass"
        }
      ]
    },
    {
      "id": "ss-automatic-passenger-elevator-bp18fcbbb1e7",
      "name": "Ss Automatic Passenger Elevator",
      "categories": [
        "homes",
        "platforms",
        "commercial",
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/LiIDXQe7hqQM36RMPULpS.webp",
          "alt": "Ss Automatic Passenger Elevator",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage/Application",
          "value": "Malls"
        },
        {
          "label": "Cabin Finish",
          "value": "SS"
        }
      ]
    },
    {
      "id": "hydraulic-goods-lift-bp85908799c9",
      "name": "Hydraulic Goods Lift",
      "categories": [
        "industrial",
        "commercial"
      ],
      "photos": [
        {
          "src": "/images/products/C0en9fXdwRJ1rrYx7MVD9.webp",
          "alt": "Hydraulic Goods Lift",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/JOxNMDarOKWSyTotBR83L.webp",
          "alt": "Hydraulic Goods Lift, view 2",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/yaFpRfkCSsUnwWjwUp24n.webp",
          "alt": "Hydraulic Goods Lift, view 3",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/mmgggBdx3atzRVjUD7RuI.webp",
          "alt": "Hydraulic Goods Lift, view 4",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/qPkZ5DxLVN9LPw7qNh26F.webp",
          "alt": "Hydraulic Goods Lift, view 5",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Usage",
          "value": "Factory, Warehouse"
        },
        {
          "label": "Control Mechanism",
          "value": "Push Button"
        }
      ]
    },
    {
      "id": "stainless-steel-traction-elevator-bp3b8515f589",
      "name": "Stainless Steel Traction Elevator",
      "categories": [
        "passenger"
      ],
      "photos": [
        {
          "src": "/images/products/DmBcU96M9TVa3WWiF5qAl.webp",
          "alt": "Stainless Steel Traction Elevator",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Cabin Finish",
          "value": "Stainless Steel"
        }
      ]
    },
    {
      "id": "dumpwaiter-elevators-type-bp97fa878aa8",
      "name": "Dumpwaiter Elevators Type",
      "categories": [
        "dumbwaiters",
        "commercial"
      ],
      "photos": [
        {
          "src": "/images/products/mCAMuzexSHBCL8bFwBWlY.webp",
          "alt": "Dumpwaiter Elevators Type",
          "width": 800,
          "height": 600
        },
        {
          "src": "/images/products/Z0NrSyJPzUZ1HLPu97Per.webp",
          "alt": "Dumpwaiter Elevators Type, view 2",
          "width": 800,
          "height": 600
        }
      ],
      "specs": [
        {
          "label": "Material",
          "value": "Stainless Steel"
        }
      ]
    }
];

/** Labels that must never appear in a specification table. */
const FORBIDDEN_SPEC_LABELS = [
  /price|cost/i,
  /warranty/i,
  /delivery|lead time/i,
  /production capacity/i,
  /item code|model (code|number|no)/i,
  /packaging/i,
  /volt|frequency|power supply/i,
  /safety/i,
  /capacity|load|person|speed|height|width|size|floor|stop|rise/i,
  /johnson|kone/i,
];

/**
 * Fields with conflicting values across PDN's records. Hidden until PDN confirms
 * the correct values for these nine products:
 * Stainless Steel Automatic Passenger Elevator, Glass Home Lift,
 * Villa Passenger Elevator, Hydraulic Passenger Elevator, 4 Passenger Lift,
 * Mall Passenger Elevator, MRL Passenger Elevator,
 * Automatic Wooden Finish Door Elevator, Hospital Passenger Elevator.
 */
export const CONFLICTING_FIELDS: Record<string, readonly RegExp[]> = {
  "Stainless Steel Automatic Passenger Elevator": [
    /load capacity/i,
    /persons?/i,
    /door type/i,
    /door style/i,
  ],
  "Glass Home Lift": [/capacity|persons?/i, /application/i, /door operation/i, /door style/i],
  "Villa Passenger Elevator": [/capacity|persons?/i, /drive type/i, /machine type/i, /maximum rise/i],
  "Hydraulic Passenger Elevator": [/capacity/i],
  "4 Passenger Lift": [/door type/i, /door style/i],
  "Mall Passenger Elevator": [/maximum height/i],
  "MRL Passenger Elevator": [/capacity|load|persons?|speed|floor/i],
  "Automatic Wooden Finish Door Elevator": [/material/i],
  "Hospital Passenger Elevator": [/load|persons?|speed/i],
};

/** Returns only non-blank, publishable fields for the named product. */
export function visibleSpecs(product: Product): ProductSpec[] {
  const hidden = CONFLICTING_FIELDS[product.name] ?? [];
  return product.specs.filter(({ label, value }) => {
    if (!value.trim() || !label.trim()) return false;
    if (FORBIDDEN_SPEC_LABELS.some((pattern) => pattern.test(label))) return false;
    return !hidden.some((pattern) => pattern.test(label));
  });
}
