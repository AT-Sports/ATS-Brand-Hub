/**
 * Static brand data for the AT Sports Brand Hub.
 * Logo SVGs live in /public/logos/ and are referenced by path.
 */

export const LOGO_BASE = '/logos'

export type ColorToken = {
  name: string
  hex: string
  /** tailwind class used to fill the swatch block */
  swatchClass: string
  /** true when the swatch needs light text for contrast */
  reversedText?: boolean
  group: 'primary' | 'secondary'
}

export const BRAND_COLORS: ColorToken[] = [
  {
    name: 'Charcoal',
    hex: '#202528',
    swatchClass: 'bg-ink',
    reversedText: true,
    group: 'primary',
  },
  {
    name: 'Modern Blue',
    hex: '#327EA8',
    swatchClass: 'bg-sky',
    reversedText: true,
    group: 'primary',
  },
  {
    name: 'Deep Navy',
    hex: '#233354',
    swatchClass: 'bg-navy',
    reversedText: true,
    group: 'secondary',
  },
  {
    name: 'Steel Blue',
    hex: '#5D6F7A',
    swatchClass: 'bg-slate',
    reversedText: true,
    group: 'secondary',
  },
  {
    name: 'Light Blue Gray',
    hex: '#B9C4CB',
    swatchClass: 'bg-steel',
    group: 'secondary',
  },
  {
    name: 'Off White',
    hex: '#F5F6F6',
    swatchClass: 'bg-background',
    group: 'secondary',
  },
]

export type ProductLine = {
  id: 'acrytech' | 'cushionx' | 'faultline' | 'rollx'
  name: string
  descriptor: string
  whatFor: string
}

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: 'acrytech',
    name: 'Acrytech',
    descriptor: 'The Coatings System',
    whatFor:
      'A complete line of acrylic coatings and surface-preparation products engineered for consistent application, reliable playability, and long-term court performance.',
  },
  {
    id: 'cushionx',
    name: 'CushionX',
    descriptor: 'The Cushion System',
    whatFor:
      'A premium cushioned system engineered for impact resistance, durability, and long-term athlete comfort without sacrificing performance.',
  },
  {
    id: 'faultline',
    name: 'Faultline',
    descriptor: 'The Crack Repair System',
    whatFor:
      'A complete line of crack-repair solutions designed to simplify installation, reduce repair profile, and support smoother finished surfaces.',
  },
  {
    id: 'rollx',
    name: 'RollX',
    descriptor: 'The Portable Court System',
    whatFor:
      'A ready-to-play court made from a durable reinforced membrane that rolls out over a hard, level surface, providing a high-quality playing surface without permanent installation.',
  },
]

export type NavItem = { id: string; label: string }

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Overview' },
  { id: 'welcome', label: 'Start Here' },
  { id: 'foundation', label: 'Brand Foundation' },
  { id: 'kits', label: 'Product Brand Kits' },
  { id: 'logo', label: 'Logo & Identity' },
  { id: 'color', label: 'Color System' },
  { id: 'typography', label: 'Typography' },
  { id: 'cobranding', label: 'Co-Branding & Partner Use' },
  { id: 'photography', label: 'Photography' },
  { id: 'assets', label: 'Asset Library' },
  { id: 'resources', label: 'Resource Center' },
  { id: 'faq', label: 'FAQ' },
]

/**
 * Full per-product brand kits.
 * Acrytech and CushionX content is taken from the official AT Sports Product
 * Brand Kit PDFs. Faultline and RollX follow the same structure with approved
 * positioning written in the AT Sports voice.
 */
export type ProductKit = {
  id: 'acrytech' | 'cushionx' | 'faultline' | 'rollx'
  name: string
  descriptor: string
  tagline: string
  accentClass: string
  overview: string[]
  positioning: { title: string; body: string }[]
  marketingCopy: (string | { label: string; body: string })[]
  marketingStatements?: {
    intro?: string
    powerStatements: string[]
    benefitStatements?: { title: string; body: string }[]
  }
  systems?: { label: string; name: string; body: string }[]
  systemsTitle?: string
  featuredProduct?: {
    name: string
    overview: string
    benefits: { title: string; body: string }[]
    marketingCopy: string
    powerStatements: string[]
  }
  logoGuidelines: string[]
}

export const PRODUCT_KITS: ProductKit[] = [
  {
    id: 'acrytech',
    name: 'Acrytech',
    descriptor: 'The Coatings System',
    tagline: 'The complete acrylic surfacing system from one manufacturer.',
    accentClass: 'bg-slate',
    overview: [
      'Acrytech is the Sport Surface Coatings Division of AT Sports, providing acrylic surfacing products for tennis, pickleball, basketball, and multi-sport applications. The portfolio supports new construction and resurfacing projects with products spanning surface preparation through final color.',
    ],
    positioning: [
      {
        title: 'Complete Acrylic Surfacing System',
        body: 'Surface preparation, resurfacing, texture, and color products within one coordinated product portfolio.',
      },
      {
        title: 'Built for the Court-Building Industry',
        body: 'Formulated with the needs of court builders and surfacing contractors in mind, supporting dependable mixing, application, texture, and finish.',
      },
      {
        title: 'Engineered for Court Performance',
        body: 'Designed to provide the traction, ball response, and surface characteristics expected across tennis, pickleball, basketball, and multi-sport applications.',
      },
      {
        title: 'Manufactured by AT Sports',
        body: 'Manufactured in-house, providing greater control over formulation, product quality, and consistency throughout the Acrytech line.',
      },
      {
        title: 'Proven at the Highest Level',
        body: 'Acrytech is the Official Surface of the Professional Pickleball Association and Major League Pickleball, bringing the same manufacturer and surfacing technology trusted in professional competition to court projects around the world.',
      },
    ],
    marketingCopy: [
      {
        label: 'Website / Product Page',
        body: 'Acrytech offers a comprehensive line of acrylic sports surfacing products for tennis, pickleball, basketball, and multi-sport courts. From surface preparation and resurfacing through texture and final color, the product portfolio provides contractors and court builders with solutions for both new construction and resurfacing projects.',
      },
      {
        label: 'Distributor / Brand Description',
        body: 'We\u2019re proud to offer Acrytech, a complete line of acrylic sports surfacing products manufactured by AT Sports. Designed for contractors and court builders, the system combines quality products, consistent formulations, and manufacturer-backed technical support.',
      },
      {
        label: 'Short Product Description',
        body: 'Acrytech provides acrylic sports surfacing products for tennis, pickleball, basketball, and multi-sport courts, with solutions spanning surface preparation through final color.',
      },
      {
        label: 'Sales / Customer Communication',
        body: 'We supply Acrytech products for new construction, resurfacing, and ongoing court projects. Our team can help identify the products and system components needed for your specific project.',
      },
    ],
    marketingStatements: {
      intro:
        'Approved Acrytech messaging for use across websites, sales materials, digital marketing, and customer communications.',
      powerStatements: [
        'Complete Court Surfacing. One Integrated System.',
        'Engineered for Consistency. Built for Court Performance.',
        'From Surface Preparation to Final Color.',
        'Court Surfacing Backed by Manufacturing Expertise.',
        'Built for the Demands of Court Construction.',
        'Trusted by Contractors. Proven in Competition.',
        'The Official Surface of the PPA and MLP.',
      ],
      benefitStatements: [
        {
          title: 'Complete System Approach',
          body: 'Access compatible products for surface preparation, resurfacing, texture, and final color within one coordinated surfacing system.',
        },
        {
          title: 'Consistent Application',
          body: 'Products are formulated to work together, helping contractors achieve consistent mixing, application, texture, and finish across court projects.',
        },
        {
          title: 'Reliable Court Performance',
          body: 'Acrytech systems are engineered to provide the traction, ball response, and playing characteristics expected from a quality sports surface.',
        },
        {
          title: 'Manufacturing Consistency',
          body: 'In-house manufacturing provides greater control over formulation and product quality, supporting consistency throughout the Acrytech product line.',
        },
        {
          title: 'Contractor-Focused Products',
          body: 'Acrytech products are developed around the demands of sports surfacing professionals, with formulations designed to support efficient application and dependable results in the field.',
        },
        {
          title: 'Proven Performance',
          body: 'As the Official Surface of the PPA and MLP, Acrytech brings the consistency and performance trusted at the professional level to court projects across a wide range of applications.',
        },
      ],
    },
    logoGuidelines: [
      'Use only official Acrytech logos provided by AT Sports.',
      'When appropriate, reference Acrytech as \u201cA Division of AT Sports.\u201d',
      'Avoid combining the logo with other graphics.',
      'Avoid creating alternate versions of the logo.',
    ],
  },
  {
    id: 'cushionx',
    name: 'CushionX',
    descriptor: 'The Cushion System',
    tagline: 'Engineered comfort. Designed for performance. Built to simplify installation.',
    accentClass: 'bg-navy',
    overview: [
      'CushionX is the Cushion Sports Surface Division of AT Sports, providing cushioned court systems engineered to reduce surface impact while maintaining consistent playability. Available in 4mm, 6mm, and 8mm configurations with multiple composition levels, CushionX can be specified for residential, commercial, and high-use court environments.',
    ],
    positioning: [
      {
        title: 'Enhanced Player Comfort',
        body: 'Engineered to provide force reduction of up to 15%, helping reduce surface impact and fatigue during extended play.',
      },
      {
        title: 'Configurable Cushion Systems',
        body: 'Available in 4mm, 6mm, and 8mm cushion configurations with multiple composition levels to address different project requirements and use environments.',
      },
      {
        title: 'Consistent Playability',
        body: 'Designed to add cushioning beneath the playing surface while maintaining the consistent playing characteristics expected across tennis, pickleball, and multi-sport applications.',
      },
      {
        title: 'Built for the Application',
        body: 'Three composition levels provide system options for residential, commercial, and high-use environments, allowing system construction to align with anticipated court usage.',
      },
      {
        title: 'Manufacturer Backed',
        body: 'Engineered and manufactured by AT Sports, providing system quality control, product expertise, and technical support.',
      },
    ],
    marketingCopy: [
      {
        label: 'Website / Product Page',
        body: 'CushionX is a cushioned sports surfacing system engineered to reduce surface impact while maintaining consistent playability. Available in 4mm, 6mm, and 8mm cushion configurations with multiple composition levels, CushionX provides system options for residential, commercial, and high-use court environments.',
      },
      {
        label: 'Distributor / Brand Description',
        body: 'We offer CushionX cushioned court systems for tennis, pickleball, and multi-sport applications. With multiple cushion thicknesses and composition levels, CushionX allows contractors to select a system based on the performance requirements and anticipated use of each project.',
      },
      {
        label: 'Short Product Description',
        body: 'CushionX is a configurable cushioned court system providing up to 15% force reduction with 4mm, 6mm, and 8mm cushion options for a range of court environments.',
      },
      {
        label: 'Sales / Customer Communication',
        body: 'CushionX offers multiple system configurations for projects where player comfort and impact reduction are important considerations. With three composition levels and multiple cushion thicknesses available, we can help identify the appropriate system based on your project and anticipated court usage.',
      },
      {
        label: 'Facility / End User Marketing',
        body: 'CushionX helps facilities deliver a better playing experience with added comfort players can feel. Providing up to 15% force reduction while maintaining consistent playability, CushionX gives clubs and facilities a cushioned court surface designed for extended play and demanding court environments.',
      },
    ],
    marketingStatements: {
      powerStatements: [
        'Comfort Built Into the Court.',
        'Up to 15% Force Reduction.',
        'Cushioned for Comfort. Engineered for Play.',
        'Performance From the Surface Down.',
        '4mm. 6mm. 8mm. Cushion Your Way.',
        'Built Around the Way the Court Will Be Used.',
        'Multiple Systems. One CushionX Platform.',
        'Court Cushioning Backed by Manufacturing Expertise.',
      ],
      benefitStatements: [
        {
          title: 'Measurable Force Reduction',
          body: 'CushionX provides up to 15% force reduction, helping reduce the impact players experience during movement and extended play.',
        },
        {
          title: 'Choice of Cushion Thickness',
          body: 'Choose from 4mm, 6mm, or 8mm cushion configurations to achieve the appropriate level of cushioning for the project.',
        },
        {
          title: 'Consistent Playability',
          body: 'CushionX adds impact absorption beneath the surface while maintaining consistent playing characteristics across the court.',
        },
        {
          title: 'Long-Term System Durability',
          body: 'Composition options allow the system construction to be matched to anticipated usage, with reinforced components available for more demanding commercial and high-use environments.',
        },
      ],
    },
    systemsTitle: 'CushionX Composition Levels',
    systems: [
      {
        label: 'Level 1',
        name: 'Residential',
        body: 'Designed for residential and light-use courts. Available with 4mm, 6mm, or 8mm cushion and three layers of flexible coatings for added comfort and durability.',
      },
      {
        label: 'Level 2',
        name: 'Commercial',
        body: 'Designed for light to moderate commercial use. Builds on Level 1 with an additional reinforced membrane layer for increased resilience in commercial court environments.',
      },
      {
        label: 'Level 3',
        name: 'High-Use Commercial & Tournament',
        body: 'Designed for demanding commercial and tournament environments. Builds on Level 2 with three layers of urethane flex coatings for increased durability, impact absorption, and comfort under heavier use.',
      },
    ],
    logoGuidelines: [
      'Use only official CushionX logos provided by AT Sports.',
      'When appropriate, reference CushionX as \u201cA Division of AT Sports.\u201d',
      'Avoid combining the logo with other graphics.',
      'Avoid creating alternate versions of the logo.',
    ],
  },
  {
    id: 'faultline',
    name: 'Faultline',
    descriptor: 'The Crack Repair System',
    tagline: 'Smarter crack repair. Faster installation. Better results.',
    accentClass: 'bg-sky',
    overview: [
      'Faultline is the Crack Repair Division of AT Sports, providing specialized products and systems for addressing cracks and surface damage in sports courts. From targeted crack repair to more comprehensive repair needs, Faultline gives contractors solutions designed specifically for the demands of court restoration and resurfacing projects.',
    ],
    positioning: [
      {
        title: 'Smarter Crack Repair',
        body: 'Purpose-built solutions designed to simplify crack repair while improving consistency and installation efficiency.',
      },
      {
        title: 'Consistent Ball Response',
        body: 'Designed to maintain consistent ball bounce for pickleball and tennis across repaired\nareas without excessive surface buildup',
      },
      {
        title: 'Lower Profile Results',
        body: 'Designed to create smoother transitions that blend naturally beneath resurfacer and color coatings.',
      },
      {
        title: 'Flexible Repair Options',
        body: 'From localized repairs to full-court restoration, Faultline offers solutions for a wide range of crack conditions and project requirements.',
      },
      {
        title: 'System Integration',
        body: 'Designed to work seamlessly with Acrytech surfacing systems as part of a complete AT Sports court solution.',
      },
    ],
    marketingCopy: [
      {
        label: 'Website / Product Page',
        body: 'Faultline provides specialized crack repair products and systems developed for athletic surfaces. Designed to address cracks and surface damage as part of the restoration and resurfacing process, Faultline gives contractors targeted solutions for common court repair challenges.',
      },
      {
        label: 'Distributor / Brand Description',
        body: 'We offer Faultline repair products for contractors working with cracked and deteriorated court surfaces. The product line provides specialized solutions for addressing problem areas as part of repair, restoration, and resurfacing projects.',
      },
      {
        label: 'Short Product Description',
        body: 'Faultline provides specialized crack repair products and systems designed for court restoration and resurfacing projects.',
      },
      {
        label: 'Sales / Customer Communication',
        body: 'We supply Faultline products for contractors addressing cracks and surface damage before resurfacing. With solutions for different repair conditions, we can help identify the appropriate Faultline product or system based on the needs of the project.',
      },
      {
        label: 'Facility / End-User Marketing',
        body: "Visible cracking doesn't always mean starting over. Faultline provides repair solutions for addressing problem areas within an existing court, helping facilities restore playing surfaces and extend their serviceable life before more extensive reconstruction is considered.",
      },
    ],
    marketingStatements: {
      powerStatements: [
        'Court Cracks Require Court-Specific Solutions.',
        'Repair the Problem. Restore the Surface.',
        'Built for Cracks. Designed for Courts.',
        'Target the Damage. Preserve the Surface.',
        'Specialized Solutions for Court Repair.',
        'A Smarter Approach to Court Cracks.',
        'Extend the Potential of the Existing Surface.',
        'Court Repair Backed by Sports Surfacing Expertise.',
      ],
      benefitStatements: [
        {
          title: 'Court-Specific Repair',
          body: 'Faultline products are developed around the unique requirements of athletic surfaces, giving contractors specialized solutions for court repair and resurfacing.',
        },
        {
          title: 'Targeted Problem Solving',
          body: 'Address cracks and damaged areas where they occur, allowing contractors to focus repair efforts on specific conditions before resurfacing.',
        },
        {
          title: 'Restoration Before Replacement',
          body: 'Faultline provides repair options that can help extend the serviceable life of an existing surface before more extensive restoration or reconstruction is considered.',
        },
        {
          title: 'Finished-Surface Consideration',
          body: 'Faultline solutions are designed with the finished playing surface in mind, helping contractors manage repairs while minimizing unnecessary buildup beneath subsequent coatings.',
        },
        {
          title: 'Specialized Product Options',
          body: 'A range of repair products gives contractors options for different crack conditions, repair requirements, and project scopes.',
        },
        {
          title: 'Manufacturer-Backed Expertise',
          body: 'Faultline is backed by product knowledge and technical expertise from a manufacturer focused specifically on sports surfacing systems.',
        },
      ],
    },
    systemsTitle: 'The Faultline Product Line',
    systems: [
      {
        label: 'Kit',
        name: 'Faultline Crack Repair Kit',
        body: 'A patent-pending, fully adhered system combining reinforced Polyfiber\u2122 membrane and advanced Faultline tape. At just 1.1mm completed thickness, it reduces reflective cracking while preserving smooth surface transitions and consistent ball response.',
      },
      {
        label: 'Reinforcement',
        name: 'Flexible Reinforcement Systems',
        body: 'Advanced reinforcement systems designed to move naturally with the court surface, reducing future cracking and surface stress while blending seamlessly with resurfacer and color coatings.',
      },
      {
        label: 'Restoration',
        name: 'Full-Court Restoration Products',
        body: 'Professional-grade surface repair products and flexible adhesive technologies engineered for efficient, consistent results across both localized repairs and full-court restoration projects.',
      },
    ],
    featuredProduct: {
      name: 'Faultline Crack Repair Kit',
      overview:
        'A patent-pending, fully adhered crack repair system developed to help reduce reflective cracking while maintaining predictable playability and surface integrity. With a completed thickness of only 1.1mm, Faultline provides reinforced crack repair without excessive buildup beneath the finished surface.',
      benefits: [
        {
          title: 'Only 1.1mm Thick',
          body: 'Thin-profile construction helps maintain smooth transitions beneath resurfacer and color coatings.',
        },
        {
          title: 'Fully Adhered',
          body: 'Reinforcement layers improve bonding and help reduce membrane movement at the repaired area.',
        },
        {
          title: 'Reinforced Flexibility',
          body: 'Polyfiber\u2122 membrane and Faultline tape are designed to flex with the court and help manage movement.',
        },
        {
          title: 'Consistent Ball Response',
          body: 'Designed to maintain consistent ball bounce across repaired areas without excessive surface buildup.',
        },
      ],
      marketingCopy:
        'The Faultline Crack Repair Kit is a patent-pending, fully adhered system designed to help reduce reflective cracking. At only 1.1mm completed thickness, its reinforced construction minimizes surface buildup while helping maintain consistent playability across repaired areas.',
      powerStatements: [
        'Thin Profile. Reinforced Repair.',
        'Only 1.1mm. Built to Perform.',
        'Designed to Reduce Reflective Cracking.',
        'Fully Adhered. Purpose-Built for Crack Repair.',
      ],
    },
    logoGuidelines: [
      'Use only official Faultline logos provided by AT Sports.',
      'When appropriate, reference Faultline as \u201cA Division of AT Sports.\u201d',
      'Avoid combining the logo with other graphics.',
      'Avoid creating alternate versions of the logo.',
    ],
  },
  {
    id: 'rollx',
    name: 'RollX',
    descriptor: 'The Portable Court System',
    tagline: 'Professional pickleball\u2014wherever the game goes.',
    accentClass: 'bg-red',
    overview: [
      'RollX is the Portable Sports Surface Division of AT Sports, specializing in portable court systems for temporary, multi-purpose, and event-based applications. The product line transforms existing spaces into high-quality playing surfaces without permanent construction, providing a flexible solution for tournaments, recreation, education, and special events.',
    ],
    positioning: [
      {
        title: 'Portable Court System',
        body: 'Transforms existing indoor or outdoor spaces into consistent sport surfaces without permanent construction.',
      },
      {
        title: 'Rapid Deployment',
        body: 'Designed for fast installation, removal, storage, and repeated use across multiple venues and events.',
      },
      {
        title: 'Flexible Facility Solutions',
        body: 'Ideal for tournaments, clubs, schools, recreation centers, convention spaces, and multi-purpose facilities.',
      },
      {
        title: 'Custom Branding',
        body: 'Available with custom colors, logos, and graphics to support sponsors, venues, tournaments, and branded events.',
      },
      {
        title: 'Manufactured by AT Sports',
        body: 'Built with the same commitment to quality found throughout the AT Sports product portfolio.',
      },
    ],
    marketingCopy: [
      {
        label: 'Website / Product Page',
        body: 'RollX is a prefabricated court surface designed for facilities, events, and spaces where flexibility matters. Installed over a hard, level underlying surface, RollX creates a dedicated playing surface without requiring the space to be permanently committed to traditional court construction.',
      },
      {
        label: 'Distributor / Brand Description',
        body: 'We offer RollX prefabricated court surfaces for indoor and outdoor applications where a flexible court solution is needed. RollX provides an alternative to permanent surfacing for facilities, events, and multi-purpose spaces with a suitable hard, level underlying surface.',
      },
      {
        label: 'Short Product Description',
        body: 'RollX is a prefabricated court surface that installs over a hard, level underlying surface, providing a flexible option for temporary, event-based, and multi-purpose court applications.',
      },
      {
        label: 'Sales / Customer Communication',
        body: 'RollX provides another option when a project needs a playing surface without permanently dedicating the existing space to a court. Its prefabricated construction makes it well suited for facilities, events, and multi-purpose environments where flexibility is an important part of the project.',
      },
      {
        label: 'Facility / End-User Marketing',
        body: 'Turn available space into court space without giving up its future flexibility. RollX gives facilities the ability to introduce court programming over a suitable existing surface while preserving the option to use the space differently as needs change.',
      },
    ],
    marketingStatements: {
      powerStatements: [
        'Court Performance Without the Permanent Footprint.',
        'Put More Possibilities in Play.',
        'Built for Spaces That Need to Do More.',
        "Built for What's Next. Ready for What's Now.",
      ],
      benefitStatements: [
        {
          title: 'Space Flexibility',
          body: 'RollX allows facilities to introduce court programming while maintaining greater flexibility in how the underlying space can be used over time.',
        },
        {
          title: 'Reduced Permanent Construction',
          body: 'The prefabricated surface provides an alternative for projects where traditional permanent court construction may not align with the space, project scope, or long-term plans.',
        },
        {
          title: 'Indoor & Outdoor Options',
          body: 'RollX can support appropriate indoor and outdoor applications when installed over a suitable hard, level underlying surface.',
        },
        {
          title: 'Event & Temporary Use',
          body: 'Prefabricated construction makes RollX a strong option for temporary courts, event installations, demonstrations, and other applications where a permanent court is not required.',
        },
        {
          title: 'Manufacturer-Backed Expertise',
          body: 'RollX is backed by product knowledge and technical expertise from a manufacturer focused specifically on sports surfacing systems.',
        },
      ],
    },
    systemsTitle: 'RollX Key Features',
    systems: [
      {
        label: 'Surface',
        name: 'Reinforced Membrane',
        body: 'A ready-to-play prefabricated surface built from a proprietary reinforced membrane, engineered for exceptional durability and dependable ball response over concrete, asphalt, or any level surface.',
      },
      {
        label: 'Custom',
        name: 'Personalized Branding',
        body: 'A fully personalized sport surface featuring your choice of colors and logo(s) to meet your branding needs for events, sponsors, and venues.',
      },
      {
        label: 'Deploy',
        name: 'Roll-Out Install & Removal',
        body: 'Portable system designed for efficient installation, removal, transport, and storage across temporary and recurring events.',
      },
    ],
    logoGuidelines: [
      'Use only official RollX logos provided by AT Sports.',
      'When appropriate, reference RollX as \u201cA Division of AT Sports.\u201d',
      'Avoid combining the logo with other graphics.',
      'Avoid creating alternate versions of the logo.',
    ],
  },
]

export const PRODUCT_NAMING = [
  {
    correct: 'AT Sports',
    not: 'ATSports, At Sports, ATS',
    descriptor: 'Sports Surfacing Manufacturer',
  },
  {
    correct: 'Acrytech',
    not: 'Acry-Tech, AcryTech',
    descriptor: 'Sports Coating Systems',
  },
  {
    correct: 'CushionX',
    not: 'Cushion X, Cushion-X',
    descriptor: 'Cushioned Court Systems',
  },
  {
    correct: 'Faultline',
    not: 'Fault Line, FaultLine',
    descriptor: 'Crack Repair Systems',
  },
  {
    correct: 'RollX',
    not: 'Roll X, Roll-X, Rollx',
    descriptor: 'Portable Court Systems',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'Can I make my own AT Sports flyer or ad?',
    a: 'Yes. Approved logos, colors, messaging, and imagery may be used in standard sales materials. Paid advertising, press releases, large-format graphics, and newly created co-branded templates must be approved before publication.',
  },
  {
    q: 'Which logo file should I use for embroidery, engraving, or signage?',
    a: 'Use a vector EPS or SVG file whenever possible. The approved one-color logo is generally best for embroidery and engraving. Contact AT Sports Marketing before producing permanent or large-format signage.',
  },
  {
    q: 'Can I change the colors to match my brand?',
    a: 'No. AT Sports and product-line logos must remain in their approved colors, solid black, or reversed white. Partner branding may retain its own colors as long as the AT Sports identity is not altered.',
  },
  {
    q: 'Is it \u201CCushion X\u201D or \u201CCushionX\u201D?',
    a: 'Always write CushionX as one word with a capital C and X.',
  },
  {
    q: 'When do I use the \u201CDivision of AT Sports\u201D tag?',
    a: 'Use the supplied product-line lockup with the tag when the product logo appears without clear AT Sports company context. Do not rebuild or manually add the tag.',
  },
  {
    q: 'Where do I get a higher-resolution or project-specific photo?',
    a: 'Contact malory@atsports.com with the product line, project type, preferred orientation, surface color, and intended use.',
  },
  {
    q: 'Who do I contact for anything else?',
    a: 'Contact AT Sports Marketing at malory@atsports.com before publishing anything that falls outside the guidance provided in this hub.',
  },
]
