/* Generated from data/vehicles.js for the boat application. */
window.WA_DATA = {
  "modes": [
    {
      "id": "boat",
      "label": "Boat Maintainer"
    }
  ],
  "vehicles": [
    {
      "id": "boat-yamaha-f150-2019",
      "mode": "boat",
      "type": "Boat Maintainer",
      "make": "Yamaha",
      "model": "F150 Outboard",
      "year": 2019,
      "trim": "Four-stroke outboard",
      "vinExample": "YAM12345A919",
      "systems": [
        {
          "id": "outboard",
          "name": "Outboard lower unit",
          "subsystems": [
            {
              "id": "water-pump",
              "name": "Water pump impeller",
              "subtitle": "Lower unit, pump cover, impeller",
              "diagramKind": "outboard",
              "parts": [
                {
                  "id": 1,
                  "name": "Lower unit housing",
                  "x": 170,
                  "y": 255,
                  "shape": "housing",
                  "note": "Support unit before final bolt"
                },
                {
                  "id": 2,
                  "name": "Water pump cover",
                  "x": 335,
                  "y": 215,
                  "shape": "cover",
                  "note": "Mark orientation before removal"
                },
                {
                  "id": 3,
                  "name": "Impeller",
                  "x": 465,
                  "y": 245,
                  "shape": "impeller",
                  "note": "Install vanes in rotation direction"
                },
                {
                  "id": 4,
                  "name": "Drive shaft",
                  "x": 595,
                  "y": 240,
                  "shape": "shaft",
                  "note": "Grease splines lightly"
                },
                {
                  "id": 5,
                  "name": "Propeller nut",
                  "x": 745,
                  "y": 285,
                  "shape": "prop",
                  "note": "Use cotter pin where fitted"
                }
              ],
              "tools": {
                "sockets": [
                  "10mm socket",
                  "12mm socket",
                  "14mm socket",
                  "5/8 in spark plug socket"
                ],
                "wrenches": [
                  "10mm wrench",
                  "12mm wrench",
                  "Prop wrench"
                ],
                "specialty": [
                  "Marine grease",
                  "Impeller puller optional",
                  "Gear lube pump",
                  "Torque wrench"
                ]
              },
              "fasteners": [
                "Lower unit bolts: common 10-14mm",
                "Water pump cover screws: light torque",
                "Prop nut: verify engine-specific size"
              ],
              "caution": "Use exact engine service data for shift linkage, water-tube alignment, impeller orientation, seal order, and torque.",
              "evidence": [
                {
                  "title": "Original WrenchAtlas diagram",
                  "scope": "Visual orientation only",
                  "confidence": "High for part-location teaching aid; not an OEM schematic",
                  "url": ""
                },
                {
                  "title": "NHTSA vPIC API",
                  "scope": "VIN identity data only",
                  "confidence": "Official public vehicle identity source when a VIN is decoded",
                  "url": "https://vpic.nhtsa.dot.gov/api/"
                },
                {
                  "title": "Community source requirement",
                  "scope": "Imported data packs",
                  "confidence": "Not accepted as verified unless source notes are present",
                  "url": ""
                }
              ],
              "sources": [
                {
                  "title": "Yamaha Outboards owner resources",
                  "scope": "Official model-specific owner and service resource entry point",
                  "confidence": "Manufacturer source; exact service-manual access and serial match are required",
                  "url": "https://yamahaoutboards.com/owner-resources"
                },
                {
                  "title": "U.S. Coast Guard HIN requirements - 33 CFR Part 181 Subpart C",
                  "scope": "Vessel identity format only",
                  "confidence": "Current federal regulatory source",
                  "url": "https://www.ecfr.gov/current/title-33/part-181/subpart-C"
                }
              ],
              "quality": {
                "verificationLevel": "Marine outboard planning reference",
                "confidence": "Useful for staging common tools and sequence gates; engine serial and official service data control.",
                "lastReviewed": "2026-07-09",
                "measurementNotes": [
                  "Torque conversions use 1 ft-lb = 1.355817948 N-m and are rounded to the nearest whole N-m.",
                  "Socket and wrench sizes describe common fastener heads for the selected reference, not a guarantee for every trim or prior repair.",
                  "VIN decoding identifies vehicle metadata; it does not prove installed component, trim, or fastener variations.",
                  "Outboard fastener size, shaft length, gearcase, shift linkage, water-pump kit, and torque vary by model code and serial range."
                ],
                "limitations": [
                  "No copied OEM/manufacturer schematics are included.",
                  "Wear limits, fluids, bleed order, torque sequence, and regulated procedures must come from official service information.",
                  "Previously repaired vehicles may have non-original fasteners.",
                  "This diagram does not identify every washer, key, seal, spacer, or shift-linkage variation.",
                  "A cooling telltale is not by itself proof of correct cooling-system pressure or thermostat operation."
                ]
              },
              "safety": [
                "Remove the ignition key, disconnect battery power as appropriate, prevent accidental starting, and keep the propeller area clear.",
                "Support the gearcase before the final fastener is removed; lower units are heavy and can fall without warning.",
                "Record shift position and linkage arrangement before disconnection, and use marine-rated lubricants, seals, and corrosion protection.",
                "Do not return the boat to service until shifting, gear-lube sealing, cooling-water flow, fasteners, and propeller safety hardware pass the official checks."
              ],
              "workflow": [
                {
                  "id": "identify",
                  "title": "1. Identify the outboard",
                  "items": [
                    "Record HIN separately from engine model, product code, shaft length, and engine serial number.",
                    "Match the water-pump kit and service procedure to the exact engine identification."
                  ]
                },
                {
                  "id": "remove",
                  "title": "2. Remove gearcase",
                  "items": [
                    "Secure ignition and battery state, remove the propeller if the official procedure calls for it, and support the lower unit.",
                    "Record shift position, disconnect the exact shift linkage, remove hidden fasteners, and lower the gearcase without bending the drive shaft or water tube."
                  ]
                },
                {
                  "id": "pump",
                  "title": "3. Service pump",
                  "items": [
                    "Inspect housing, plate, key, seals, impeller, and mating surfaces; replace the complete specified set where required.",
                    "Lubricate and orient components exactly as directed, rotate the shaft in the specified direction, and keep sealants out of water passages."
                  ]
                },
                {
                  "id": "verify",
                  "title": "4. Reinstall and test",
                  "items": [
                    "Align the drive shaft, shift shaft, and water tube without force; torque fasteners in the official sequence and restore safety hardware.",
                    "Verify gear selection, gear-lube level and sealing, cooling flow, leaks, and operating temperature under the manufacturer's test procedure."
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "bilge",
          "name": "Bilge / electrical",
          "subsystems": [
            {
              "id": "bilge-pump",
              "name": "Bilge pump service",
              "subtitle": "Pump, float switch, wiring",
              "diagramKind": "electric",
              "parts": [
                {
                  "id": 1,
                  "name": "Battery positive terminal",
                  "x": 205,
                  "y": 170,
                  "shape": "terminal",
                  "note": "Disconnect negative first when servicing"
                },
                {
                  "id": 2,
                  "name": "Battery hold-down",
                  "x": 260,
                  "y": 265,
                  "shape": "strap",
                  "note": "Usually 10mm or 12mm"
                },
                {
                  "id": 3,
                  "name": "Starter motor",
                  "x": 545,
                  "y": 270,
                  "shape": "starter",
                  "note": "Support before removing final bolt"
                },
                {
                  "id": 4,
                  "name": "Main ground strap",
                  "x": 690,
                  "y": 175,
                  "shape": "cable",
                  "note": "Clean corrosion at contact faces"
                },
                {
                  "id": 5,
                  "name": "Fusible link block",
                  "x": 400,
                  "y": 145,
                  "shape": "fuse",
                  "note": "Verify circuit before replacing parts"
                }
              ],
              "tools": {
                "sockets": [
                  "7mm socket",
                  "8mm socket",
                  "10mm socket"
                ],
                "wrenches": [
                  "8mm wrench",
                  "10mm wrench"
                ],
                "specialty": [
                  "Marine heat-shrink terminals",
                  "Multimeter",
                  "Crimper",
                  "Dielectric grease"
                ]
              },
              "fasteners": [
                "Pump base screws vary by hull",
                "Battery terminal hardware commonly 10mm",
                "Use tinned marine wire in wet areas"
              ],
              "caution": "Disconnect battery and follow marine electrical standards.",
              "evidence": [
                {
                  "title": "Original WrenchAtlas diagram",
                  "scope": "Visual orientation only",
                  "confidence": "High for part-location teaching aid; not an OEM schematic",
                  "url": ""
                },
                {
                  "title": "NHTSA vPIC API",
                  "scope": "VIN identity data only",
                  "confidence": "Official public vehicle identity source when a VIN is decoded",
                  "url": "https://vpic.nhtsa.dot.gov/api/"
                },
                {
                  "title": "Community source requirement",
                  "scope": "Imported data packs",
                  "confidence": "Not accepted as verified unless source notes are present",
                  "url": ""
                }
              ],
              "sources": [],
              "quality": {
                "verificationLevel": "Open reference seed pack",
                "confidence": "Planning reference. Verify safety-critical values with official service data before final assembly.",
                "lastReviewed": "2026-07-09",
                "measurementNotes": [
                  "Torque conversions use 1 ft-lb = 1.355817948 N-m and are rounded to the nearest whole N-m.",
                  "Socket and wrench sizes describe common fastener heads for the selected reference, not a guarantee for every trim or prior repair.",
                  "VIN decoding identifies vehicle metadata; it does not prove installed component, trim, or fastener variations."
                ],
                "limitations": [
                  "No copied OEM/manufacturer schematics are included.",
                  "Wear limits, fluids, bleed order, torque sequence, and regulated procedures must come from official service information.",
                  "Previously repaired vehicles may have non-original fasteners."
                ]
              },
              "safety": [
                "Confirm the exact vehicle, installed component, and official procedure before safety-critical work.",
                "Work on a stable surface with rated supports, wheel chocks, eye protection, and appropriate gloves.",
                "Stop if the vehicle configuration, fastener, measurement, or service value does not match the reference pack."
              ],
              "workflow": [
                {
                  "id": "identify",
                  "title": "1. Identify",
                  "items": [
                    "Confirm VIN, year, make, model, engine, drivetrain, and installed component.",
                    "Review the evidence level, limitations, and official service source before disassembly."
                  ]
                },
                {
                  "id": "prepare",
                  "title": "2. Tool up",
                  "items": [
                    "Stage the listed sockets, wrenches, specialty tools, replacement parts, and protective equipment.",
                    "Inspect tools and verify that the torque wrench range covers every required value."
                  ]
                },
                {
                  "id": "repair",
                  "title": "3. Repair",
                  "items": [
                    "Follow official disassembly and installation order; record unexpected parts or prior modifications.",
                    "Keep removed hardware organized and protect hoses, wiring, seals, and machined surfaces."
                  ]
                },
                {
                  "id": "verify",
                  "title": "4. Torque and test",
                  "items": [
                    "Apply only verified service values with clean, serviceable hardware and a calibrated tool.",
                    "Complete the official post-repair inspection and functional test before return to service."
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "boat-searay-240-2007",
      "mode": "boat",
      "type": "Boat Maintainer",
      "make": "Sea Ray",
      "model": "240 Sundancer",
      "year": 2007,
      "trim": "Sterndrive reference",
      "vinExample": "SER12345A707",
      "systems": [
        {
          "id": "outboard",
          "name": "Outboard lower unit",
          "subsystems": [
            {
              "id": "water-pump",
              "name": "Water pump impeller",
              "subtitle": "Lower unit, pump cover, impeller",
              "diagramKind": "outboard",
              "parts": [
                {
                  "id": 1,
                  "name": "Lower unit housing",
                  "x": 170,
                  "y": 255,
                  "shape": "housing",
                  "note": "Support unit before final bolt"
                },
                {
                  "id": 2,
                  "name": "Water pump cover",
                  "x": 335,
                  "y": 215,
                  "shape": "cover",
                  "note": "Mark orientation before removal"
                },
                {
                  "id": 3,
                  "name": "Impeller",
                  "x": 465,
                  "y": 245,
                  "shape": "impeller",
                  "note": "Install vanes in rotation direction"
                },
                {
                  "id": 4,
                  "name": "Drive shaft",
                  "x": 595,
                  "y": 240,
                  "shape": "shaft",
                  "note": "Grease splines lightly"
                },
                {
                  "id": 5,
                  "name": "Propeller nut",
                  "x": 745,
                  "y": 285,
                  "shape": "prop",
                  "note": "Use cotter pin where fitted"
                }
              ],
              "tools": {
                "sockets": [
                  "10mm socket",
                  "12mm socket",
                  "14mm socket",
                  "5/8 in spark plug socket"
                ],
                "wrenches": [
                  "10mm wrench",
                  "12mm wrench",
                  "Prop wrench"
                ],
                "specialty": [
                  "Marine grease",
                  "Impeller puller optional",
                  "Gear lube pump",
                  "Torque wrench"
                ]
              },
              "fasteners": [
                "Lower unit bolts: common 10-14mm",
                "Water pump cover screws: light torque",
                "Prop nut: verify engine-specific size"
              ],
              "caution": "Use exact engine service data for shift linkage, water-tube alignment, impeller orientation, seal order, and torque.",
              "evidence": [
                {
                  "title": "Original WrenchAtlas diagram",
                  "scope": "Visual orientation only",
                  "confidence": "High for part-location teaching aid; not an OEM schematic",
                  "url": ""
                },
                {
                  "title": "NHTSA vPIC API",
                  "scope": "VIN identity data only",
                  "confidence": "Official public vehicle identity source when a VIN is decoded",
                  "url": "https://vpic.nhtsa.dot.gov/api/"
                },
                {
                  "title": "Community source requirement",
                  "scope": "Imported data packs",
                  "confidence": "Not accepted as verified unless source notes are present",
                  "url": ""
                }
              ],
              "sources": [
                {
                  "title": "Yamaha Outboards owner resources",
                  "scope": "Official model-specific owner and service resource entry point",
                  "confidence": "Manufacturer source; exact service-manual access and serial match are required",
                  "url": "https://yamahaoutboards.com/owner-resources"
                },
                {
                  "title": "U.S. Coast Guard HIN requirements - 33 CFR Part 181 Subpart C",
                  "scope": "Vessel identity format only",
                  "confidence": "Current federal regulatory source",
                  "url": "https://www.ecfr.gov/current/title-33/part-181/subpart-C"
                }
              ],
              "quality": {
                "verificationLevel": "Marine outboard planning reference",
                "confidence": "Useful for staging common tools and sequence gates; engine serial and official service data control.",
                "lastReviewed": "2026-07-09",
                "measurementNotes": [
                  "Torque conversions use 1 ft-lb = 1.355817948 N-m and are rounded to the nearest whole N-m.",
                  "Socket and wrench sizes describe common fastener heads for the selected reference, not a guarantee for every trim or prior repair.",
                  "VIN decoding identifies vehicle metadata; it does not prove installed component, trim, or fastener variations.",
                  "Outboard fastener size, shaft length, gearcase, shift linkage, water-pump kit, and torque vary by model code and serial range."
                ],
                "limitations": [
                  "No copied OEM/manufacturer schematics are included.",
                  "Wear limits, fluids, bleed order, torque sequence, and regulated procedures must come from official service information.",
                  "Previously repaired vehicles may have non-original fasteners.",
                  "This diagram does not identify every washer, key, seal, spacer, or shift-linkage variation.",
                  "A cooling telltale is not by itself proof of correct cooling-system pressure or thermostat operation."
                ]
              },
              "safety": [
                "Remove the ignition key, disconnect battery power as appropriate, prevent accidental starting, and keep the propeller area clear.",
                "Support the gearcase before the final fastener is removed; lower units are heavy and can fall without warning.",
                "Record shift position and linkage arrangement before disconnection, and use marine-rated lubricants, seals, and corrosion protection.",
                "Do not return the boat to service until shifting, gear-lube sealing, cooling-water flow, fasteners, and propeller safety hardware pass the official checks."
              ],
              "workflow": [
                {
                  "id": "identify",
                  "title": "1. Identify the outboard",
                  "items": [
                    "Record HIN separately from engine model, product code, shaft length, and engine serial number.",
                    "Match the water-pump kit and service procedure to the exact engine identification."
                  ]
                },
                {
                  "id": "remove",
                  "title": "2. Remove gearcase",
                  "items": [
                    "Secure ignition and battery state, remove the propeller if the official procedure calls for it, and support the lower unit.",
                    "Record shift position, disconnect the exact shift linkage, remove hidden fasteners, and lower the gearcase without bending the drive shaft or water tube."
                  ]
                },
                {
                  "id": "pump",
                  "title": "3. Service pump",
                  "items": [
                    "Inspect housing, plate, key, seals, impeller, and mating surfaces; replace the complete specified set where required.",
                    "Lubricate and orient components exactly as directed, rotate the shaft in the specified direction, and keep sealants out of water passages."
                  ]
                },
                {
                  "id": "verify",
                  "title": "4. Reinstall and test",
                  "items": [
                    "Align the drive shaft, shift shaft, and water tube without force; torque fasteners in the official sequence and restore safety hardware.",
                    "Verify gear selection, gear-lube level and sealing, cooling flow, leaks, and operating temperature under the manufacturer's test procedure."
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "bilge",
          "name": "Bilge / electrical",
          "subsystems": [
            {
              "id": "bilge-pump",
              "name": "Bilge pump service",
              "subtitle": "Pump, float switch, wiring",
              "diagramKind": "electric",
              "parts": [
                {
                  "id": 1,
                  "name": "Battery positive terminal",
                  "x": 205,
                  "y": 170,
                  "shape": "terminal",
                  "note": "Disconnect negative first when servicing"
                },
                {
                  "id": 2,
                  "name": "Battery hold-down",
                  "x": 260,
                  "y": 265,
                  "shape": "strap",
                  "note": "Usually 10mm or 12mm"
                },
                {
                  "id": 3,
                  "name": "Starter motor",
                  "x": 545,
                  "y": 270,
                  "shape": "starter",
                  "note": "Support before removing final bolt"
                },
                {
                  "id": 4,
                  "name": "Main ground strap",
                  "x": 690,
                  "y": 175,
                  "shape": "cable",
                  "note": "Clean corrosion at contact faces"
                },
                {
                  "id": 5,
                  "name": "Fusible link block",
                  "x": 400,
                  "y": 145,
                  "shape": "fuse",
                  "note": "Verify circuit before replacing parts"
                }
              ],
              "tools": {
                "sockets": [
                  "7mm socket",
                  "8mm socket",
                  "10mm socket"
                ],
                "wrenches": [
                  "8mm wrench",
                  "10mm wrench"
                ],
                "specialty": [
                  "Marine heat-shrink terminals",
                  "Multimeter",
                  "Crimper",
                  "Dielectric grease"
                ]
              },
              "fasteners": [
                "Pump base screws vary by hull",
                "Battery terminal hardware commonly 10mm",
                "Use tinned marine wire in wet areas"
              ],
              "caution": "Disconnect battery and follow marine electrical standards.",
              "evidence": [
                {
                  "title": "Original WrenchAtlas diagram",
                  "scope": "Visual orientation only",
                  "confidence": "High for part-location teaching aid; not an OEM schematic",
                  "url": ""
                },
                {
                  "title": "NHTSA vPIC API",
                  "scope": "VIN identity data only",
                  "confidence": "Official public vehicle identity source when a VIN is decoded",
                  "url": "https://vpic.nhtsa.dot.gov/api/"
                },
                {
                  "title": "Community source requirement",
                  "scope": "Imported data packs",
                  "confidence": "Not accepted as verified unless source notes are present",
                  "url": ""
                }
              ],
              "sources": [],
              "quality": {
                "verificationLevel": "Open reference seed pack",
                "confidence": "Planning reference. Verify safety-critical values with official service data before final assembly.",
                "lastReviewed": "2026-07-09",
                "measurementNotes": [
                  "Torque conversions use 1 ft-lb = 1.355817948 N-m and are rounded to the nearest whole N-m.",
                  "Socket and wrench sizes describe common fastener heads for the selected reference, not a guarantee for every trim or prior repair.",
                  "VIN decoding identifies vehicle metadata; it does not prove installed component, trim, or fastener variations."
                ],
                "limitations": [
                  "No copied OEM/manufacturer schematics are included.",
                  "Wear limits, fluids, bleed order, torque sequence, and regulated procedures must come from official service information.",
                  "Previously repaired vehicles may have non-original fasteners."
                ]
              },
              "safety": [
                "Confirm the exact vehicle, installed component, and official procedure before safety-critical work.",
                "Work on a stable surface with rated supports, wheel chocks, eye protection, and appropriate gloves.",
                "Stop if the vehicle configuration, fastener, measurement, or service value does not match the reference pack."
              ],
              "workflow": [
                {
                  "id": "identify",
                  "title": "1. Identify",
                  "items": [
                    "Confirm VIN, year, make, model, engine, drivetrain, and installed component.",
                    "Review the evidence level, limitations, and official service source before disassembly."
                  ]
                },
                {
                  "id": "prepare",
                  "title": "2. Tool up",
                  "items": [
                    "Stage the listed sockets, wrenches, specialty tools, replacement parts, and protective equipment.",
                    "Inspect tools and verify that the torque wrench range covers every required value."
                  ]
                },
                {
                  "id": "repair",
                  "title": "3. Repair",
                  "items": [
                    "Follow official disassembly and installation order; record unexpected parts or prior modifications.",
                    "Keep removed hardware organized and protect hoses, wiring, seals, and machined surfaces."
                  ]
                },
                {
                  "id": "verify",
                  "title": "4. Torque and test",
                  "items": [
                    "Apply only verified service values with clean, serviceable hardware and a calibrated tool.",
                    "Complete the official post-repair inspection and functional test before return to service."
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "schemaVersion": "wrenchatlas.open-reference.v1.5",
  "sources": {
    "nhtsa": "https://vpic.nhtsa.dot.gov/api/",
    "policy": "https://developer.chrome.com/docs/webstore/program-policies/policies",
    "freedomToFix": "https://www.whitehouse.gov/presidential-actions/2026/06/lowering-the-cost-of-living-by-promoting-the-freedom-to-fix/",
    "warranty": "https://consumer.ftc.gov/articles/auto-warranties-and-auto-service-contracts",
    "vehicleSoftwareRepair": "https://www.copyright.gov/title37/201/37cfr201-40.html",
    "commercialBrakes": "https://www.ecfr.gov/current/title-49/part-393/subpart-C",
    "hullIdentification": "https://www.ecfr.gov/current/title-33/part-181/subpart-C",
    "aircraftMaintenanceAuthority": "https://www.ecfr.gov/current/title-14/part-43/section-43.3",
    "aircraftPreventiveMaintenance": "https://www.ecfr.gov/current/title-14/part-43/appendix-Appendix%20A%20to%20Part%2043",
    "locomotiveSafety": "https://www.ecfr.gov/current/title-49/part-229",
    "freightBrakes": "https://www.ecfr.gov/current/title-49/part-232",
    "blueSignalProtection": "https://www.ecfr.gov/current/title-49/part-218/subpart-B"
  }
};
