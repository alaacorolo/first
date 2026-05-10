
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Schema from './Schema';

interface Channel {
  name: string;
  category: string;
  quality: string;
  popular?: boolean;
  description?: string;
  epg?: string[];
}

interface Category {
  id: string;
  name: string;
  count: number;
  channels: Channel[];
}

const rawData: Record<string, Category[]> = {
  'IT': [
    {
      id: 'it-fta',
      name: '##### 🇮🇹 IT DIGITALE TERRESTRE #####',
      count: 45,
      channels: [
        { name: '|IT| RAI 1 HD', category: 'TNT HD', quality: 'HD', popular: true },
        { name: '|IT| RAI 2 HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| RAI 3 HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| RETE 4 HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| CANALE 5 HD', category: 'TNT HD', quality: 'HD', popular: true },
        { name: '|IT| ITALIA 1 HD', category: 'TNT HD', quality: 'HD', popular: true },
        { name: '|IT| LA7 HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| TV8 HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| NOVE HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| 20 MEDIASET HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| RAI 4 HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| RAI 5 HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| IRIS HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| LA5 HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| RAI MOVIE HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| RAI PREMIUM HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| ITALIA 2 HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| TOP CRIME HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| GIALLO HD', category: 'TNT HD', quality: 'HD' },
        { name: '|IT| REAL TIME HD', category: 'TNT HD', quality: 'HD' },
      ]
    },
    {
      id: 'it-cinema',
      name: '##### |IT| SKY CINEMA #####',
      count: 40,
      channels: [
        { name: '|IT| SKY CINEMA UNO HD', category: 'CINÉMA', quality: 'HD' },
        { name: '|IT| SKY CINEMA DUE HD', category: 'CINÉMA', quality: 'HD' },
        { name: '|IT| SKY CINEMA COLLECTION HD', category: 'CINÉMA', quality: 'HD' },
        { name: '|IT| SKY CINEMA FAMILY HD', category: 'CINÉMA', quality: 'HD' },
        { name: '|IT| SKY CINEMA ACTION HD', category: 'CINÉMA', quality: 'HD' },
        { name: '|IT| SKY CINEMA SUSPENSE HD', category: 'CINÉMA', quality: 'HD' },
        { name: '|IT| SKY CINEMA ROMANCE HD', category: 'CINÉMA', quality: 'HD' },
        { name: '|IT| SKY CINEMA DRAMA HD', category: 'CINÉMA', quality: 'HD' },
        { name: '|IT| SKY CINEMA COMEDY HD', category: 'CINÉMA', quality: 'HD' },
        { name: '|IT| SKY CINEMA PER TE HD', category: 'CINÉMA', quality: 'HD' },
      ]
    },
    {
      id: 'it-sport',
      name: '##### |IT| SPORT #####',
      count: 60,
      channels: [
        { name: '|IT| SKY SPORT UNO HD', category: 'SPORT', quality: 'HD', popular: true },
        { name: '|IT| SKY SPORT CALCIO HD', category: 'SPORT', quality: 'HD', popular: true },
        { name: '|IT| SKY SPORT FOOTBALL HD', category: 'SPORT', quality: 'HD' },
        { name: '|IT| SKY SPORT ARENA HD', category: 'SPORT', quality: 'HD' },
        { name: '|IT| SKY SPORT TENNIS HD', category: 'SPORT', quality: 'HD' },
        { name: '|IT| SKY SPORT F1 HD', category: 'SPORT', quality: 'HD' },
        { name: '|IT| SKY SPORT MOTOGP HD', category: 'SPORT', quality: 'HD' },
        { name: '|IT| SKY SPORT NBA HD', category: 'SPORT', quality: 'HD' },
        { name: '|IT| DAZN 1 HD', category: 'SPORT', quality: 'HD' },
        { name: '|IT| DAZN 2 HD', category: 'SPORT', quality: 'HD' },
        { name: '|IT| EUROSPORT 1 HD', category: 'SPORT', quality: 'HD' },
        { name: '|IT| EUROSPORT 2 HD', category: 'SPORT', quality: 'HD' },
      ]
    },
    {
      id: 'it-4k',
      name: '##### |IT| 4K ULTRA HD #####',
      count: 15,
      channels: [
        { name: '|IT| SKY SPORT 4K', category: '4K', quality: '4K' },
        { name: '|IT| RAI 4K', category: '4K', quality: '4K' },
        { name: '|IT| NASA TV 4K', category: '4K', quality: '4K' },
        { name: '|IT| FASHION 4K', category: '4K', quality: '4K' },
        { name: '|IT| TRAVELXP 4K', category: '4K', quality: '4K' },
      ]
    },
    {
      id: 'it-kids',
      name: '##### 🇮🇹 IT ENFANTS #####',
      count: 25,
      channels: [
        { name: '|IT| DISNEY CHANNEL HD', category: 'KIDS', quality: 'HD' },
        { name: '|IT| DISNEY JUNIOR HD', category: 'KIDS', quality: 'HD' },
        { name: '|IT| BOOMERANG HD', category: 'KIDS', quality: 'HD' },
        { name: '|IT| CARTOON NETWORK HD', category: 'KIDS', quality: 'HD' },
        { name: '|IT| NICKELODEON HD', category: 'KIDS', quality: 'HD' },
        { name: '|IT| NICK JR HD', category: 'KIDS', quality: 'HD' },
        { name: '|IT| RAI GULP HD', category: 'KIDS', quality: 'HD' },
        { name: '|IT| RAI YO YO HD', category: 'KIDS', quality: 'HD' },
      ]
    },
    {
      id: 'it-doc',
      name: '##### 🇮🇹 IT DOCUMENTAIRES #####',
      count: 35,
      channels: [
        { name: '|IT| DISCOVERY CHANNEL HD', category: 'DOC', quality: 'HD' },
        { name: '|IT| NATIONAL GEOGRAPHIC HD', category: 'DOC', quality: 'HD' },
        { name: '|IT| NAT GEO WILD HD', category: 'DOC', quality: 'HD' },
        { name: '|IT| HISTORY CHANNEL HD', category: 'DOC', quality: 'HD' },
        { name: '|IT| DISCOVERY SCIENCE HD', category: 'DOC', quality: 'HD' },
        { name: '|IT| FOCUS HD', category: 'DOC', quality: 'HD' },
      ]
    }
  ],
  'DE': [
    {
      id: 'de-fta',
      name: '##### |DE| FREE TO AIR #####',
      count: 50,
      channels: [
        { name: '|DE| ARD HD', category: 'FTA', quality: 'HD' },
        { name: '|DE| ZDF HD', category: 'FTA', quality: 'HD' },
        { name: '|DE| RTL HD', category: 'FTA', quality: 'HD' },
        { name: '|DE| SAT.1 HD', category: 'FTA', quality: 'HD' },
        { name: '|DE| PROSIEBEN HD', category: 'FTA', quality: 'HD' },
        { name: '|DE| VOX HD', category: 'FTA', quality: 'HD' },
      ]
    },
    {
      id: 'de-sky',
      name: '##### |DE| SKY DEUTSCHLAND #####',
      count: 65,
      channels: [
        { name: '|DE| SKY CINEMA PREMIEREN HD', category: 'SKY', quality: 'HD' },
        { name: '|DE| SKY CINEMA ACTION HD', category: 'SKY', quality: 'HD' },
        { name: '|DE| SKY BUNDESLIGA 1 HD', category: 'SKY', quality: 'HD' },
        { name: '|DE| SKY SPORT 1 HD', category: 'SKY', quality: 'HD' },
        { name: '|DE| SKY SPORT F1 HD', category: 'SKY', quality: 'HD' },
      ]
    }
  ],
  'UK': [
    {
      id: 'uk-general',
      name: '##### |UK| ENTERTAINMENT #####',
      count: 120,
      channels: [
        { name: '|UK| BBC ONE HD', category: 'General', quality: 'HD' },
        { name: '|UK| BBC TWO HD', category: 'General', quality: 'HD' },
        { name: '|UK| ITV 1 HD', category: 'General', quality: 'HD' },
        { name: '|UK| CHANNEL 4 HD', category: 'General', quality: 'HD' },
        { name: '|UK| CHANNEL 5 HD', category: 'General', quality: 'HD' },
        { name: '|UK| SKY ATLANTIC HD', category: 'Premium', quality: 'HD' },
        { name: '|UK| SKY MAX HD', category: 'Premium', quality: 'HD' },
      ]
    },
    {
      id: 'uk-sport',
      name: '##### |UK| SKY & TNT SPORT #####',
      count: 85,
      channels: [
        { name: '|UK| SKY SPORT PREMIER LEAGUE HD', category: 'Sport', quality: 'HD' },
        { name: '|UK| SKY SPORT FOOTBALL HD', category: 'Sport', quality: 'HD' },
        { name: '|UK| SKY SPORT MAIN EVENT 4K', category: 'Sport', quality: '4K' },
        { name: '|UK| TNT SPORTS 1 HD', category: 'Sport', quality: 'HD' },
        { name: '|UK| TNT SPORTS 2 HD', category: 'Sport', quality: 'HD' },
        { name: '|UK| TNT SPORTS ULTIMATE 4K', category: 'Sport', quality: '4K' },
      ]
    }
  ],
  'FR': [
    {
      id: 'fr-general',
      name: '##### |FR| GENERALISTE #####',
      count: 45,
      channels: [
        { name: '|FR| TF1 HD', category: 'General', quality: 'HD', popular: true },
        { name: '|FR| FRANCE 2 HD', category: 'General', quality: 'HD' },
        { name: '|FR| FRANCE 3 HD', category: 'General', quality: 'HD' },
        { name: '|FR| FRANCE 4 HD', category: 'General', quality: 'HD' },
        { name: '|FR| FRANCE 5 HD', category: 'General', quality: 'HD' },
        { name: '|FR| M6 HD', category: 'General', quality: 'HD', popular: true },
        { name: '|FR| ARTE HD', category: 'General', quality: 'HD' },
        { name: '|FR| C8 HD', category: 'General', quality: 'HD' },
        { name: '|FR| TMC HD', category: 'General', quality: 'HD' },
        { name: '|FR| TFX HD', category: 'General', quality: 'HD' },
      ]
    },
    {
      id: 'fr-premium',
      name: '##### |FR| PREMIUM & CINEMA #####',
      count: 55,
      channels: [
        { name: '|FR| CANAL+ HD', category: 'Premium', quality: 'HD', popular: true },
        { name: '|FR| CANAL+ SPORT HD', category: 'Premium', quality: 'HD' },
        { name: '|FR| CANAL+ CINEMA HD', category: 'Premium', quality: 'HD' },
        { name: '|FR| CANAL+ DECALE HD', category: 'Premium', quality: 'HD' },
        { name: '|FR| OCS MAX HD', category: 'Cinema', quality: 'HD' },
        { name: '|FR| OCS CITY HD', category: 'Cinema', quality: 'HD' },
        { name: '|FR| OCS CHOC HD', category: 'Cinema', quality: 'HD' },
        { name: '|FR| OCS GEANTS HD', category: 'Cinema', quality: 'HD' },
      ]
    },
    {
      id: 'fr-sport',
      name: '##### |FR| SPORT #####',
      count: 65,
      channels: [
        { name: '|FR| beIN SPORTS 1 HD', category: 'Sport', quality: 'HD', popular: true },
        { name: '|FR| beIN SPORTS 2 HD', category: 'Sport', quality: 'HD' },
        { name: '|FR| beIN SPORTS 3 HD', category: 'Sport', quality: 'HD' },
        { name: '|FR| RMC SPORT 1 HD', category: 'Sport', quality: 'HD' },
        { name: '|FR| RMC SPORT 2 HD', category: 'Sport', quality: 'HD' },
        { name: '|FR| EUROSPORT 1 HD', category: 'Sport', quality: 'HD' },
        { name: '|FR| EUROSPORT 2 HD', category: 'Sport', quality: 'HD' },
        { name: '|FR| INFOSPORT+ HD', category: 'Sport', quality: 'HD' },
      ]
    }
  ],
  'ES': [
    {
      id: 'es-general',
      name: '##### |ES| GENERALISTA #####',
      count: 40,
      channels: [
        { name: '|ES| LA 1 HD', category: 'General', quality: 'HD' },
        { name: '|ES| LA 2 HD', category: 'General', quality: 'HD' },
        { name: '|ES| ANTENA 3 HD', category: 'General', quality: 'HD' },
        { name: '|ES| CUATRO HD', category: 'General', quality: 'HD' },
        { name: '|ES| TELECINCO HD', category: 'General', quality: 'HD' },
        { name: '|ES| LA SEXTA HD', category: 'General', quality: 'HD' },
      ]
    }
  ],
  'CH': [
    {
      id: 'ch-general',
      name: '##### 🇨🇭 SUISSE GENERAL #####',
      count: 15,
      channels: [
        { name: '|CH| SRF 1 HD', category: 'General', quality: 'HD' },
        { name: '|CH| SRF ZWEI HD', category: 'General', quality: 'HD' },
        { name: '|CH| SRF INFO HD', category: 'General', quality: 'HD' },
        { name: '|CH| RSI LA 1 HD', category: 'General', quality: 'HD' },
        { name: '|CH| RSI LA 2 HD', category: 'General', quality: 'HD' },
        { name: '|CH| RTS UN HD', category: 'General', quality: 'HD' },
        { name: '|CH| RTS DEUX HD', category: 'General', quality: 'HD' },
        { name: '|CH| 3+ HD', category: 'Private', quality: 'HD' },
        { name: '|CH| 4+ HD', category: 'Private', quality: 'HD' },
        { name: '|CH| 5+ HD', category: 'Private', quality: 'HD' },
        { name: '|CH| TV 24 HD', category: 'Private', quality: 'HD' },
        { name: '|CH| TV 25 HD', category: 'Private', quality: 'HD' },
      ]
    },
    {
      id: 'ch-cinema',
      name: '##### 🇨🇭 SUISSE PREMIUM #####',
      count: 8,
      channels: [
        { name: '|CH| TELECLUB CINEMA HD', category: 'Premium', quality: 'HD' },
        { name: '|CH| TELECLUB ACTION HD', category: 'Premium', quality: 'HD' },
        { name: '|CH| TELECLUB EMOTION HD', category: 'Premium', quality: 'HD' },
        { name: '|CH| TELECLUB ZOOM HD', category: 'Premium', quality: 'HD' },
      ]
    },
    {
      id: 'ch-sport',
      name: '##### 🇨🇭 SUISSE SPORT #####',
      count: 22,
      channels: [
        { name: '|CH| TELECLUB SPORT 1 HD', category: 'Sport', quality: 'HD' },
        { name: '|CH| TELECLUB SPORT 2 HD', category: 'Sport', quality: 'HD' },
        { name: '|CH| MY SPORTS HD', category: 'Sport', quality: 'HD' },
        { name: '|CH| MY SPORTS 1 HD/SKY 1', category: 'Sport', quality: 'HD' },
        { name: '|CH| MY SPORTS 2 HD/SKY 2', category: 'Sport', quality: 'HD' },
        { name: '|CH| MY SPORTS 3 HD/SKY 3', category: 'Sport', quality: 'HD' },
        { name: '|CH| MY SPORTS 4 HD/SKY 4', category: 'Sport', quality: 'HD' },
        { name: '|CH| MY SPORTS 5 HD/SKY 5', category: 'Sport', quality: 'HD' },
        { name: '|CH| MY SPORTS 6 HD/SKY 6', category: 'Sport', quality: 'HD' },
        { name: '|CH| MY SPORTS 7 HD (LIVE)', category: 'Sport', quality: 'HD' },
        { name: '|CH| MY SPORTS 8 HD (LIVE)', category: 'Sport', quality: 'HD' },
      ]
    }
  ],
  'AT': [
    {
      id: 'at-general',
      name: '##### 🇦🇹 AUTRICHE GENERAL #####',
      count: 12,
      channels: [
        { name: '|AT| ORF 1 HD', category: 'General', quality: 'HD' },
        { name: '|AT| ORF 2N HD', category: 'General', quality: 'HD' },
        { name: '|AT| ORF 3 HD', category: 'General', quality: 'HD' },
        { name: '|AT| ATV HD', category: 'General', quality: 'HD' },
        { name: '|AT| ATV 2', category: 'General', quality: 'SD' },
        { name: '|AT| PULS 4 HD', category: 'General', quality: 'HD' },
        { name: '|AT| PULS 24 HD AUSTRIA', category: 'General', quality: 'HD' },
        { name: '|AT| SERVUS TV HD', category: 'General', quality: 'HD' },
        { name: '|AT| ORF2W HD', category: 'General', quality: 'HD' },
        { name: '|AT| MELODIE TV', category: 'General', quality: 'SD' },
      ]
    }
  ],
  'NL': [
    {
      id: 'nl-general',
      name: '##### 🇳🇱 PAYS-BAS #####',
      count: 30,
      channels: [
        { name: '|NL| NPO 1 HD', category: 'General', quality: 'HD' },
        { name: '|NL| NPO 2 HD', category: 'General', quality: 'HD' },
        { name: '|NL| NPO 3 HD', category: 'General', quality: 'HD' },
        { name: '|NL| RTL 4 HD', category: 'General', quality: 'HD' },
        { name: '|NL| RTL 5 HD', category: 'General', quality: 'HD' },
        { name: '|NL| SBS 6 HD', category: 'General', quality: 'HD' },
      ]
    }
  ],
  'BE': [
    {
      id: 'be-general',
      name: '##### 🇧🇪 BELGIQUE #####',
      count: 25,
      channels: [
        { name: '|BE| VRT 1 HD', category: 'General', quality: 'HD' },
        { name: '|BE| VTM HD', category: 'General', quality: 'HD' },
        { name: '|BE| PLAY 4 HD', category: 'General', quality: 'HD' },
        { name: '|BE| LA UNE HD', category: 'General', quality: 'HD' },
        { name: '|BE| LA DEUX HD', category: 'General', quality: 'HD' },
      ]
    }
  ],
  'PT': [
    {
      id: 'pt-general',
      name: '##### 🇵🇹 PORTUGAL #####',
      count: 35,
      channels: [
        { name: '|PT| RTP 1 HD', category: 'General', quality: 'HD' },
        { name: '|PT| SIC HD', category: 'General', quality: 'HD' },
        { name: '|PT| TVI HD', category: 'General', quality: 'HD' },
        { name: '|PT| SPORT TV 1 HD', category: 'Sport', quality: 'HD' },
        { name: '|PT| SPORT TV 2 HD', category: 'Sport', quality: 'HD' },
      ]
    }
  ],
  'TR': [
    {
      id: 'tr-general',
      name: '##### 🇹🇷 TURQUIE #####',
      count: 80,
      channels: [
        { name: '|TR| TRT 1 HD', category: 'General', quality: 'HD' },
        { name: '|TR| ATV HD', category: 'General', quality: 'HD' },
        { name: '|TR| KANAL D HD', category: 'General', quality: 'HD' },
        { name: '|TR| STAR TV HD', category: 'General', quality: 'HD' },
        { name: '|TR| SHOW TV HD', category: 'General', quality: 'HD' },
        { name: '|TR| BEIN SPORTS 1 HD', category: 'Sport', quality: 'HD' },
      ]
    }
  ],
  'AR': [
    {
      id: 'ar-general',
      name: '##### 🇦🇪 ARABE #####',
      count: 200,
      channels: [
        { name: '|AR| MBC 1 HD', category: 'General', quality: 'HD' },
        { name: '|AR| MBC 2 HD', category: 'Movies', quality: 'HD' },
        { name: '|AR| MBC ACTION HD', category: 'Movies', quality: 'HD' },
        { name: '|AR| BEIN SPORTS 1 HD', category: 'Sport', quality: 'HD' },
        { name: '|AR| AL JAZEERA HD', category: 'News', quality: 'HD' },
        { name: '|AR| AL ARABIYA HD', category: 'News', quality: 'HD' },
      ]
    }
  ],
  'USA': [
    {
      id: 'usa-general',
      name: '##### |USA| GENERAL #####',
      count: 105,
      channels: [
        { name: '|USA| HBO HD', category: 'Movies', quality: 'HD' },
        { name: '|USA| HBO 2 HD', category: 'Movies', quality: 'HD' },
        { name: '|USA| HBO ZONE HD', category: 'Movies', quality: 'HD' },
        { name: '|USA| HBO SIGNATURE', category: 'Movies', quality: 'HD' },
        { name: '|USA| HBO FAMILY HD', category: 'Movies', quality: 'HD' },
        { name: '|USA| STARZ', category: 'Movies', quality: 'HD' },
        { name: '|USA| STARZ IN BLACK', category: 'Movies', quality: 'HD' },
        { name: '|USA| CINEMAX EAST', category: 'Movies', quality: 'HD' },
        { name: '|USA| CINEMAX ACTION MAX', category: 'Movies', quality: 'HD' },
        { name: '|USA| HALLMARK HD', category: 'General', quality: 'HD' },
        { name: '|USA| USA NETWORK', category: 'General', quality: 'HD' },
        { name: '|USA| TNT', category: 'General', quality: 'HD' },
        { name: '|USA| TBS', category: 'General', quality: 'HD' },
        { name: '|USA| AMC', category: 'General', quality: 'HD' },
        { name: '|USA| FX HD', category: 'General', quality: 'HD' },
        { name: '|USA| BRAVO', category: 'General', quality: 'HD' },
        { name: '|USA| SYFY', category: 'General', quality: 'HD' },
      ]
    },
    {
      id: 'usa-sport',
      name: '##### |USA| SPORT #####',
      count: 95,
      channels: [
        { name: '|USA| ESPN', category: 'Sport', quality: 'HD' },
        { name: '|USA| ESPN 2', category: 'Sport', quality: 'HD' },
        { name: '|USA| NFL NETWORK', category: 'Sport', quality: 'HD' },
        { name: '|USA| NBA TV HD', category: 'Sport', quality: 'HD' },
        { name: '|USA| MLB NETWORK', category: 'Sport', quality: 'HD' },
        { name: '|USA| NHL NETWORK', category: 'Sport', quality: 'HD' },
        { name: '|USA| FOX SPORTS 1', category: 'Sport', quality: 'HD' },
        { name: '|USA| FOX SPORTS 2', category: 'Sport', quality: 'HD' },
        { name: '|USA| WWE NETWORK', category: 'Sport', quality: 'HD' },
        { name: '|USA| UFC 24/7', category: 'Sport', quality: 'HD' },
      ]
    },
    {
      id: 'usa-4k',
      name: '##### |US| ULTRA HD (4K) #####',
      count: 85,
      channels: [
        { name: '|US| TNT UHD', category: 'General', quality: '4K' },
        { name: '|US| ABC NEWS HD (EAST) UHD', category: 'News', quality: '4K' },
        { name: '|US| FOX NEWS CHANNEL HD UHD', category: 'News', quality: '4K' },
        { name: '|US| CNBC UHD', category: 'News', quality: '4K' },
        { name: '|US| BLOOMBERG UHD', category: 'News', quality: '4K' },
        { name: '|US| HBO (EAST) UHD', category: 'Movies', quality: '4K' },
        { name: '|US| NBA TV UHD', category: 'Sport', quality: '4K' },
      ]
    }
  ],
  '247': [
    {
      id: 'loop-247',
      name: '⏱️ 24/7 SHOW LOOPS',
      count: 150,
      channels: [
        { name: '24/7 BREAKING BAD', category: 'Boucle de Séries', quality: 'FHD' },
        { name: '24/7 FRIENDS', category: 'Boucle de Séries', quality: 'FHD' },
        { name: '24/7 THE SIMPSONS', category: 'Boucle d\'Animation', quality: 'HD' },
        { name: '24/7 SPONGEBOB', category: 'Boucle pour Enfants', quality: 'HD' },
      ]
    }
  ],
  'MUSIC': [
    {
      id: 'music-global',
      name: '##### 🎵 MUSIC WORLDWIDE #####',
      count: 40,
      channels: [
        { name: 'MTV HITS HD', category: 'Music', quality: 'HD' },
        { name: 'MTV LIVE HD', category: 'Music', quality: 'HD' },
        { name: 'MTV 90S', category: 'Music', quality: 'SD' },
        { name: 'MTV 00S', category: 'Music', quality: 'SD' },
        { name: 'VH1 CLASSIC', category: 'Music', quality: 'SD' },
        { name: 'TRACE URBAN HD', category: 'Music', quality: 'HD' },
        { name: 'KERRANG! TV', category: 'Music', quality: 'SD' },
        { name: 'CLUB MTV', category: 'Music', quality: 'SD' },
      ]
    }
  ]
};

const countryLabels: Record<string, string> = {
  'FR': 'FRANCE 🇫🇷',
  'CH': 'SUISSE 🇨🇭',
  'BE': 'BELGIQUE 🇧🇪',
  'DE': 'ALLEMAGNE 🇩🇪',
  'UK': 'ROYAUME-UNI 🇬🇧',
  'IT': 'ITALIE 🇮🇹',
  'ES': 'ESPAGNE 🇪🇸',
  'AT': 'AUTRICHE 🇦🇹',
  'NL': 'PAYS-BAS 🇳🇱',
  'PT': 'PORTUGAL 🇵🇹',
  'TR': 'TURQUIE 🇹🇷',
  'AR': 'ARABE 🇦🇪',
  'USA': 'USA 🇺🇸',
  '247': 'LOOP 24/7',
  'MUSIC': 'MUSIQUE 🎵'
};

const getChannelDetails = (channel: Channel) => {
  const isSport = channel.category.toLowerCase().includes('sport') || channel.name.toLowerCase().includes('sport') || channel.name.toLowerCase().includes('dazn') || channel.name.toLowerCase().includes('sky sport') || channel.name.toLowerCase().includes('rmc');
  const isCinema = channel.category.toLowerCase().includes('cinema') || channel.name.toLowerCase().includes('sky cinema') || channel.name.toLowerCase().includes('hbo') || channel.name.toLowerCase().includes('canal+');
  
  let description = `Regardez ${channel.name} en haute définition. Le meilleur de ${channel.category} est disponible 24/7 avec votre abonnement IPTV.`;
  let epg = [
    "18:00 - Programme actuel",
    "19:30 - Journal du soir",
    "20:30 - Film du soir",
    "22:45 - Programme de nuit"
  ];

  if (isSport) {
    description = `Suivez tous les événements en direct sur ${channel.name}. Football, Formule 1, MotoGP et plus encore avec la stabilité de la technologie Anti-Freeze.`;
    epg = [
      "17:30 - Avant-match en direct",
      "18:45 - Événement en direct",
      "21:00 - Analyses & Highlights",
      "22:30 - Résumé du jour"
    ];
  } else if (isCinema) {
    description = `Les plus grands succès du cinéma mondial sur ${channel.name}. Premières et grands classiques en qualité 4K UHD et HD.`;
    epg = [
      "16:45 - Film d'action",
      "19:00 - Comédie d'auteur",
      "21:15 - Première mondiale",
      "23:30 - Thriller nocturne"
    ];
  }

  return { description, epg };
};

interface ChannelsPageProps {
  onNavigate: (view: any, id?: string) => void;
}

const ChannelsPage: React.FC<ChannelsPageProps> = ({ onNavigate }) => {
  const [catSearch, setCatSearch] = useState('');
  const [chanSearch, setChanSearch] = useState('');
  const [selectedCatId, setSelectedCatId] = useState<string>('fr-general');
  const [selectedCountry, setSelectedCountry] = useState('FR');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [visibleCount, setVisibleCount] = useState(20);
  
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Liste des chaînes IPTV 2026",
    "description": "Liste exhaustive de plus de 25 000 chaînes IPTV, y compris beIN Sports, Canal+ et programmes internationaux en 4K.",
    "brand": {
      "@type": "Brand",
      "name": "Abonnement Smarter Pro"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Accueil",
        "item": "https://abonnementsmarterpro.fr/abonnement-iptv"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Liste des chaînes",
        "item": "https://abonnementsmarterpro.fr/liste-des-chaines"
      }
    ]
  };

  const chanListRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const countries = Object.keys(rawData);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowCountryDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCategories = useMemo(() => {
    return (rawData[selectedCountry] || []).filter(cat => 
      cat.name.toLowerCase().includes(catSearch.toLowerCase())
    );
  }, [selectedCountry, catSearch]);

  const activeCategory = useMemo(() => {
    return (rawData[selectedCountry] || []).find(cat => cat.id === selectedCatId) || (rawData[selectedCountry] ? rawData[selectedCountry][0] : null);
  }, [selectedCountry, selectedCatId]);

  const filteredChannels = useMemo(() => {
    if (!activeCategory) return [];
    return activeCategory.channels.filter(chan => 
      chan.name.toLowerCase().includes(chanSearch.toLowerCase())
    );
  }, [activeCategory, chanSearch]);

  const displayedChannels = useMemo(() => {
    return filteredChannels.slice(0, visibleCount);
  }, [filteredChannels, visibleCount]);

  useEffect(() => {
    if (rawData[selectedCountry] && rawData[selectedCountry].length > 0) {
      setSelectedCatId(rawData[selectedCountry][0].id);
    }
    setVisibleCount(20);
  }, [selectedCountry]);

  useEffect(() => {
    setVisibleCount(20);
  }, [selectedCatId, chanSearch]);

  const handleCopy = (name: string) => {
    navigator.clipboard.writeText(name).then(() => {
      setCopyFeedback(name);
      setTimeout(() => setCopyFeedback(null), 2000);
    });
  };

  const handleQuickCategory = (id: string) => {
    // Find which country has this category
    for (const country in rawData) {
      if (rawData[country].some(cat => cat.id === id)) {
        setSelectedCountry(country);
        setSelectedCatId(id);
        break;
      }
    }
    
    if (chanListRef.current) {
      chanListRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetFilters = () => {
    setCatSearch('');
    setChanSearch('');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] pb-24 px-4 md:px-6">
      <Schema data={productSchema} />
      <Schema data={breadcrumbSchema} />
      {/* Search Header */}
      <div className="max-w-7xl mx-auto pt-16 pb-12 text-center animate-fade-in">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
          Liste des chaînes <span className="text-gold italic">Abonnement</span> 2026
        </h1>
        <p className="text-[#B3B3B3] text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Découvrez notre vaste bibliothèque incluse dans chaque <span className="text-white font-bold">abonnement IPTV</span>. Avec plus de <span className="text-white font-bold">19 000 chaînes TV</span> et <span className="text-white font-bold">90 000 contenus VOD</span>, nous offrons la meilleure sélection pour l'<span className="text-gold font-bold">IPTV en France</span>.
        </p>
      </div>

      {/* Country Selector Dropdown */}
      <div className="max-w-7xl mx-auto mb-8 sticky top-20 z-40">
        <div className="relative max-w-xs mx-auto" ref={dropdownRef}>
          <button
            onClick={() => setShowCountryDropdown(!showCountryDropdown)}
            aria-haspopup="listbox"
            aria-expanded={showCountryDropdown}
            aria-controls="country-listbox"
            aria-label="Choisir le pays"
            className="w-full bg-[#0F0F0F] border border-white/10 px-6 py-4 rounded-2xl flex items-center justify-between text-white hover:border-gold/50 transition-all shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-center space-x-3">
              <span className="text-gold text-lg">{countryLabels[selectedCountry].split(' ').pop()}</span>
              <span className="text-xs font-black uppercase tracking-widest">{countryLabels[selectedCountry].replace(/[^\w\s]/g, '').trim()}</span>
            </div>
            <svg className={`w-5 h-5 text-gold transition-transform duration-300 ${showCountryDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <AnimatePresence>
            {showCountryDropdown && (
              <motion.div
                id="country-listbox"
                role="listbox"
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full left-0 right-0 mt-2 bg-[#0F0F0F] border border-white/10 rounded-2xl overflow-hidden shadow-3xl z-50 max-h-[400px] overflow-y-auto custom-scrollbar"
              >
                <div className="p-2 grid grid-cols-1 gap-1">
                  {countries.map(country => (
                    <button
                      key={country}
                      role="option"
                      aria-selected={selectedCountry === country}
                      onClick={() => {
                        setSelectedCountry(country);
                        setShowCountryDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all ${
                        selectedCountry === country 
                          ? 'bg-gold text-black' 
                          : 'text-white/60 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">{countryLabels[country]}</span>
                      {selectedCountry === country && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Quick Access Chips */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-wrap gap-2 justify-center opacity-70 hover:opacity-100 transition-opacity">
        <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest w-full text-center mb-2">Accès rapide</p>
        <button onClick={() => handleQuickCategory('fr-sport')} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-white/60 hover:text-gold hover:border-gold/30 transition-all">⚽ Sport HD</button>
        <button onClick={() => handleQuickCategory('fr-premium')} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-white/60 hover:text-gold hover:border-gold/30 transition-all">🎬 Canal+ & Premium</button>
        <button onClick={() => handleQuickCategory('it-4k')} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-white/60 hover:text-gold hover:border-gold/30 transition-all">💎 HEVC 4K</button>
        <button onClick={() => handleQuickCategory('it-kids')} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-white/60 hover:text-gold hover:border-gold/30 transition-all">👶 Enfants</button>
        <button onClick={() => handleQuickCategory('it-doc')} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-white/60 hover:text-gold hover:border-gold/30 transition-all">🌍 Documentaires</button>
        <button onClick={() => handleQuickCategory('music-global')} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-white/60 hover:text-gold hover:border-gold/30 transition-all">🎵 Musique</button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Categories Column */}
        <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-48">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Rechercher une catégorie..." 
              aria-label="Rechercher une catégorie"
              className="w-full bg-[#0F0F0F] border border-white/10 rounded-2xl py-4 px-12 text-sm text-white focus:outline-none focus:border-gold/50 transition-all shadow-inner"
              value={catSearch}
              onChange={(e) => setCatSearch(e.target.value)}
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-gold transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {catSearch && (
               <button onClick={() => setCatSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
            )}
          </div>

          <div className="bg-[#0F0F0F] border border-white/5 rounded-[32px] overflow-hidden max-h-[600px] flex flex-col shadow-2xl transition-all hover:border-white/10">
            <div className="overflow-y-auto custom-scrollbar">
              <div className="w-full text-left p-6 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                <span className="text-gold text-[10px] font-black tracking-[0.2em] uppercase">Tous les packs</span>
                <span className="text-[10px] text-white/20 font-mono">{filteredCategories.length} Trouvés</span>
              </div>
              
              {filteredCategories.length > 0 ? filteredCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCatId(cat.id)}
                  className={`w-full text-left p-6 flex items-center justify-between border-b border-white/5 transition-all hover:bg-white/5 group ${
                    selectedCatId === cat.id ? 'bg-gold/5 border-l-4 border-l-gold' : 'border-l-4 border-l-transparent'
                  }`}
                >
                  <span className={`text-[11px] font-bold tracking-tight uppercase transition-colors ${selectedCatId === cat.id ? 'text-gold' : 'text-white/60 group-hover:text-white'}`}>
                    {cat.name.replace(/#/g, '').trim()}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] text-white/20 font-mono font-bold group-hover:text-gold/50 transition-colors">{cat.count}</span>
                    <svg className={`w-3 h-3 transition-transform ${selectedCatId === cat.id ? 'text-gold translate-x-1' : 'text-white/10 group-hover:translate-x-1'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                  </div>
                </button>
              )) : (
                <div className="p-12 text-center space-y-4">
                   <p className="text-white/20 text-xs font-bold uppercase tracking-widest">Aucune correspondance</p>
                   <button onClick={resetFilters} className="text-gold text-[10px] font-black uppercase underline underline-offset-4">Réinitialiser les filtres</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Channels Column */}
        <div className="lg:col-span-8 space-y-4" ref={chanListRef}>
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Rechercher une chaîne spécifique (ex: Canal+)..." 
              aria-label="Rechercher une chaîne spécifique"
              className="w-full bg-[#0F0F0F] border border-white/10 rounded-2xl py-4 px-12 text-sm text-white focus:outline-none focus:border-gold/50 transition-all shadow-inner"
              value={chanSearch}
              onChange={(e) => setChanSearch(e.target.value)}
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-gold transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
             {chanSearch && (
               <button onClick={() => setChanSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
            )}
          </div>

          <div className="bg-[#0F0F0F] border border-white/5 rounded-[32px] overflow-hidden min-h-[500px] shadow-2xl flex flex-col hover:border-white/10 transition-colors">
            <div className="overflow-y-auto custom-scrollbar p-6 space-y-3 max-h-[700px]">
              {displayedChannels.length > 0 ? (
                <>
                  {displayedChannels.map((chan, idx) => (
                    <div 
                      key={idx}
                      className="group bg-[#0B0B0B] border border-white/5 p-5 rounded-2xl flex items-center space-x-4 hover:border-gold/30 hover:bg-white/[0.02] transition-all cursor-pointer relative"
                      onClick={() => setSelectedChannel(chan)}
                    >
                      {/* Copy Feedback Tooltip */}
                      <AnimatePresence>
                        {copyFeedback === chan.name && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: -40 }}
                            exit={{ opacity: 0, y: -50 }}
                            className="absolute top-0 right-4 bg-gold text-black text-[10px] font-black px-3 py-1 rounded-full shadow-2xl z-30 whitespace-nowrap"
                          >
                            Nom copié !
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex-shrink-0 w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center text-white/30 group-hover:bg-gold group-hover:text-black transition-all shadow-lg">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-white font-bold text-base tracking-tight group-hover:text-gold transition-colors">{chan.name}</h4>
                        <div className="flex items-center space-x-3 mt-1.5">
                          <p className="text-[10px] text-white/20 uppercase tracking-widest font-black">{chan.category}</p>
                          <span className="w-1 h-1 bg-white/10 rounded-full"></span>
                          <span className="text-[10px] text-white/40 italic">Cliquez pour les détails</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 flex-shrink-0">
                        {chan.popular && (
                          <span className="text-[8px] font-black bg-gold text-black px-2 py-0.5 rounded-sm uppercase tracking-tighter animate-pulse">
                            POPULAIRE
                          </span>
                        )}
                        <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm ${
                          chan.quality === '4K' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 
                          chan.quality === 'FHD' ? 'bg-gold/10 text-gold border border-gold/20' : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                        }`}>
                          {chan.quality}
                        </span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleCopy(chan.name); }}
                          className="p-2 text-white/20 hover:text-gold transition-colors"
                          title="Copier le nom"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}

                  {filteredChannels.length > visibleCount && (
                    <div className="pt-6 pb-2 text-center">
                      <button 
                        onClick={() => setVisibleCount(prev => prev + 20)}
                        className="px-8 py-3 bg-white/5 border border-white/10 text-white/60 hover:text-gold hover:border-gold/30 text-[10px] font-black uppercase tracking-widest rounded-full transition-all"
                      >
                        Charger plus de chaînes ({filteredChannels.length - visibleCount} restantes)
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="py-32 text-center space-y-6">
                  <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto text-white/5 animate-pulse">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-white font-serif font-bold text-2xl">Aucune chaîne trouvée</h3>
                    <p className="text-[#B3B3B3] text-sm max-w-xs mx-auto">Affinez votre recherche ou choisissez une autre catégorie.</p>
                  </div>
                  <button 
                    onClick={resetFilters}
                    className="px-10 py-4 bg-gold text-black font-black uppercase tracking-widest text-[10px] rounded-full gold-glow transition-all"
                  >
                    Réinitialiser la recherche
                  </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Scroll to Top Hint */}
          <p className="text-center text-[10px] text-white/20 font-bold uppercase tracking-[0.3em] pt-4">
            Défilez pour voir plus
          </p>
        </div>
      </div>

      {/* Aesthetic CTA Section */}
      <div className="max-w-5xl mx-auto mt-24 relative animate-fade-in">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="relative bg-gradient-to-br from-[#0F0F0F] to-transparent border border-gold/20 p-12 md:p-16 rounded-[48px] text-center space-y-10 shadow-3xl">
          <div className="inline-flex items-center space-x-3 bg-gold/10 px-6 py-2 rounded-full border border-gold/20">
            <span className="w-2 h-2 bg-gold rounded-full animate-ping"></span>
            <span className="text-gold text-[10px] font-black uppercase tracking-[0.2em]">Liste des chaînes mise à jour 2026</span>
          </div>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
            Profitez-en partout. <br /> <span className="text-gold italic underline decoration-gold/20 underline-offset-8">Toujours</span> disponible.
          </h3>
          <p className="text-[#B3B3B3] text-lg max-w-2xl mx-auto leading-relaxed">
            Accédez dès maintenant à notre bibliothèque complète, incluant Canal+, BeIN Sports, RMC Sport et les derniers films en 4K. Notre <a href="/preise" onClick={(e) => { e.preventDefault(); onNavigate('preise'); }} className="text-white hover:text-gold underline">abonnement IPTV</a> garantit une activation immédiate sur tous vos appareils.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
             <button 
              onClick={() => onNavigate('preise')}
              className="w-full sm:w-auto px-16 py-6 bg-gold text-black font-black uppercase tracking-[0.3em] text-[10px] rounded-full gold-glow shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Afficher les tarifs
            </button>
            <a 
              href="https://api.whatsapp.com/send/?phone=212764394869&text=Demande%20de%20test%20gratuit"
              target="_blank"
              className="w-full sm:w-auto px-16 py-6 border border-white/20 text-white font-black uppercase tracking-[0.3em] text-[10px] rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-300 backdrop-blur-sm"
            >
              Test gratuit de 2 heures
            </a>
          </div>
        </div>
      </div>

      {/* Channel Detail Modal */}
      <AnimatePresence>
        {selectedChannel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedChannel(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-[#0F0F0F] border border-gold/20 w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with Close Button */}
              <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                <div>
                  <span className="text-gold text-[10px] font-black uppercase tracking-[0.2em] mb-1 block">Détails de la chaîne</span>
                  <h2 className="text-2xl font-serif font-bold text-white">{selectedChannel.name}</h2>
                </div>
                <button 
                  onClick={() => setSelectedChannel(null)}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Body */}
              <div className="p-8 space-y-8">
                <div className="space-y-3">
                  <h3 className="text-white font-bold text-sm uppercase tracking-widest flex items-center">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full mr-2"></span>
                    Description
                  </h3>
                  <p className="text-[#B3B3B3] text-sm leading-relaxed">
                    {getChannelDetails(selectedChannel).description}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-white font-bold text-sm uppercase tracking-widest flex items-center">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full mr-2"></span>
                    TV-Guide (EPG)
                  </h3>
                  <div className="space-y-3">
                    {getChannelDetails(selectedChannel).epg.map((item, i) => (
                      <div key={i} className="flex items-center space-x-4 p-3 bg-white/5 rounded-xl border border-white/5">
                        <span className="text-gold font-mono text-xs font-bold">{item.split(' - ')[0]}</span>
                        <span className="text-white/80 text-sm font-medium">{item.split(' - ')[1]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] text-white/30 uppercase font-black tracking-widest">Qualité :</span>
                    <span className="text-gold text-[10px] font-black uppercase tracking-widest">{selectedChannel.quality}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] text-white/30 uppercase font-black tracking-widest">Catégorie :</span>
                    <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">{selectedChannel.category}</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 bg-white/[0.02] border-t border-white/5 text-center">
                <button 
                  onClick={() => setSelectedChannel(null)}
                  className="px-12 py-4 bg-gold text-black font-black uppercase tracking-widest text-[10px] rounded-full gold-glow transition-all"
                >
                  Fermer les détails
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChannelsPage;
