import {
  PenNibStraightIcon,
  CalendarBlankIcon,
  LineSegmentsIcon,
  ChartPolarIcon,
  ChartLineIcon,
  FileTextIcon,
  SuitcaseIcon,
  TrendUpIcon,
  PaletteIcon,
  TargetIcon,
  FilesIcon,
  UsersIcon,
  PulseIcon,
  UserIcon,
} from '@phosphor-icons/react';

export const basicValuationOptions = (iconColor: string) => {
  return [
    {
      description:
        'Core technical identification and documentation baseline. Artist, title, medium, dimensions, condition, ownership status, and available supporting documentation.',
      icon: <FileTextIcon color={iconColor} size={22} />,
      title: 'Artwork Details',
    },
    {
      description:
        'Curatorial and conceptual overview of the work. Narrative context, symbolism, composition, subject matter, and artistic intent.',
      icon: <PenNibStraightIcon color={iconColor} size={22} />,
      title: 'Artwork Description',
    },
    {
      description:
        'Professional positioning of the artist. Career trajectory, recognition level, gallery representation, institutional presence, and market tier.',
      icon: <UserIcon color={iconColor} size={22} />,
      title: 'Artist Overview',
    },
    {
      description:
        'Provenance and institutional traceability. Exhibitions, collections, ownership timeline, and documentation chain supporting authenticity and historical context.',
      icon: <CalendarBlankIcon color={iconColor} size={22} />,
      title: 'Exhibition History',
    },
    {
      description:
        'Media visibility and critical recognition indicators. Press coverage, interviews, publications, curatorial references, and editorial mentions affecting market perception.',
      icon: <FilesIcon color={iconColor} size={22} />,
      title: 'Articles & Interviews',
    },
    {
      description:
        "Circulation and sales infrastructure of the artist's works. Primary galleries, auctions, private sales, online platforms, institutional circulation, and geographic market reach.",
      icon: <TrendUpIcon color={iconColor} size={22} />,
      title: 'Market Channels',
    },
    {
      description:
        'Digital visibility and collector engagement footprint. Audience growth, engagement rates, platform presence, collector interaction, and visibility metrics impacting demand.',
      icon: <UsersIcon color={iconColor} size={22} />,
      title: 'Social Network Analysis',
    },
    {
      description:
        "Comparative analysis within the artist's own body of work. Pricing patterns, stylistic similarities, size/medium alignment, and internal market positioning.",
      icon: <PaletteIcon color={iconColor} size={22} />,
      title: 'Similar Artworks of Current Artist',
    },
    {
      description:
        'Visual mapping of comparable artists and positioning. Market tier alignment, stylistic overlap, and competitive landscape visualization.',
      icon: <TargetIcon color={iconColor} size={22} />,
      title: 'Artist Comparable Radar Map',
    },
    {
      description:
        'Strategic positioning within the broader art ecosystem. Segment classification, collector profile, competition landscape, and opportunity mapping.',
      icon: <SuitcaseIcon color={iconColor} size={22} />,
      title: 'Market Intelligence',
    },
    {
      description:
        'Contextual positioning of the artist in current market conditions. Demand trends, collector preferences, and market sentiment analysis.',
      icon: <ChartPolarIcon color={iconColor} size={22} />,
      title: 'Artist Market Context',
    },
  ];
};

export const proValuationOptions = (iconColor: string) => {
  return [
    {
      description:
        'AI-powered valuation prediction based on comprehensive market analysis. Data-driven price range estimation and confidence intervals.',
      icon: <TrendUpIcon color={iconColor} size={22} />,
      title: 'Price Prediction',
    },
    {
      description:
        'Curatorial and conceptual overview of the work. Narrative context, symbolism, composition, subject matter, and artistic intent.',
      icon: <ChartLineIcon color={iconColor} size={22} />,
      title: 'Artist Artwork Index',
    },
    {
      description:
        'Professional positioning of the artist. Career trajectory, recognition level, gallery representation, institutional presence, and market tier.',
      icon: <PulseIcon color={iconColor} size={22} />,
      title: 'Market Performance Details',
    },
    {
      description:
        'Provenance and institutional traceability. Exhibitions, collections, ownership timeline, and documentation chain supporting authenticity and historical context.',
      icon: <LineSegmentsIcon color={iconColor} size={22} />,
      title: 'Similar Artists Artworks',
    },
    {
      description:
        'Synthesized comparative insights from all data sources. Key findings, valuation drivers, and differentiation factors.',
      icon: <FileTextIcon color={iconColor} size={22} />,
      title: 'Comparable Analysis Summary',
    },
    {
      description:
        'Consolidated intelligence output from ArtyTraders systems. Positive signals, risk indicators, liquidity outlook, demand strength, and near-term market positioning.',
      icon: <ChartPolarIcon color={iconColor} size={22} />,
      title: 'Market Signal Summary',
    },
  ];
};
