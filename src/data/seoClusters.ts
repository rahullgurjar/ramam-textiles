/**
 * RAMAM TEXTILES: SEO CLUSTER SERP & METADATA DIRECTORY
 * Generated from master directory: "WEBSITE CLUSTER SERP & METADATA DIRECTORY.xlsx"
 * Covers 6 high-demand commercial clusters with over 400,000+ monthly search demand.
 */

export interface ClusterSubTheme {
  name: string;
  topKeywords: string[];
  description: string;
}

export interface ClusterFAQ {
  question: string;
  answer: string;
}

export interface SEOClusterData {
  id: string;
  slug: string;
  path: string;
  clusterHub: string;
  targetPageType: 'Collection / Pillar Hub' | 'Category Page' | 'B2B / Bulk Category' | 'Wholesale Hub' | 'Specialty Page';
  mainTargetKeyword: string;
  seoTitle: string;
  titleLength: number;
  metaDescription: string;
  descriptionLength: number;
  monthlySearchVolume: number;
  keywordCount: number;
  heroImage: string;
  tagline: string;
  h1: string;
  h2s: string[];
  h3s: string[];
  introParagraph: string;
  textileSpecs: {
    material: string;
    weaveGsm: string;
    dyeType: string;
    moq: string;
    leadTime: string;
  };
  subThemes: ClusterSubTheme[];
  faqs: ClusterFAQ[];
  relatedClusters: { slug: string; name: string }[];
}

export const SEO_CLUSTERS: Record<string, SEOClusterData> = {
  'block-print-fabrics': {
    id: 'cluster-1',
    slug: 'block-print-fabrics',
    path: '/collections/block-print-fabrics',
    clusterHub: 'Block Print & Artisan Textiles',
    targetPageType: 'Collection / Pillar Hub',
    mainTargetKeyword: 'hand block print fabric',
    seoTitle: 'Wholesale Hand Block Print Fabrics — Hand Block Print | Ramam Textiles',
    titleLength: 69,
    metaDescription: 'Wholesale hand block print cotton fabrics direct from our Jaipur manufacturer for boutiques, resellers, and private label brands. Pure Indian cotton yardage exported globally.',
    descriptionLength: 179,
    monthlySearchVolume: 248000,
    keywordCount: 171,
    heroImage: '/products/duffle-indigo.jpg',
    tagline: 'Rajasthani woodblock carving, natural indigo mud resist, and pure cotton yardage.',
    h1: 'Wholesale Hand Block Print Fabrics, Direct from Jaipur Manufacturer',
    h2s: [
      'Jaipur Hand Block Printing Heritage',
      'Ajrakh, Dabu & Sanganeri Cotton Collections',
      'Fabric Specifications for Quilted Bags, Pouches & Home Textiles',
      'Wholesale Sourcing & Catalogue MOQ Policy'
    ],
    h3s: [
      '100% Pure Indian Cotton & Quilted Batting Bases',
      'Fermented Indigo, Alizarin Red & Botanical Dyes',
      'Colorfast Botanical & Natural Mordant Standards'
    ],
    introParagraph: 'Welcome to Ramam Textiles’ hand block printed cotton hub in Jaipur. Our artisans stamp pure cotton textiles for quilted bags, pouches, home textiles, and custom wholesale orders for boutiques, resellers, and private label brands.',
    textileSpecs: {
      material: '100% Pure Indian Cotton (Mulmul, Cambric, Duck Canvas & Quilted Cotton)',
      weaveGsm: '60 GSM (Mulmul) to 280+ GSM (Heavy Canvas & Quilted Bases)',
      dyeType: 'Fermented Botanical Indigo, Harda, Alum & Colorfast Block Dyes',
      moq: 'MOQ is different for every product — it is clearly mentioned with each product in our catalogue.',
      leadTime: 'Ready inventory ships in 24-48 hrs; Custom yardage runs 10-18 business days'
    },
    subThemes: [
      {
        name: 'Ajrakh Traditional Prints',
        topKeywords: ['ajrak printing', 'ajrakh printing', 'ajrakh hand block print', 'ajrak black and white', 'ajrakh block print fabric', 'indigo ajrakh fabric', 'ajrak modal silk fabric'],
        description: 'Complex 16-stage resist-printed geometric stars, mandalas, and trellis motifs using natural madder, indigo, and iron syahi.'
      },
      {
        name: 'Dabu & Indigo Resist',
        topKeywords: ['indigo dabu print fabric', 'dabu print fabric', 'dabu cotton fabric', 'traditional dabu print', 'indigo hand block print fabric'],
        description: 'Bagru mud-resist (clay, gum, and lime) dipped repeatedly into deep fermented indigo vats to create soft crackle lines and deep royal blue shades.'
      },
      {
        name: 'Sanganeri Block Prints',
        topKeywords: ['sanganeri print', 'sanganeri block print', 'sanganeri cotton fabric', 'sanganeri hand block print fabric', 'sanganeri print fabric online'],
        description: 'Crisp white and pastel cotton bases hand-stamped with delicate Mughal florals, carnations, rosebuds, and botanical foliage.'
      },
      {
        name: 'Batik Wax Resist',
        topKeywords: ['block batik print', 'batik block', 'batik block print', 'batik wood blocks'],
        description: 'Hot beeswax applied via carved wooden stamps onto pure cotton, cracked, and cold-dyed for distinctive organic marbling.'
      },
      {
        name: 'Kalamkari Artisan',
        topKeywords: ['kalamkari hand block printed fabric', 'block printed kalamkari', 'kalamkari block print fabric', 'printed kalamkari cotton fabric'],
        description: 'Mythological narrative prints, peacocks, tree of life, and floral vine patterns stamped with natural tannins and milk-cured cotton.'
      },
      {
        name: 'Hand Block Cotton Yardage',
        topKeywords: ['hand block print cotton fabric', 'block print linen fabric', 'cotton block print fabric wholesale', 'indian block print fabric'],
        description: 'High thread-count cambric cotton, breezy mulmul, and cotton linen yardage tailored for quilted bags, pouches, and home textiles.'
      }
    ],
    faqs: [
      {
        question: 'What is the minimum order quantity (MOQ) for hand block printed fabric?',
        answer: 'MOQ is different for every product — it is clearly mentioned with each product in our catalogue.'
      },
      {
        question: 'Are the dyes colorfast and reliable for wholesale buyers?',
        answer: 'Yes. All our botanical and natural block dyes are carefully fixed with traditional mordants (harda and alum) for lasting colorfastness.'
      },
      {
        question: 'Can I order fabric swatch booklets before placing a bulk order?',
        answer: 'Absolutely. We offer curated Physical Fabric Swatch Kits containing swatches of 60s mulmul, 40s cambric, Dabu indigo, Ajrakh, and quilted cotton batting with express international DHL/FedEx delivery.'
      }
    ],
    relatedClusters: [
      { slug: 'apparel-ethnic-wear', name: 'Artisanal Pouches & Soft Carryalls' },
      { slug: 'wholesale-bulk-fabrics', name: 'Wholesale Bulk Hand Block Print Textiles' },
      { slug: 'canvas-tote-bags', name: 'Wholesale Quilted Tote & Sling Bags' }
    ]
  },

  'apparel-ethnic-wear': {
    id: 'cluster-2',
    slug: 'apparel-ethnic-wear',
    path: '/collections/apparel-ethnic-wear',
    clusterHub: 'Artisanal Pouches & Soft Carryalls',
    targetPageType: 'Category Page',
    mainTargetKeyword: 'wholesale hand block print bags pouches',
    seoTitle: 'Wholesale Hand Block Print Pouches & Soft Carryalls — Hand Block Print | Ramam Textiles',
    titleLength: 85,
    metaDescription: 'Wholesale hand block print quilted pouches, toiletry organizers, and travel sets from our Jaipur manufacturer for boutiques, resellers, and private label collections.',
    descriptionLength: 162,
    monthlySearchVolume: 47400,
    keywordCount: 76,
    heroImage: '/products/duffle-kantha-patchwork.jpg',
    tagline: 'Channel-quilted pouches, vanity sets, and travel accessories handcrafted in Jaipur.',
    h1: 'Wholesale Hand Block Print Pouches & Quilted Accessories',
    h2s: [
      'Quilted Cosmetic Pouches & Nesting Vanity Organizers',
      'Sanganeri Floral & Bagru Indigo Travel Bags',
      'Pure Cotton Quilted Storage & Everyday Pouches',
      'Private Label Tags, Own Design & Custom Wholesale'
    ],
    h3s: [
      '100% Pure Indian Cotton with Soft Batting',
      'Reinforced Stitching & Heavy-Duty Brass Zippers',
      'Custom Woven Brand Tags & Boutique Packaging'
    ],
    introParagraph: 'Ramam Textiles manufactures hand block print quilted bags, pouches, and home textiles in Jaipur. This curated line highlights boutique-ready quilted organizers, vanity bags, and travel carryalls crafted for wholesale buyers, resellers, and private label brands.',
    textileSpecs: {
      material: '100% Combed Indian Cotton Cambric & Quilted Cotton Batting',
      weaveGsm: '120 GSM Cotton Shell + Pure Cotton Quilted Fill',
      dyeType: 'Botanical Mordants & Colorfast Block Print Dyes',
      moq: 'MOQ is different for every product — it is clearly mentioned with each product in our catalogue.',
      leadTime: 'Stock styles ship within 48 hrs; Custom bulk runs 12-18 days'
    },
    subThemes: [
      {
        name: 'Quilted Vanity Pouches',
        topKeywords: ['quilted cosmetic pouch wholesale', 'block print vanity bag', 'sanganeri pouch bulk', 'jaipur quilted makeup bag'],
        description: 'Structured cosmetic organizers and vanity trios featuring YKK zippers and quilted cotton padding.'
      },
      {
        name: 'Flat & Scalloped Pouches',
        topKeywords: ['quilted flat pouch', 'scalloped cotton pouch', 'hand block print zipper pouch', 'travel organizer pouch wholesale'],
        description: 'Compact flat, frill, and scalloped zipper pouches ideal for travel essentials and boutique gift sets.'
      },
      {
        name: 'Jewellery & Toiletry Kits',
        topKeywords: ['quilted jewellery pouch', 'cotton toiletry bag wholesale', 'shaving man pouch block print', 'nesting pouch set jaipur'],
        description: 'Functional toiletry kits and compartmentalized jewellery organizers stitched from hand block printed cotton.'
      },
      {
        name: 'Dyson & Hair Tool Cases',
        topKeywords: ['dyson airwrap quilted case', 'hair styler travel bag cotton', 'quilted tech organizer sleeve', 'block print laptop sleeve'],
        description: 'Cushioned quilted cases tailored for hair styling tools, laptops, and delicate travel accessories.'
      },
      {
        name: 'Private Label Editions',
        topKeywords: ['private label quilted bags', 'custom logo cotton pouch wholesale', 'own design block print bag', 'jaipur bag manufacturer'],
        description: 'Custom woven brand labels, hangtags, and bespoke wooden block prints tailored for independent stores and resellers.'
      }
    ],
    faqs: [
      {
        question: 'Do you offer custom private-label manufacturing for boutiques and brands?',
        answer: 'Yes. We manufacture hand block print quilted bags, pouches, and home textiles with your own woven brand logo labels, hangtags, and custom print selections.'
      },
      {
        question: 'Are your cotton bags and pouches pre-washed?',
        answer: 'Yes. All base cotton fabrics undergo pre-washing before quilting and stitching to help maintain shape and colorfastness.'
      },
      {
        question: 'How is MOQ decided across different pouches and bags?',
        answer: 'MOQ is different for every product — it is clearly mentioned with each product in our catalogue.'
      }
    ],
    relatedClusters: [
      { slug: 'block-print-fabrics', name: 'Hand Block Print Fabrics & Yardage' },
      { slug: 'canvas-tote-bags', name: 'Wholesale Canvas Tote Bags' },
      { slug: 'wholesale-bulk-fabrics', name: 'Bulk Wholesale Textile Manufacturing' }
    ]
  },

  'canvas-tote-bags': {
    id: 'cluster-3',
    slug: 'canvas-tote-bags',
    path: '/collections/canvas-tote-bags',
    clusterHub: 'Bags & Totes',
    targetPageType: 'B2B / Bulk Category',
    mainTargetKeyword: 'cotton canvas tote bags bulk',
    seoTitle: 'Wholesale Quilted Tote & Canvas Bags — Hand Block Print | Ramam Textiles',
    titleLength: 74,
    metaDescription: 'Wholesale hand block print quilted tote bags, sling bags, and cotton carryalls from our Jaipur manufacturer for boutiques, resellers, and private label brands.',
    descriptionLength: 162,
    monthlySearchVolume: 38150,
    keywordCount: 416,
    heroImage: '/products/tote-sanganeri-ruffle-lifestyle.jpg',
    tagline: 'Channel-quilted cotton bags, ruffle weekenders, sling bags, and bespoke hand block-printed totes.',
    h1: 'Wholesale Quilted Tote & Sling Bags, Made in Jaipur',
    h2s: [
      'Quilted Cotton Tote Bags & Everyday Carryalls in Bulk',
      'Artisanal Sling Bags, Backpacks & Ruffle Handbags',
      'Custom Wooden Block & Private Label Printing for Boutiques',
      'Wholesale Catalogue Ordering & Global Export Dispatch'
    ],
    h3s: [
      'Reinforced Box-X Handle Stitching & Internal Zip Pockets',
      '100% Pure Indian Cotton Canvas & Quilted Cambric',
      'Washable Natural Cotton Batting Core'
    ],
    introParagraph: 'Ramam Textiles manufactures channel-quilted tote bags, sling bags, backpacks, and travel duffles in Jaipur. Combining 100% pure cotton with heritage block prints and reinforced cross-stitched handles, our bags are crafted for boutiques, resellers, and private label brands worldwide.',
    textileSpecs: {
      material: '100% Pure Cotton Cambric & Heavy Cotton Canvas with Cotton Batting',
      weaveGsm: '180 GSM to 450 GSM Canvas + Pure Cotton Batting Fill',
      dyeType: 'Colorfast Botanical & Natural Handblock Dyes',
      moq: 'MOQ is different for every product — it is clearly mentioned with each product in our catalogue.',
      leadTime: 'Stock models ship in 24-72 hrs; Custom production 10-15 business days'
    },
    subThemes: [
      {
        name: 'Bulk Canvas Tote Bags',
        topKeywords: ['cotton canvas tote bags bulk', 'wholesale canvas tote bags', 'blank canvas bags wholesale', 'cheap canvas totes in bulk', 'heavy duty cotton tote bags bulk'],
        description: 'Sturdy, long-lasting gusseted tote bags engineered for everyday shopping, farmer markets, and university carrying.'
      },
      {
        name: 'Quilted Handblock Totes',
        topKeywords: ['quilted block print tote bag', 'jaipuri quilted tote', 'cotton quilted shoulder bag', 'sanganeri floral quilted bag', 'ruffle canvas tote'],
        description: 'Multi-layer channel stitched totes with 100% natural cotton batting fill, candy-stripe piping, and romantic ruffle hems.'
      },
      {
        name: 'Custom Printed Promotional Bags',
        topKeywords: ['custom canvas tote bags with logo', 'screen printed tote bags bulk', 'personalized tote bags wholesale', 'branded promotional tote bags'],
        description: 'High-definition screen printing and traditional wooden block stamping for corporate events, retail packaging, and brand merchandising.'
      },
      {
        name: 'Travel Weekenders & Duffles',
        topKeywords: ['quilted travel duffle bag', 'overnight weekender canvas bag', 'artisan gym duffle block print', 'vintage kantha patchwork travel bag'],
        description: 'Spacious cylinder duffles with antique brass hardware, YKK luggage zippers, and exterior passport slip pockets.'
      }
    ],
    faqs: [
      {
        question: 'Can we print our company logo or custom artwork on the canvas totes?',
        answer: 'Yes! We offer both traditional wooden block stamping and modern precision screen-printing for brand logos, event artwork, and custom repeat patterns. We match Pantone (PMS) shades.'
      },
      {
        question: 'What handle configurations and closures are available?',
        answer: 'We provide self-fabric handles, heavy herringbone webbing, genuine leather straps, and magnetic snap or heavy-duty brass YKK zipper top closures.'
      },
      {
        question: 'Are these canvas bags machine washable?',
        answer: 'Yes. Our canvas totes and quilted bags can be gentle machine washed in cold water. We recommend air drying to preserve the structure of the cotton fibers.'
      }
    ],
    relatedClusters: [
      { slug: 'block-print-fabrics', name: 'Hand Block Print Fabrics & Yardage' },
      { slug: 'wholesale-bulk-fabrics', name: 'Wholesale Fabric Suppliers & Bulk Manufacturing' },
      { slug: 'home-living-decor', name: 'Handcrafted Home Decor & Living Furnishings' }
    ]
  },

  'wholesale-bulk-fabrics': {
    id: 'cluster-4',
    slug: 'wholesale-bulk-fabrics',
    path: '/collections/wholesale-bulk-fabrics',
    clusterHub: 'Wholesale & Bulk Fabrics',
    targetPageType: 'Wholesale Hub',
    mainTargetKeyword: 'wholesale fabric suppliers in bulk',
    seoTitle: 'Wholesale Bulk Hand Block Print Textiles — Hand Block Print | Ramam Textiles',
    titleLength: 77,
    metaDescription: 'Wholesale hand block print quilted bags, pouches, and home textiles direct from Jaipur manufacturer for boutiques, resellers, and private label sourcing worldwide.',
    descriptionLength: 162,
    monthlySearchVolume: 65950,
    keywordCount: 513,
    heroImage: '/products/duffle-pink-botanical.jpg',
    tagline: 'Direct Jaipur manufacturer pricing, private label production, and export to all countries.',
    h1: 'Wholesale Quilted Bags, Pouches & Home Textiles — Jaipur Manufacturer',
    h2s: [
      'Direct Jaipur Workshop Wholesale Manufacturing',
      'Quilted Bags, Pouches, Tote Bags & Home Textiles',
      'Export Logistics: Air Cargo & Ocean Freight to All Countries',
      'Custom Print Development & Private Label Tagging'
    ],
    h3s: [
      'Product-Wise MOQ Clearly Mentioned in Catalogue',
      'Export Grade Quality Inspection Standards',
      'Full Export & Customs Documentation'
    ],
    introParagraph: 'Cut out middlemen and source hand block print quilted bags, pouches, and home textiles directly from Ramam Textiles in Jaipur. We manufacture for boutiques, resellers, and lifestyle brands with private label logo/tag options, custom design welcome, and global shipping to all countries.',
    textileSpecs: {
      material: '100% Pure Indian Cotton Cambric, Duck Canvas & Quilted Sheeting',
      weaveGsm: '120 GSM Quilted Cambric to 450 GSM Heavy Canvas',
      dyeType: 'Botanical Natural Indigo, Vegetable Dyes & Colorfast Block Prints',
      moq: 'MOQ is different for every product — it is clearly mentioned with each product in our catalogue.',
      leadTime: 'Express air dispatch 3-7 days via DHL/FedEx; Bulk production 12-25 days'
    },
    subThemes: [
      {
        name: 'Quilted Bags & Pouches Bulk',
        topKeywords: ['wholesale quilted bags', 'block print pouch manufacturer jaipur', 'quilted cosmetic bag bulk', 'wholesale tote bags india'],
        description: 'Tote bags, sling bags, travel duffles, backpacks, and vanity pouch sets from our 27-product wholesale catalogue.'
      },
      {
        name: 'Artisan Block Print Wholesale',
        topKeywords: ['cotton block print fabric wholesale', 'hand block printed fabric wholesale', 'wholesalers of block print products', 'block print fabrics in bulk', 'indian block print fabric wholesale'],
        description: 'Authentic Bagru, Sanganeri, and Dabu yardage supplied in continuous 10m to 25m bolt cuts with minimal joint imperfections.'
      },
      {
        name: 'Organic & Sustainable Cottons',
        topKeywords: ['wholesale organic cotton clothing', 'organic cotton fabric wholesale', 'eco friendly fabric bulk supplier', 'GOTS certified cotton fabric wholesale'],
        description: '100% certified organic cotton and rainfed Kala cotton grown without synthetic pesticides and woven by fair-trade artisan cooperatives.'
      },
      {
        name: 'Custom Printing & Dyeing OEM',
        topKeywords: ['custom fabric printing bulk', 'custom order makers for block print products', 'custom pattern fabric manufacturer', 'private label fabric sourcing india'],
        description: 'Full OEM execution: send your Pantone color codes or digital vectors, and our master craftsmen will carve teak blocks and dye strike-off proofs.'
      }
    ],
    faqs: [
      {
        question: 'What are your wholesale payment terms and export documentation?',
        answer: 'We accept Wire Transfer (T/T), Letter of Credit (L/C), and secure online corporate invoicing. We provide full export documentation including Commercial Invoices, Packing Lists, Certificates of Origin (COO), and HS Code classifications.'
      },
      {
        question: 'Do you ship door-to-door internationally?',
        answer: 'Yes! We hold commercial accounts with DHL Express and FedEx Air Cargo, delivering door-to-door to the USA, UK, Europe, Australia, Canada, and the UAE within 3 to 7 business days.'
      },
      {
        question: 'What is your quality guarantee on bulk yardage?',
        answer: 'Every meter is inspected on illuminated rolling tables following international AQL 2.5 standards for weaving slubs, print alignment, and color bleeding before sealing in moisture-barrier export cartons.'
      }
    ],
    relatedClusters: [
      { slug: 'block-print-fabrics', name: 'Hand Block Print Fabrics & Yardage' },
      { slug: 'apparel-ethnic-wear', name: 'Artisanal Pouches & Soft Carryalls' },
      { slug: 'canvas-tote-bags', name: 'Wholesale Quilted Tote & Sling Bags' }
    ]
  },

  'home-living-decor': {
    id: 'cluster-5',
    slug: 'home-living-decor',
    path: '/collections/home-living-decor',
    clusterHub: 'Home & Living Furnishings',
    targetPageType: 'Category Page',
    mainTargetKeyword: 'hand block print home decor furnishings',
    seoTitle: 'Wholesale Block Print Home Textiles — Hand Block Print | Ramam Textiles',
    titleLength: 72,
    metaDescription: 'Wholesale hand block print home textiles — cushion covers, table runners, placemats, and napkins from our Jaipur manufacturer for boutiques, resellers, and private label stores.',
    descriptionLength: 179,
    monthlySearchVolume: 5400,
    keywordCount: 29,
    heroImage: '/products/yoga-safari.jpg',
    tagline: 'Artisanal table linens, quilted mats, placemats, napkins, and statement block-printed cushion covers.',
    h1: 'Wholesale Hand Block Print Home Textiles — Cushion Covers & Table Linens',
    h2s: [
      'Artisanal Block-Printed Cushion Covers & Pillow Shams',
      'Table Linens: Hand-Stamped Table Runners, Placemats & Napkins',
      'Quilted Table Mats & Festive Stockings',
      'Custom Private Label Home Textile Batches'
    ],
    h3s: [
      '100% Breathable Indian Cotton with Quilted Batting',
      'Concealed Zippers & Mitered Corner Hemming',
      'Colorfast Botanical Dyes Safe for Daily Living'
    ],
    introParagraph: 'Infuse authentic warmth and handcrafted texture into boutique home collections. Ramam Textiles manufactures wholesale hand block print cushion covers, table mat & runner sets, dining placemats, cloth napkins, and quilted home textiles in Jaipur.',
    textileSpecs: {
      material: '100% Heavy Cotton Sheeting, Duck Canvas & Quilted Cambric',
      weaveGsm: '140 GSM to 350 GSM Pure Cotton Canvas & Quilted Cotton',
      dyeType: 'Wash-Durable Botanical Reactive Dyes',
      moq: 'MOQ is different for every product — it is clearly mentioned with each product in our catalogue.',
      leadTime: 'Stock home accents dispatch in 48 hrs; Custom boutique runs 12-18 days'
    },
    subThemes: [
      {
        name: 'Cushions & Pillow Covers',
        topKeywords: ['hand block print home decor furnishings', 'block printed cushion covers', 'jaipuri cushion covers 16x16', 'artisan throw pillow covers', 'indian block print pillows'],
        description: '16x16", 18x18", 20x20", and lumbar pillow shams with piped trims and invisible bottom zippers.'
      },
      {
        name: 'Dining & Table Linens',
        topKeywords: ['block print table runner', 'hand printed cloth napkins bulk', 'jaipur floral tablecloth', 'artisan dining table linens', 'cotton placemats wholesale'],
        description: 'Coordinated dining table sets with block-stamped borders, heat-resistant cotton weaves, and wash-durable dyes.'
      },
      {
        name: 'Quilted Bedspreads & Dohars',
        topKeywords: ['jaipuri razai cotton quilt', 'block print bedspread queen', 'hand quilted cotton dohar', 'summer cotton quilt jaipur'],
        description: 'Double and King bedspreads hand-quilted with pure carded surgical cotton batting for year-round thermal comfort.'
      },
      {
        name: 'Curtains & Heavy Drapery',
        topKeywords: ['block print curtain fabric', 'cotton drapery panels jaipur', 'boho semi sheer window curtains', 'heavy upholstery block print'],
        description: 'Light-filtering cotton curtains with rod pockets and durable cotton canvas for accent armchair upholstery.'
      }
    ],
    faqs: [
      {
        question: 'Are the cushion covers and table runners safe for washing?',
        answer: 'Yes! All home textiles are pre-shrunk and treated with colorfast mordants. We recommend gentle cycle cold machine washing with mild detergent to preserve the rich botanical shades.'
      },
      {
        question: 'Can you manufacture custom dimensions for hotels, resorts, or interior designers?',
        answer: 'Yes. We frequently produce bespoke dimensions for boutique hotels, luxury Airbnbs, and interior staging projects. Custom tablecloth lengths, custom duvet sizing, and tailored throw cushions are readily supported.'
      },
      {
        question: 'Do you sell matching coordinate sets for dining tables?',
        answer: 'Yes. We offer coordinated 7-piece sets (1 Table Runner + 6 Napkins) and 9-piece sets (1 Tablecloth + 8 Napkins) in unified signature botanical colorways.'
      }
    ],
    relatedClusters: [
      { slug: 'block-print-fabrics', name: 'Hand Block Print Fabrics & Yardage' },
      { slug: 'canvas-tote-bags', name: 'Wholesale Canvas Tote Bags' },
      { slug: 'craft-diy-supplies', name: 'Carved Wooden Printing Blocks & Craft Kits' }
    ]
  },

  'craft-diy-supplies': {
    id: 'cluster-6',
    slug: 'craft-diy-supplies',
    path: '/collections/craft-diy-supplies',
    clusterHub: 'Craft & DIY Supplies',
    targetPageType: 'Specialty Page',
    mainTargetKeyword: 'wooden printing blocks & textile craft supplies',
    seoTitle: 'Wholesale Carved Wooden Printing Blocks — Hand Block Print | Ramam Textiles',
    titleLength: 76,
    metaDescription: 'Wholesale hand-carved wooden printing blocks and craft kits from our Jaipur manufacturer for boutiques, resellers, craft studios, and private label printmakers.',
    descriptionLength: 161,
    monthlySearchVolume: 1650,
    keywordCount: 34,
    heroImage: '/products/vanity-playing-cards.jpg',
    tagline: 'Hand-carved seasoned teak woodblocks, natural dye pigments, and artisan printmaking kits.',
    h1: 'Wholesale Carved Wooden Printing Blocks & Textile Craft Supplies',
    h2s: [
      'Master Artisan Hand-Carved Teak & Sheesham Woodblocks',
      'DIY Textile Printing Starter Kits for Artists & Schools',
      'Natural Botanical Dye Powders: Harda, Indigo & Madder Root',
      'Custom Woodblock Carving Service from Your Digital Vectors'
    ],
    h3s: [
      'Seasoned Hardwood with Deep Relief Carving & Registration Air-Holes',
      'Oil-Cured for Decades of Smooth Printing on Cotton, Paper & Clay',
      'Non-Toxic Craft Textile Inks & Organic Wool Felt Inking Pads'
    ],
    introParagraph: 'Experience traditional Jaipur block carving in your studio or retail assortment. Ramam Textiles supplies wholesale hand-carved wooden printing blocks and printmaking supplies directly from our Jaipur workshop for boutiques, resellers, schools, and private label brands.',
    textileSpecs: {
      material: 'Seasoned Teak (Sagwan) & Indian Rosewood (Sheesham) Hardwood',
      weaveGsm: 'N/A (Tooling Hardness: 650-700 kg/m³ density; Oil-cured)',
      dyeType: 'Pure Cold-Pressed Linseed Oil Curing + Non-Toxic Acrylic & Botanical Inks',
      moq: 'MOQ is different for every product — it is clearly mentioned with each product in our catalogue.',
      leadTime: 'In-stock wooden blocks ship in 24 hrs; Bespoke vector carving takes 5-7 days'
    },
    subThemes: [
      {
        name: 'Hand-Carved Wooden Printing Blocks',
        topKeywords: ['wooden printing blocks & textile craft supplies', 'hand carved wooden printing blocks', 'indian wood block stamps', 'jaipur printing blocks', 'woodblock stamps for fabric'],
        description: 'Floral bootis, geometric mandalas, borders, paisleys, and animal motifs relief-carved with traditional iron chisels.'
      },
      {
        name: 'DIY Textile Craft Kits',
        topKeywords: ['diy block printing kit', 'fabric block printing supplies', 'fabric block printing kit for beginners', 'woodblock printing kit on fabric'],
        description: 'Complete kits including 3 hand-carved woodblocks, organic cotton tote bag, sponge inking tray, and non-toxic fabric inks.'
      },
      {
        name: 'Custom Woodblock Carving',
        topKeywords: ['custom wooden printing blocks', 'custom block carving for printing', 'carved logo stamp for fabric', 'bespoke wood block maker'],
        description: 'Send us your vector logo, signature monogram, or custom repeat pattern, and our master carvers will hand-chisel it onto seasoned teak.'
      },
      {
        name: 'Printmaking Accessories & Inks',
        topKeywords: ['block printing ink for fabric', 'felt inking pad for block printing', 'fabric block printing tools', 'natural mordants craft pack'],
        description: 'High-density felt trays, roller brayers, water-based wash-fast textile inks, and harda mordant powders.'
      }
    ],
    faqs: [
      {
        question: 'What types of surfaces can these wooden blocks print on?',
        answer: 'Our carved wooden blocks work beautifully on cotton, linen, silk, handmade paper, canvas, clay, ceramics, henna body art, and even soap stamping!'
      },
      {
        question: 'How do you care for and clean wooden printing blocks?',
        answer: 'Immediately after printing, wash the woodblock with warm water and a soft nylon toothbrush to clear paint from the crevices. Dry thoroughly with a cloth. Re-oil occasionally with a few drops of coconut or mustard oil.'
      },
      {
        question: 'Can I order a custom wooden block carved with my brand logo or artwork?',
        answer: 'Yes! Simply upload or email your digital design (JPEG, PNG, AI, or PDF). Our master carver drafts the mirror relief and hand-chisels your design in 5 to 7 business days.'
      }
    ],
    relatedClusters: [
      { slug: 'block-print-fabrics', name: 'Hand Block Print Fabrics & Yardage' },
      { slug: 'canvas-tote-bags', name: 'Wholesale Canvas Tote Bags' },
      { slug: 'home-living-decor', name: 'Handcrafted Home Decor & Living Furnishings' }
    ]
  }
};
