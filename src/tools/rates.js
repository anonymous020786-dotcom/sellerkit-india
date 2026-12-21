import { money, pct, kg } from "./common.js";
const cost = ["Product cost", 420],
  gst = ["GST rate", 18, "%"],
  fees = [
    "Marketplace fees",
    "tax",
    ["Commission", 12, "%"],
    ["Fixed fee", 25],
    ["Shipping cost", 65],
    ["Other costs", 15],
  ];
const tools = [
  [
    "Profit",
    "Estimate your profit after marketplace fees, shipping and GST.",
    "We remove GST from the selling price, then subtract product cost, commission on the GST-inclusive price and all other costs. Margin uses the full selling price. ROI uses product cost plus fees and expenses. Include any unrecovered fee taxes in other costs.",
    [
      [
        "Product details",
        "box",
        ["Selling price (incl. GST)", 1299],
        cost,
        gst,
        ["Packaging cost", 20],
      ],
      fees,
    ],
    ([s, c, g, p, r, f, h, o]) => {
      let t = (s * g) / (100 + g),
        a = (s * r) / 100 + f,
        b = c + p + a + h + o,
        n = s - b - t;
      return [
        "Net profit per unit",
        money(n),
        "Profit margin",
        s ? pct((n / s) * 100) : "—",
        "Return on investment",
        b ? pct((n / b) * 100) : "—",
        "Price breakdown",
        [
          ["Product cost", c],
          ["Marketplace fees", a],
          ["Shipping & packaging", h + p],
          ["GST on sale", t],
          ["Other costs", o],
          ["Net profit", n],
        ],
      ];
    },
  ],
  [
    "GST",
    "Add GST to a base price or extract it from a total.",
    "GST on a base price equals price × rate ÷ 100. For an inclusive amount, GST equals total × rate ÷ (100 + rate).",
    [
      [
        "Tax details",
        "tax",
        ["Price type", ["Excluding GST", "Including GST"]],
        ["Amount", 1000],
        gst,
      ],
    ],
    ([i, s, g]) => {
      let b = i ? s / (1 + g / 100) : s,
        t = (b * g) / 100;
      return [
        "Total including GST",
        money(b + t),
        "Taxable value",
        money(b),
        "GST amount",
        money(t),
        "Tax breakdown",
        [
          ["Base price", b],
          ["GST", t],
        ],
      ];
    },
  ],
  [
    "Pricing",
    "Find a GST-inclusive selling price for your target profit margin.",
    "Divide all fixed costs by the share left after GST, commission and target margin. Margin and commission are percentages of the GST-inclusive price. Prices round up to the next paisa.",
    [
      [
        "Pricing details",
        "tag",
        cost,
        ["Target margin", 20, "%"],
        gst,
        ["Packaging cost", 20],
      ],
      fees,
    ],
    ([c, m, g, p, r, f, h, o]) => {
      let d = 100 / (100 + g) - r / 100,
        b = c + p + f + h + o;
      if (d - m / 100 <= 1e-10)
        throw Error(
          "Reduce your target margin, commission or GST rate. No price covers these percentages.",
        );
      let s = Math.ceil((100 * b) / (d - m / 100) - 1e-8) / 100;
      return [
        "Suggested selling price",
        money(s),
        "Break-even price",
        money(Math.ceil((b / d) * 100 - 1e-8) / 100),
        "Target margin",
        pct(m),
        "Price breakdown",
        [
          ["Fixed costs", b],
          ["Commission", (s * r) / 100],
          ["GST", (s * g) / (100 + g)],
          ["Net profit", s * d - b],
        ],
      ];
    },
  ],
  [
    "Shipping",
    "Estimate courier charges using actual and volumetric weight.",
    "Multiply dimensions in centimetres and divide by the courier divisor. Round the larger of gross and volumetric weight up to a full billing slab. Each slab has the same rate.",
    [
      [
        "Parcel details",
        "box",
        ["Length", 30, "cm"],
        ["Width", 20, "cm"],
        ["Height", 15, "cm"],
        ["Gross weight", 1, "kg"],
      ],
      [
        "Courier rates",
        "truck",
        ["Divisor", 5000, "cm³/kg"],
        ["Slab size", 0.5, "kg"],
        ["Rate per slab", 45],
        ["Extra charges", 10],
      ],
    ],
    ([l, w, h, a, d, k, r, x]) => {
      let v = (l * w * h) / d,
        z = Math.ceil(Math.max(v, a) / k - 1e-10);
      return [
        "Estimated shipping",
        money(z * r + x),
        "Volumetric weight",
        kg(v),
        "Billable weight",
        kg(z * k),
        "Shipping breakdown",
        [
          ["Freight (" + z + " slabs)", z * r],
          ["Extra charges", x],
        ],
      ];
    },
  ],
  [
    "Discount",
    "Calculate the final selling price after a discount and coupon.",
    "Apply the percentage discount to MRP first, then deduct the coupon amount. The combined saving cannot exceed the MRP.",
    [
      [
        "Offer details",
        "percent",
        ["MRP", 1499],
        ["Discount", 15, "%"],
        ["Coupon value", 100],
      ],
    ],
    ([s, r, x]) => {
      let a = (s * r) / 100;
      if (x > s - a + 1e-8) throw Error("Coupon exceeds the discounted price.");
      return [
        "Final selling price",
        money(s - a - x),
        "Total savings",
        money(a + x),
        "Effective discount",
        s ? pct(((a + x) / s) * 100) : "—",
        "MRP breakdown",
        [
          ["Final price", s - a - x],
          ["Discount", a],
          ["Coupon", x],
        ],
      ];
    },
  ],
];
const amazonRates = {
  "Automotive - Helmets & Riding Gloves": [
    [1000, 0],
    [1000000000000, 8.5],
  ],
  "Automotive - Tyres & Rims": [
    [1000, 0],
    [1000000000000, 3],
  ],
  "Automotive – Car and Bike parts, Brakes, Styling and body fittings, Transmission, Engine parts, Exhaust systems, Interior fitting, Suspension and Wipers":
    [
      [1000, 0],
      [1000000000000, 16],
    ],
  "Automotive – Cleaning kits (Sponges, Brush, Duster, Cloths and liquids), Car interior & exterior care (Waxes, polish, Shampoo and other), Car and Bike Lighting and Paints":
    [
      [1000, 0],
      [1000000000000, 13],
    ],
  "Automotive Accessories (Floor Mats, Seat/Car/Bike Covers) and Riding Gear (Face Covers and Gloves)":
    [
      [1000, 0],
      [1000000000000, 14],
    ],
  "Vehicle Tools and Appliances": [
    [1000, 0],
    [1000000000000, 8.5],
  ],
  "Oils, Lubricants": [
    [1000, 0],
    [1000000000000, 11.5],
  ],
  "Automotive – Batteries and air fresheners": [
    [1000, 0],
    [1000000000000, 8.5],
  ],
  "Car Electronics Devices": [
    [300, 0],
    [500, 7.5],
    [1000, 9.5],
    [1000000000000, 12],
  ],
  "Car Cradles, Lens Kits & Tablet Cases": [
    [300, 0],
    [1000, 5],
    [1000000000000, 28.5],
  ],
  "Car Electronics Accessories": [
    [300, 0],
    [1000, 5],
    [1000000000000, 15],
  ],
  "Toys - Drones": [
    [1000, 0],
    [1000000000000, 30],
  ],
  "Toys - Party Supplies, Balloons, Banners, Masks, Confetti, Birthday Celebration":
    [
      [1000, 0],
      [1000000000000, 12.5],
    ],
  "Toys - Games and Puzzles, Boards Games, Adult Games and Building Sets": [
    [1000, 0],
    [1000000000000, 12.5],
  ],
  "Toys - Infant and Pre-school Toys (Electronic and Non-Electronic)": [
    [1000, 0],
    [1000000000000, 11.5],
  ],
  "Toys - Outdoor, Activity and Sports Toys": [
    [1000, 0],
    [1000000000000, 10.5],
  ],
  "Toys - Plush Toys, Action Figures and Dolls": [
    [1000, 0],
    [1000000000000, 10.5],
  ],
  "Toys - STEM, Art and Craft, Learning and Development Toys": [
    [1000, 0],
    [1000000000000, 11.5],
  ],
  "Baby Hardlines - Swings, Bouncers and Rockers, Carriers, Walkers, Baby Safety - Guards and Locks, Baby Room Décor, Baby Furniture, Baby Car Seats and Accessories":
    [
      [1000, 0],
      [1000000000000, 6.5],
    ],
  "Baby Strollers": [
    [1000, 0],
    [1000000000000, 9],
  ],
  "Baby and Kids-Furniture and Home Décor": [
    [1000, 0],
    [1000000000000, 8.5],
  ],
  "Baby-Walker": [
    [1000, 0],
    [1000000000000, 5],
  ],
  "Baby - Diapers": [
    [1000, 0],
    [1000000000000, 9.5],
  ],
  "Video Games - Consoles": [
    [500, 7],
    [1000, 5],
    [1000000000000, 9],
  ],
  "Video Games - Accessories": [
    [300, 0],
    [1000, 5],
    [1000000000000, 13.5],
  ],
  "Video Games - Online Game Services": [
    [1000, 0],
    [2000, 2],
    [1000000000000, 3],
  ],
  Movies: [
    [500, 6.5],
    [1000, 0],
    [1000000000000, 6.5],
  ],
  Music: [
    [500, 6.5],
    [1000, 0],
    [1000000000000, 6.5],
  ],
  "PA & Stage": [
    [300, 6],
    [500, 4.5],
    [1000, 0],
    [1000000000000, 11],
  ],
  "Musical Instruments - Microphones": [
    [300, 9.5],
    [1000, 0],
    [1000000000000, 11.5],
  ],
  "Musical Instruments - Keyboards": [
    [500, 8],
    [1000, 0],
    [1000000000000, 8],
  ],
  "Musical Instruments - Guitars": [
    [500, 10],
    [1000, 0],
    [1000000000000, 10],
  ],
  Masks: [
    [1000, 0],
    [1000000000000, 8],
  ],
  "Personal Care Appliances - Weighing Scales and Fat Analyzers": [
    [1000, 0],
    [1000000000000, 13.5],
  ],
  "3D Printers": [
    [1000, 0],
    [1000000000000, 12],
  ],
  "Business and Industrial Supplies - Scientific Supplies": [
    [1000, 0],
    [15000, 11.5],
    [1000000000000, 7],
  ],
  "Business & Industrial Supplies - Commercial, Food Handling Equipment and Health Supplies":
    [
      [1000, 0],
      [1000000000000, 5.5],
    ],
  "Business and Industrial Supplies - Electrical Testing, Dimensional Measurement, Thermal Printers, Barcode Scanners":
    [
      [1000, 0],
      [1000000000000, 6],
    ],
  "Power & Hand Tools and Water Dispensers": [
    [1000, 0],
    [1000000000000, 10],
  ],
  Stethoscopes: [
    [1000, 0],
    [1000000000000, 10.5],
  ],
  "Packing materials": [
    [1000, 0],
    [1000000000000, 5],
  ],
  "Office products - Office supplies": [
    [1000, 0],
    [1000000000000, 13],
  ],
  "Office products - Electronic Devices": [
    [1000, 0],
    [1000000000000, 11.5],
  ],
  "Office products - Arts and Crafts": [
    [1000, 0],
    [1000000000000, 5],
  ],
  "Office products - Writing Instruments": [
    [1000, 0],
    [1000000000000, 14],
  ],
  "Apparel - Accessories": [
    [1000, 0],
    [1000000000000, 19],
  ],
  "Apparel - Shorts": [
    [1000, 0],
    [1000000000000, 24],
  ],
  "Apparel - Baby": [
    [1000, 0],
    [1000000000000, 7],
  ],
  "Apparel - Ethnic wear": [
    [1000, 0],
    [1000000000000, 16.5],
  ],
  "Apparel - Other innerwear": [
    [1000, 0],
    [1000000000000, 18.5],
  ],
  "Apparel - Sleepwear": [
    [1000, 0],
    [1000000000000, 19],
  ],
  "Apparel - Sarees and Dress Materials": [
    [1000, 0],
    [1000000000000, 15],
  ],
  "Apparel - Men's T-shirts (except Polos, Tank tops and full sleeve tops)": [
    [1000, 0],
    [1000000000000, 23],
  ],
  "Apparel - Women’s Innerwear and Lingerie": [
    [1000, 0],
    [1000000000000, 18],
  ],
  "Apparel - Dress": [
    [1000, 0],
    [1000000000000, 19],
  ],
  "Apparel - Shirts": [
    [1000, 0],
    [1000000000000, 21],
  ],
  "Apparel - Socks and Stockings": [
    [1000, 0],
    [1000000000000, 19],
  ],
  "Apparel - Thermals": [
    [1000, 0],
    [1000000000000, 19],
  ],
  "Pants - Trousers, Jeans, Trackpants and Leggings": [
    [1000, 0],
    [1000000000000, 19],
  ],
  "Backpacks, Laptop Sleeves and Bags": [
    [1000, 0],
    [1000000000000, 14.5],
  ],
  "Eyewear - Sunglasses, Frames and zero power eye glasses": [
    [1000, 0],
    [1000000000000, 18.5],
  ],
  "Fashion Jewellery": [
    [1000, 0],
    [1000000000000, 22.5],
  ],
  "Fine Jewellery - Gold Coins": [
    [1000, 0],
    [1000000000000, 6],
  ],
  "Fine Jewellery - studded": [
    [1000, 0],
    [1000000000000, 13],
  ],
  "Fine Jewellery - unstudded and solitaire": [
    [1000, 0],
    [1000000000000, 5],
  ],
  "Silver Jewellery": [
    [1000, 0],
    [1000000000000, 13],
  ],
  "Silver Coins & Bars": [
    [1000, 0],
    [1000000000000, 6],
  ],
  Handbags: [
    [1000, 0],
    [1000000000000, 12],
  ],
  "Luggage - Suitcase & Trolleys": [
    [1000, 0],
    [1000000000000, 5.5],
  ],
  "Luggage - Travel Accessories": [
    [1000, 0],
    [1000000000000, 12],
  ],
  "Flip Flops, Fashion Sandals and Slippers": [
    [1000, 0],
    [1000000000000, 15],
  ],
  "Kids shoes": [
    [1000, 0],
    [1000000000000, 16],
  ],
  Shoes: [
    [1000, 0],
    [1000000000000, 8],
  ],
  Wallets: [
    [1000, 0],
    [1000000000000, 14],
  ],
  Watches: [
    [1000, 0],
    [1000000000000, 15],
  ],
  "Camera Lenses": [
    [1000, 7],
    [1000000000000, 10],
  ],
  "Camera and Camcorder": [
    [1000, 5],
    [19000, 7],
    [49000, 9],
    [1000000000000, 7],
  ],
  "Camera Accessories": [
    [300, 0],
    [1000, 5],
    [1000000000000, 13.5],
  ],
  "Cases, Covers and Skins, and Screen Guards": [
    [1000, 0],
    [1000000000000, 25],
  ],
  "Accessories - Electronics, PC and Wireless": [
    [300, 0],
    [1000, 5],
    [1000000000000, 17],
  ],
  "Electronic Devices (except TV, Camera & Camcorder, Camera Lenses and Accessories, GPS Devices, Speakers)":
    [
      [1000, 9],
      [1000000000000, 11],
    ],
  "GPS Devices": [
    [300, 13.5],
    [500, 12.5],
    [1000000000000, 13.5],
  ],
  "Hard Disks": [
    [1000, 9.5],
    [1000000000000, 12.5],
  ],
  "Headsets, Headphones and Earphones": [
    [1000, 0],
    [1000000000000, 18],
  ],
  "Keyboards and Mouse": [
    [300, 0],
    [1000, 5],
    [1000000000000, 17],
  ],
  "Laptop and Camera Battery": [
    [300, 14],
    [500, 12.5],
    [1000, 14],
    [1000000000000, 15.5],
  ],
  Monitors: [
    [1000, 6.5],
    [1000000000000, 8],
  ],
  "Tablets (including Graphic Tablets)": [
    [300, 0],
    [12000, 6],
    [1000000000000, 10],
  ],
  "Scanners and Printers": [
    [1000, 9],
    [1000000000000, 10.5],
  ],
  "Memory Cards": [
    [500, 16],
    [1000, 5],
    [1000000000000, 16],
  ],
  Speakers: [
    [500, 11],
    [1000, 11.5],
    [1000000000000, 14],
  ],
  "Power Banks and Chargers": [
    [1000, 0],
    [1000000000000, 20.5],
  ],
  "Smart Watches and Accessories": [
    [300, 0],
    [1000, 5],
    [1000000000000, 17],
  ],
  "PC Components - RAM and Motherboards": [
    [300, 0],
    [1000000000000, 5.5],
  ],
  "Entertainment Collectibles": [
    [300, 13],
    [1000000000000, 17],
  ],
  "Software products": [
    [1000, 0],
    [2000, 7.5],
    [1000000000000, 9.5],
  ],
  "Cables and Adapters - Electronics, PC and Wireless": [
    [1000, 0],
    [1000000000000, 20],
  ],
  "Musical Instruments - Other products": [
    [1000, 0],
    [1000000000000, 11],
  ],
  "Grocery - Herbs and Spices": [
    [1000, 0],
    [1000000000000, 8],
  ],
  "Grocery - Dried fruits and nuts": [
    [1000, 0],
    [1000000000000, 9],
  ],
  "Grocery - Hampers and gifting": [
    [1000, 0],
    [1000000000000, 11.5],
  ],
  "Grocery & Gourmet - Oils": [
    [1000, 0],
    [1000000000000, 5],
  ],
  "Grocery and Gourmet - Beverages": [
    [1000, 0],
    [1000000000000, 10],
  ],
  "Pet Foods": [
    [300, 0],
    [1000, 6.5],
    [1000000000000, 9.5],
  ],
  "Pet - Aquatics Supplies": [
    [1000, 0],
    [1000000000000, 14],
  ],
  "Pet Accessories including Apparel, Collar, Leash and Harness": [
    [1000, 0],
    [1000000000000, 12.5],
  ],
  "Pet comforters including Bed, Feeder, Cages, Carriers, Crates, Kennels and Doors":
    [
      [1000, 0],
      [1000000000000, 12.5],
    ],
  "Pet Essentials including Health Care, Grooming Aids, Shower and Bath Supplies, Supplements and Vitamins, Tick and Flea Control, Dental Care":
    [
      [1000, 0],
      [1000000000000, 14],
    ],
  "Beauty - Fragrance": [
    [500, 0],
    [1000, 14],
    [1000000000000, 10],
  ],
  "Beauty - Haircare, Bath and Shower": [
    [1000, 0],
    [1000000000000, 8],
  ],
  "Beauty - Makeup": [
    [1000, 0],
    [1000000000000, 7],
  ],
  "Luxury Beauty": [
    [500, 0],
    [1000, 9],
    [1000000000000, 10],
  ],
  "Face Wash": [
    [500, 0],
    [1000, 9],
    [1000000000000, 9.5],
  ],
  "Moisturizer cream": [
    [500, 0],
    [1000, 9],
    [1000000000000, 9.5],
  ],
  Sunscreen: [
    [500, 0],
    [1000, 9],
    [1000000000000, 9.5],
  ],
  Deodrants: [
    [500, 0],
    [1000, 6.5],
    [1000000000000, 7],
  ],
  "Facial steamers": [
    [500, 0],
    [1000000000000, 7],
  ],
  "Personal Care Appliances - Grooming and Styling": [
    [1000, 0],
    [1000000000000, 9.5],
  ],
  "Personal Care Appliances - Electric Massagers": [
    [1000, 0],
    [1000000000000, 14.5],
  ],
  "Personal Care Appliances - Glucometer and Glucometer Strips": [
    [1000, 0],
    [1000000000000, 5.5],
  ],
  "Personal Care Appliances - Thermometers": [
    [1000, 0],
    [1000000000000, 10.5],
  ],
  "Personal Care Appliances - Blood Pressure Monitors": [
    [1000, 0],
    [1000000000000, 7.5],
  ],
  "Personal Care Appliances - Electric Pain Relief Devices (Electric Heating Pads, Electric Hot Water Bags, EMS, Tens)":
    [
      [1000, 0],
      [1000000000000, 7.5],
    ],
  "Personal Care Appliances - Electric Tooth brush, Oral Irrigators and Accessories":
    [
      [1000, 0],
      [1000000000000, 7.5],
    ],
  "Health and Household - Sports Nutrition and Meal Replacement Shakes": [
    [300, 0],
    [500, 9],
    [1000000000000, 9.5],
  ],
  "Health and Household - Medical Equipment, Sexual Wellness, Adult Incontinence, Elderly Care":
    [
      [1000, 0],
      [1000000000000, 2],
    ],
  "Health and Household - Ayurvedic, Homeopathic and Alternate Medicine products":
    [
      [1000, 0],
      [1000000000000, 7],
    ],
  "Health and Household - Household Cleaning, Laundry, Air Fresheners, Personal Hygiene (Hand Wash )":
    [
      [1000, 0],
      [1000000000000, 8],
    ],
  "Feminine Hygiene and Care": [
    [1000, 0],
    [1000000000000, 8],
  ],
  "Health and Household - Vitamins & Mineral Health Supplements": [
    [300, 0],
    [500, 9],
    [1000, 10.5],
    [1000000000000, 11],
  ],
  "Body Support - Wearables and Soft Aids": [
    [1000, 0],
    [1000000000000, 2],
  ],
  "OTC Medicine": [
    [500, 12],
    [1000000000000, 15],
  ],
  "Bean Bags & Inflatables": [
    [1000, 0],
    [1000000000000, 8],
  ],
  "Rugs and Doormats": [
    [1000, 0],
    [1000000000000, 9],
  ],
  Clocks: [
    [1000, 0],
    [1000000000000, 10],
  ],
  "Wall Art": [
    [1000, 0],
    [1000000000000, 13.5],
  ],
  "Home Fragrance and Candles": [
    [1000, 0],
    [1000000000000, 12.5],
  ],
  "Bedsheets, Blankets and covers": [
    [1000, 0],
    [1000000000000, 8.5],
  ],
  "Home furnishing (Excluding curtain and curtain accessories)": [
    [1000, 0],
    [1000000000000, 11],
  ],
  "Home improvement - Accessories": [
    [1000, 0],
    [1000000000000, 13.5],
  ],
  "Office Furniture - Study Table, Office and Gaming Chairs": [
    [500, 16.5],
    [1000, 0],
    [15000, 15.5],
    [1000000000000, 11],
  ],
  "Wires (Electrical Wires/cables for house wiring, adhoc usage)": [
    [300, 0],
    [1000000000000, 10],
  ],
  "Home Storage (Excluding Kitchen Containers, Boxes, Bottles, and Kitchen Storage)":
    [
      [1000, 0],
      [1000000000000, 15],
    ],
  "Wallpapers and Wallpaper Accessories": [
    [1000, 0],
    [1000000000000, 6.5],
  ],
  "Home Decor Products": [
    [1000, 0],
    [1000000000000, 17],
  ],
  "Wall Paints and Tools": [
    [1000, 0],
    [1000000000000, 6],
  ],
  "Home - Waste & Recycling": [
    [1000, 0],
    [1000000000000, 8],
  ],
  "Craft materials": [
    [1000, 0],
    [1000000000000, 5],
  ],
  "Water Purifier and Accessories": [
    [1000, 0],
    [5000, 6.5],
    [1000000000000, 7.5],
  ],
  "Water Heaters and Accessories": [
    [1000, 0],
    [5000, 8],
    [1000000000000, 9],
  ],
  "Home improvement - Kitchen & Bath (Fittings, accessories), Cleaning Supplies, Electricals, Hardware, Building Materials":
    [
      [1000, 0],
      [1000000000000, 12],
    ],
  "Sanitaryware - Toilets, Bathtubs, Basins/Sinks, Bath Mirrors & Vanities, and Shower Enclosures/partitions":
    [
      [1000, 0],
      [10000, 8],
      [1000000000000, 6],
    ],
  "Home Safety and Security Systems": [
    [1000, 0],
    [1000000000000, 6],
  ],
  "Inverter and Batteries": [
    [1000, 0],
    [1000000000000, 4.5],
  ],
  Ladders: [
    [1000, 0],
    [1000000000000, 8],
  ],
  "Indoor Lighting – Wall, ceiling fixture lights, lamp bases, lamp shades and Smart Lighting":
    [
      [1000, 0],
      [1000000000000, 12.5],
    ],
  "Doors and Windows (wooden, metal, PVC/UPVC Doors & Windows)": [
    [1000, 0],
    [5000, 6],
    [1000000000000, 2],
  ],
  "LED Bulbs and Battens": [
    [1000, 0],
    [1000000000000, 14],
  ],
  "Cushion Covers": [
    [1000, 0],
    [1000000000000, 10],
  ],
  "Curtains and Curtain Accessories": [
    [1000, 0],
    [1000000000000, 16.5],
  ],
  "Slipcovers and Kitchen Linens": [
    [1000, 0],
    [1000000000000, 15.5],
  ],
  "Safes and Lockers with Locking Mechanism": [
    [1000, 0],
    [1000000000000, 12],
  ],
  "Lawn & Garden - Solar Panels": [
    [1000, 0],
    [1000000000000, 2],
  ],
  "Lawn & Garden - Leaf blower and Water pump": [
    [1000, 0],
    [1000000000000, 6.5],
  ],
  "Lawn & Garden- Chemical Pest Control, Bird control, Plant protection, Foggers":
    [
      [1000, 0],
      [1000000000000, 9],
    ],
  "Lawn & Garden - Solar Devices (Panels, Inverters, Charge controller, Battery, Lights, Solar gadgets)":
    [
      [1000, 0],
      [1000000000000, 8],
    ],
  "Lawn and Garden - Plants, Seeds, Bulbs and Gardening Tools": [
    [1000, 0],
    [1000000000000, 11],
  ],
  "Lawn & Garden - Outdoor equipments (Saws, Lawn Mowers, Cultivator, Tiller, String Trimmers, Water Pumps, Generators, Barbeque Grills, Greenhouses)":
    [
      [1000, 0],
      [1000000000000, 6.5],
    ],
  "Kitchen - Glassware & Ceramicware": [
    [1000, 0],
    [1000000000000, 12.5],
  ],
  "Kitchen - Gas Stoves & Pressure Cookers": [
    [1000, 0],
    [1500, 6],
    [1000000000000, 10],
  ],
  "Containers, Boxes, Bottles, and Kitchen Storage": [
    [1000, 0],
    [1000000000000, 12],
  ],
  "Cookware, Tableware & Dinnerware": [
    [1000, 0],
    [1000000000000, 12.5],
  ],
  "Kitchen Tools & Supplies - Choppers, Knives, Bakeware & Accessories": [
    [1000, 0],
    [1000000000000, 12.5],
  ],
  "Major Appliances Accessories": [
    [1000, 0],
    [1000000000000, 16],
  ],
  "Small Appliances": [
    [1000, 0],
    [5000, 4.5],
    [1000000000000, 8],
  ],
  "Fans and Robotic Vacuums": [
    [1000, 0],
    [5000, 4.5],
    [1000000000000, 8],
  ],
  Bicycles: [
    [1000, 0],
    [1000000000000, 6],
  ],
  "Gym Equipments": [
    [1000, 0],
    [35000, 12],
    [1000000000000, 10],
  ],
  "Sports - Footwear": [
    [1000, 0],
    [1000000000000, 16],
  ],
  "Sports - Cricket and Badminton Equipments, Tennis, Table Tennis, Squash, Football, Volleyball, Basketball, Throwball and Swimming":
    [
      [1000, 0],
      [1000000000000, 8.5],
    ],
  "Sports - Cricket Bats, Badminton Racquets, Tennis Racquets, Pickleball Paddles, Squash Racquets and TT Tables":
    [
      [1000, 0],
      [1000000000000, 7.5],
    ],
  "Sports Collectibles": [
    [300, 0],
    [1000000000000, 17],
  ],
  "Coin Collectibles": [
    [300, 0],
    [1000000000000, 15],
  ],
  "Furniture - Other products": [
    [1000, 0],
    [15000, 15.5],
    [1000000000000, 11],
  ],
  "Toys - Other Products": [
    [1000, 0],
    [1000000000000, 11.5],
  ],
  "Grocery and Gourmet - Other products": [
    [1000, 0],
    [1000000000000, 9],
  ],
  "Office - Other products": [
    [1000, 0],
    [1000000000000, 11.5],
  ],
  "Beauty - Other Products": [
    [500, 0],
    [1000000000000, 9],
  ],
  "Health and Household - Other Products": [
    [300, 0],
    [1000000000000, 11.5],
  ],
  "Business & Industrial Supplies - Other Products": [
    [1000, 0],
    [15000, 8],
    [1000000000000, 5],
  ],
  "Kitchen - Other Products": [
    [1000, 0],
    [1000000000000, 12.5],
  ],
  "Video Games - Other products": [
    [300, 0],
    [1000, 5],
    [1000000000000, 12],
  ],
  "Lawn and Garden - Other products": [
    [1000, 0],
    [15000, 10],
    [1000000000000, 5],
  ],
  "Luggage - Other products": [
    [1000, 0],
    [1000000000000, 8],
  ],
  "Baby - Other Products": [
    [1000, 0],
    [1000000000000, 7.5],
  ],
  "Pet - Other Products": [
    [1000, 0],
    [1000000000000, 12],
  ],
  "Apparel - Other Products": [
    [1000, 0],
    [1000000000000, 19],
  ],
  "Home - other products": [
    [1000, 0],
    [1000000000000, 18],
  ],
  "Home improvement - other products": [
    [1000, 0],
    [1000000000000, 13.5],
  ],
  "Indoor Lighting - Others": [
    [1000, 0],
    [1000000000000, 16],
  ],
  "Sports - Other products": [
    [1000, 0],
    [1000000000000, 13],
  ],
  "Personal Care Appliances - Other products": [
    [1000, 0],
    [1000000000000, 7.5],
  ],
  "Automotive - Other products": [
    [1000, 0],
    [1000000000000, 16],
  ],
  "Breast pumps": [
    [1000, 0],
    [1000000000000, 7.5],
  ],
  "Diaper bags": [
    [1000, 0],
    [1000000000000, 7.5],
  ],
  "Gym Weights": [
    [1000, 0],
    [1000000000000, 5.5],
  ],
  "Large Furniture - Sofa, Beds, Wardrobes, Recliners, Living & Dining room chairs and tables":
    [
      [1000, 0],
      [15000, 15.5],
      [1000000000000, 11],
    ],
  "Netting Cover": [
    [1000, 0],
    [1000000000000, 5],
  ],
  "Shelfs, Cabinets, Racks & Item Stands": [
    [1000, 0],
    [1000000000000, 13],
  ],
};
const markets = ["Amazon India", "Flipkart", "Meesho"],
  cats = [
    "Apparel - Shirts",
    ...Object.keys(amazonRates)
      .filter((k) => k !== "Apparel - Shirts")
      .sort(),
    "Other / custom",
  ];
const links = [
  "https://sell.amazon.in/fees-and-pricing",
  "https://seller.flipkart.com/fees-and-commission",
  "https://nsearchives.nseindia.in/annual_reports/AR_31078_MEESHO_2025_2026_A_8578643_02092026133711.pdf",
];
const notes = [
  "Easy Ship • Standard-size parcels only. Referral tiers cover " +
    Object.keys(amazonRates).length +
    " categories. Closing rates effective 7 Sep 2026. Use Other for an unlisted category.",
  "Standard rate card up to 5 kg. Eligible sales below ₹1,000 use 0% commission. At ₹1,000 and above enter your category rate from Seller Hub. Add any fulfilment extras separately.",
  "Zero commission. Enter the shipping charges you bear from your supplier panel, before tax. Use the exact quote option for non-linear slabs. Use your seller price without buyer-only delivery charges.",
];

markets.forEach((name, m) => {
  const extra = [
    [
      ["Easy Ship tier", ["Standard", "Premium / Advanced", "Basic"]],
      ["Custom referral rate", "", "%"],
    ],
    [
      ["Delivery zone", ["Local", "Zonal", "National"]],
      ["Fulfilment", ["Non-FBF", "FBF"]],
      ["Category commission", "", "%"],
    ],
    [
      ["Shipping tariff", ["Per 500 g", "Exact quote"]],
      ["First 500 g or quote", ""],
      ["Each extra 500 g", ""],
    ],
  ][m];
  tools.push([
    name + " Profit",
    [
      "Easy Ship referral, closing and weight handling fees.",
      "Estimate fixed, collection, commission and delivery charges.",
      "Model zero commission and your supplier shipping rates.",
    ][m],
    notes[m] +
      " Use the higher of packed weight and volumetric weight (L × W × H in cm ÷ 5,000). Leave all dimensions zero to use packed weight alone. Profit deducts GST on the sale, costs and fees including unrecovered fee tax. Margin uses the full price. Estimates exclude withholding and account-specific adjustments.",
    [
      [
        "Product details",
        "box",
        [
          "Category",
          m
            ? [
                "Clothing",
                "Accessories",
                "Beauty",
                "Electronics",
                "Footwear",
                "Home & kitchen",
                "Grocery",
                "Books",
                "Toys",
                "Other",
              ]
            : cats,
        ],
        ["Price incl. GST", 899],
        cost,
        gst,
        ["Packaging", 20],
      ],
      [
        "Packed parcel",
        "truck",
        ["Weight", 450, "g"],
        ["Length", 0, "cm"],
        ["Width", 0, "cm"],
        ["Height", 0, "cm"],
        ...extra,
      ],
      [
        "Other expenses",
        "tax",
        ["GST on fees", 18, "%"],
        ["Ads, returns & extras", 0],
        ["Fee GST treatment", ["Include as cost", "Fully recovered as credit"]],
      ],
    ],
    (v) => {
      let [cat, s, c, g, p, w, l, b, h, a, r, x] = v,
        [tax, o, credit] = v.slice(-3);
      if (!w || !s)
        throw Error("Enter a positive selling price and packed weight.");
      if ((l || b || h) && !(l && b && h))
        throw Error("Enter all three dimensions or leave them all at zero.");
      let weight = Math.max(w / 1000, (l * b * h) / 5000),
        slabs = Math.ceil(weight * 2 - 1e-10),
        rate = 0,
        fixed = 0,
        collect = 0,
        ship = 0;
      if (!m) {
        rate = amazonRates[cats[cat]]?.find(([max]) => s <= max)[1] ?? r;
        fixed = s <= 300 ? 2 : s <= 500 ? 23 : s <= 1000 ? 48 : 79;
        ship =
          (weight <= 0.5
            ? 55
            : weight <= 1
              ? 75
              : 112 +
                34 * Math.max(0, Math.min(5, Math.ceil(weight)) - 2) +
                18 * Math.max(0, Math.ceil(weight) - 5)) + [0, -2, 4][a];
      } else if (m === 1) {
        if (weight > 5)
          throw Error(
            "The public Flipkart rate table covers up to 5 kg. Check your Seller Hub quote for heavier parcels.",
          );
        rate = s < 1000 ? 0 : x;
        fixed = s <= 500 ? (r ? 14 : 16) : s <= 1000 ? 30 : r ? 50 : 55;
        collect = s <= 750 ? 12.5 : s * 0.02;
        ship = [
          [47, 54, 68],
          [4, 19, 26],
          [13, 17, 28],
          [10, 18, 22],
          [8, 11, 17],
          [8, 11, 17],
          [7, 10, 16],
          [7, 10, 16],
        ]
          .slice(0, slabs <= 6 ? slabs : 6 + Math.ceil(weight - 3))
          .reduce((t, row) => t + row[a], 0);
      } else ship = r + (a ? 0 : (slabs - 1) * x);
      const round = (n) => Math.round((n + 1e-9) * 100) / 100,
        commission = round((s * rate) / 100),
        saleTax = round((s * g) / (100 + g)),
        base = round(commission + fixed + collect + ship),
        feeTax = round((base * tax) / 100),
        net = round(s - saleTax - c - p - o - base - (credit ? 0 : feeTax));
      let rows = [
        ["Selling price", s],
        ["GST on sale", saleTax],
        ["Product cost", c],
        ["Packaging", p],
        [(m ? "Commission" : "Referral") + " (" + rate + "%)", commission],
        ...(m === 2 ? [] : [["Closing / fixed fee", fixed]]),
        ...(m === 1 ? [["Collection fee", collect]] : []),
        ["Shipping · " + kg(weight), ship],
        ["GST on fees" + (credit ? " (credited)" : ""), feeTax],
        ["Ads, returns & extras", o],
        ["Net profit", net],
      ];
      return [
        "Net profit per unit",
        money(net),
        "Profit margin",
        pct((net / s) * 100),
        "Fees incl. GST",
        money(base + feeTax),
        "Per-unit breakdown",
        rows,
      ];
    },
  ]);
});
const colors = [
  "#3366ef",
  "#8b65ed",
  "#ffab43",
  "#24b9cd",
  "#acb9cf",
  "#12b886",
  "#4171c3",
  "#9873c9",
  "#e29726",
  "#15aa98",
  "#15aa98",
];
export { tools, notes, links, markets, cats, colors };
