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
    },
    "level": 1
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
    },
    "level": 1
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
    },
    "level": 1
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
    },
    "level": 1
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
    },
    "level": 1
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
    },
    "level": 1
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
    },
    "level": 1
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
    },
    "level": 1
  },
  {
    "id": "periscope",
    "scene": "periscope",
    "level": 2,
    "de": {
      "title": "Zwei Spiegel",
      "prediction": "Wie ändert sich die Richtung nach zwei Reflexionen an parallelen Spiegeln?",
      "activity": "Verfolge einen Strahl durch das Periskop und vergleiche Anfangs- und Endrichtung.",
      "hint": "Betrachte beide Reflexionen getrennt.",
      "solution": "Bei parallelen Spiegeln ist die Endrichtung parallel zur Anfangsrichtung."
    },
    "en": {
      "title": "Two mirrors",
      "prediction": "How does direction change after two reflections at parallel mirrors?",
      "activity": "Trace a ray through the periscope and compare its initial and final direction.",
      "hint": "Consider the two reflections separately.",
      "solution": "With parallel mirrors the final direction is parallel to the initial direction."
    }
  },
  {
    "id": "diffuse",
    "scene": "specular-and-diffuse-reflection",
    "level": 1,
    "de": {
      "title": "Raue Oberflächen",
      "prediction": "Wie unterscheidet sich die Reflexion an glatten und rauen Flächen?",
      "activity": "Vergleiche die austretenden Strahlen der beiden Flächen.",
      "hint": "Das Reflexionsgesetz gilt lokal auch an rauen Flächen.",
      "solution": "Unterschiedliche lokale Oberflächennormalen führen zu unterschiedlichen Reflexionsrichtungen."
    },
    "en": {
      "title": "Rough surfaces",
      "prediction": "How does reflection differ between smooth and rough surfaces?",
      "activity": "Compare outgoing rays at the two surfaces.",
      "hint": "The law of reflection also applies locally on rough surfaces.",
      "solution": "Different local surface normals produce different reflection directions."
    }
  },
  {
    "id": "depth",
    "scene": "apparent-depth",
    "level": 2,
    "de": {
      "title": "Scheinbare Tiefe",
      "prediction": "Erscheint ein Gegenstand unter Wasser näher oder weiter entfernt?",
      "activity": "Verfolge die gebrochenen Strahlen und verlängere sie rückwärts.",
      "hint": "Das Auge ordnet Licht einer geradlinigen Ausbreitung zu.",
      "solution": "Bei Betrachtung aus Luft erscheint der Gegenstand unter Wasser näher an der Oberfläche."
    },
    "en": {
      "title": "Apparent depth",
      "prediction": "Does a submerged object appear closer or farther away?",
      "activity": "Trace the refracted rays and extend them backwards.",
      "hint": "The eye interprets light as travelling in straight lines.",
      "solution": "Viewed from air, the submerged object appears closer to the surface."
    }
  },
  {
    "id": "pencil",
    "scene": "bended-pencil",
    "level": 1,
    "de": {
      "title": "Geknickter Stift",
      "prediction": "Ist der Stift tatsächlich geknickt?",
      "activity": "Vergleiche den tatsächlichen Gegenstand mit seinem scheinbaren Bild.",
      "hint": "An der Wasseroberfläche ändert sich die Strahlrichtung.",
      "solution": "Brechung verändert die scheinbare Lage des eingetauchten Teils."
    },
    "en": {
      "title": "Bent pencil",
      "prediction": "Is the pencil actually bent?",
      "activity": "Compare the actual object with its apparent image.",
      "hint": "Ray direction changes at the water surface.",
      "solution": "Refraction changes the apparent position of the submerged part."
    }
  },
  {
    "id": "prism",
    "scene": "prisms",
    "level": 2,
    "de": {
      "title": "Prisma",
      "prediction": "An wie vielen Grenzflächen wird ein hindurchtretender Strahl gebrochen?",
      "activity": "Verfolge einen Strahl beim Eintritt und Austritt eines Prismas.",
      "hint": "Unterscheide Eintritt und Austritt.",
      "solution": "Ein durch beide Grenzflächen tretender Strahl wird dort bei schrägem Einfall jeweils gebrochen."
    },
    "en": {
      "title": "Prism",
      "prediction": "At how many interfaces is a transmitted ray refracted?",
      "activity": "Trace a ray entering and leaving a prism.",
      "hint": "Distinguish entry and exit.",
      "solution": "A ray crossing both interfaces at oblique incidence is refracted at each."
    }
  },
  {
    "id": "virtual",
    "scene": "virtual-image-formation",
    "level": 2,
    "de": {
      "title": "Virtuelles Bild",
      "prediction": "Kann ein virtuelles Bild unmittelbar auf einem Schirm aufgefangen werden?",
      "activity": "Vergleiche reale Strahlen und rückwärtige Verlängerungen.",
      "hint": "Am scheinbaren Bildort laufen die realen Strahlen nicht zusammen.",
      "solution": "Nein, ein virtuelles Bild kann ohne weitere Optik nicht direkt auf einem Schirm aufgefangen werden."
    },
    "en": {
      "title": "Virtual image",
      "prediction": "Can a virtual image be projected directly onto a screen?",
      "activity": "Compare actual rays with their backward extensions.",
      "hint": "Actual rays do not converge at the apparent image position.",
      "solution": "No, a virtual image cannot be projected directly onto a screen without additional optics."
    }
  },
  {
    "id": "eye",
    "scene": "optics-of-human-eye",
    "level": 2,
    "de": {
      "title": "Auge und Netzhaut",
      "prediction": "Wo muss ein scharfes Bild im Auge entstehen?",
      "activity": "Untersuche die Lage des Strahlenbündels relativ zur Netzhaut.",
      "hint": "Die Netzhaut ist die lichtempfindliche Fläche.",
      "solution": "Die optischen Medien des Auges müssen Licht vom Gegenstand auf der Netzhaut bündeln."
    },
    "en": {
      "title": "Eye and retina",
      "prediction": "Where must a sharp image form in the eye?",
      "activity": "Investigate the ray bundle relative to the retina.",
      "hint": "The retina is the light-sensitive surface.",
      "solution": "The optical media of the eye must focus light from the object onto the retina."
    }
  },
  {
    "id": "telescope",
    "scene": "keplerian-telescope",
    "level": 3,
    "de": {
      "title": "Kepler-Fernrohr",
      "prediction": "Welche Aufgabe haben die beiden Sammellinsen?",
      "activity": "Verfolge die Strahlen durch Objektiv und Okular.",
      "hint": "Das Objektiv erzeugt zunächst ein Zwischenbild.",
      "solution": "Das Okular dient als Lupe für das reelle Zwischenbild des Objektivs."
    },
    "en": {
      "title": "Keplerian telescope",
      "prediction": "What are the roles of the two converging lenses?",
      "activity": "Trace the rays through objective and eyepiece.",
      "hint": "The objective first forms an intermediate image.",
      "solution": "The eyepiece acts as a magnifier for the real intermediate image formed by the objective."
    }
  },
  {
    "id": "eclipse",
    "scene": "solar-eclipses",
    "level": 1,
    "de": {
      "title": "Sonnenfinsternis",
      "prediction": "Wo muss der Mond stehen, damit eine Sonnenfinsternis entsteht?",
      "activity": "Unterscheide Kern- und Halbschatten auf der Erde.",
      "hint": "Die Sonne ist eine ausgedehnte Lichtquelle.",
      "solution": "Der Mond steht zwischen Sonne und Erde; im Kernschatten ist die Sonne vollständig verdeckt."
    },
    "en": {
      "title": "Solar eclipse",
      "prediction": "Where must the Moon be for a solar eclipse?",
      "activity": "Distinguish umbra and penumbra on Earth.",
      "hint": "The Sun is an extended light source.",
      "solution": "The Moon is between Sun and Earth; in the umbra the Sun is completely obscured."
    }
  },
  {
    "id": "camera2",
    "scene": "the-principle-of-camera-imaging",
    "level": 2,
    "de": {
      "title": "Kamera und Schärfe",
      "prediction": "Was muss bei einer Änderung der Gegenstandsweite angepasst werden?",
      "activity": "Vergleiche die Lage des Bildes mit der Sensorebene.",
      "hint": "Bildweite und Gegenstandsweite hängen zusammen.",
      "solution": "Die Optik muss so fokussiert werden, dass das reelle Bild auf dem Sensor entsteht."
    },
    "en": {
      "title": "Camera and focus",
      "prediction": "What must be adjusted when object distance changes?",
      "activity": "Compare the image position with the sensor plane.",
      "hint": "Image distance and object distance are related.",
      "solution": "The optics must be focused so the real image forms on the sensor."
    }
  }
];
