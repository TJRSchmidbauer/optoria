/* SPDX-License-Identifier: Apache-2.0. Optoria original teaching prompts, AI-assisted. Draft; review required. */
export const tasks = [
  {
    "id": "mirror",
    "scene": "periscope",
    "de": {
      "title": "Reflexion am Spiegel",
      "prediction": "Welchen Zusammenhang erwartest du zwischen Einfalls- und Reflexionswinkel?",
      "activity": "Verändere die Richtung des einfallenden Strahls. Vergleiche die Winkel zum Lot.",
      "hint": "Das Lot steht senkrecht auf der Spiegeloberfläche.",
      "solution": "Einfallswinkel und Reflexionswinkel sind gleich groß."
    },
    "en": {
      "title": "Reflection at a mirror",
      "prediction": "What relationship do you expect between incidence and reflection angles?",
      "activity": "Change the incident ray direction. Compare the angles relative to the normal.",
      "hint": "The normal is perpendicular to the mirror surface.",
      "solution": "The incidence and reflection angles are equal."
    }
  },
  {
    "id": "refraction",
    "scene": "reflect",
    "de": {
      "title": "Brechung",
      "prediction": "Wird Licht beim Übergang von Luft in Glas zum Lot oder vom Lot weg gebrochen?",
      "activity": "Untersuche einen schrägen Einfall auf die Grenzfläche.",
      "hint": "Vergleiche die Brechungsindizes der Medien.",
      "solution": "Beim Übergang in ein Medium mit höherem Brechungsindex wird der Strahl zum Lot gebrochen."
    },
    "en": {
      "title": "Refraction",
      "prediction": "Is light bent towards or away from the normal when entering glass from air?",
      "activity": "Investigate oblique incidence at the interface.",
      "hint": "Compare the refractive indices.",
      "solution": "When entering a medium of higher refractive index, the ray bends towards the normal."
    }
  },
  {
    "id": "tir",
    "scene": "internal-reflection",
    "de": {
      "title": "Totalreflexion",
      "prediction": "Unter welchen Bedingungen kann Totalreflexion auftreten?",
      "activity": "Verändere den Einfallswinkel und beobachte den gebrochenen Strahl.",
      "hint": "Betrachte den Übergang vom höheren zum niedrigeren Brechungsindex.",
      "solution": "Totalreflexion tritt beim Übergang zum niedrigeren Brechungsindex oberhalb des Grenzwinkels auf."
    },
    "en": {
      "title": "Total internal reflection",
      "prediction": "Under which conditions can total internal reflection occur?",
      "activity": "Change the angle of incidence and observe the refracted ray.",
      "hint": "Consider the transition from higher to lower refractive index.",
      "solution": "Total internal reflection occurs towards a lower refractive index above the critical angle."
    }
  },
  {
    "id": "lens",
    "scene": "convex-lens",
    "de": {
      "title": "Sammellinse",
      "prediction": "Was geschieht mit achsenparallelen Strahlen?",
      "activity": "Beobachte den Strahlengang hinter der Linse. Untersuche den Einfluss der Linsenform.",
      "hint": "Suche einen gemeinsamen Schnittpunkt nahe der optischen Achse.",
      "solution": "Paraxiale achsenparallele Strahlen werden nahe dem bildseitigen Brennpunkt gebündelt."
    },
    "en": {
      "title": "Converging lens",
      "prediction": "What happens to rays parallel to the optical axis?",
      "activity": "Observe the rays behind the lens. Investigate the effect of lens shape.",
      "hint": "Look for a common intersection near the optical axis.",
      "solution": "Paraxial rays parallel to the axis converge near the image-side focal point."
    }
  },
  {
    "id": "image",
    "scene": "lens-images",
    "de": {
      "title": "Bildentstehung",
      "prediction": "Wie verändert sich das Bild bei einer Änderung der Gegenstandsweite?",
      "activity": "Verschiebe den Gegenstand und vergleiche Bildlage, Orientierung und Größe.",
      "hint": "Unterscheide Gegenstandsweiten oberhalb und unterhalb der Brennweite.",
      "solution": "Bei einer idealen Sammellinse entsteht für g > f ein reelles umgekehrtes Bild, für g < f ein virtuelles aufrechtes vergrößertes Bild."
    },
    "en": {
      "title": "Image formation",
      "prediction": "How does changing object distance affect the image?",
      "activity": "Move the object and compare image location, orientation and size.",
      "hint": "Distinguish object distances greater and smaller than the focal length.",
      "solution": "For an ideal converging lens, g > f gives a real inverted image; g < f gives a virtual upright magnified image."
    }
  },
  {
    "id": "diverge",
    "scene": "concave-lens",
    "de": {
      "title": "Zerstreuungslinse",
      "prediction": "Wo scheinen die austretenden Strahlen ihren Ursprung zu haben?",
      "activity": "Verfolge die austretenden Strahlen und ihre rückwärtigen Verlängerungen.",
      "hint": "Die Verlängerungen sind keine realen Lichtstrahlen.",
      "solution": "Achsparallele Strahlen scheinen bei einer idealen Zerstreuungslinse vom gegenstandsseitigen Brennpunkt auszugehen."
    },
    "en": {
      "title": "Diverging lens",
      "prediction": "Where do the outgoing rays appear to originate?",
      "activity": "Trace the outgoing rays and their backward extensions.",
      "hint": "The extensions are not actual light rays.",
      "solution": "Parallel rays appear to originate at the object-side focal point of an ideal diverging lens."
    }
  },
  {
    "id": "camera",
    "scene": "camera-obscura",
    "de": {
      "title": "Lochkamera",
      "prediction": "Welche Orientierung erwartest du auf dem Schirm?",
      "activity": "Verfolge Licht von verschiedenen Gegenstandspunkten durch die Öffnung.",
      "hint": "Licht breitet sich im homogenen Medium geradlinig aus.",
      "solution": "Die Strahlen kreuzen sich an der Öffnung; das Bild ist umgekehrt."
    },
    "en": {
      "title": "Pinhole camera",
      "prediction": "What image orientation do you expect on the screen?",
      "activity": "Trace light from different object points through the aperture.",
      "hint": "Light travels in straight lines in a homogeneous medium.",
      "solution": "Rays cross at the aperture, producing an inverted image."
    }
  },
  {
    "id": "color",
    "scene": "chromatic-dispersion",
    "de": {
      "title": "Dispersion",
      "prediction": "Warum trennen sich die Farben im Prisma?",
      "activity": "Vergleiche die Richtungen der unterschiedlich gefärbten Strahlen.",
      "hint": "Der Brechungsindex kann von der Wellenlänge abhängen.",
      "solution": "Bei normaler Dispersion wird kurzwelliges Licht stärker gebrochen als langwelliges."
    },
    "en": {
      "title": "Dispersion",
      "prediction": "Why do colours separate in a prism?",
      "activity": "Compare the directions of differently coloured rays.",
      "hint": "Refractive index can depend on wavelength.",
      "solution": "With normal dispersion, shorter wavelengths are refracted more strongly than longer wavelengths."
    }
  }
];
