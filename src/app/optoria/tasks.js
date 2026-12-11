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
    "level": 1,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "reflection",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "level": 1,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "refraction",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "level": 1,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "tir",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "level": 1,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "lens",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "level": 1,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "lens",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "level": 1,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "eye",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "level": 1,
    "curriculum": {
      "grade": 7,
      "scope": "extension",
      "topic": "shadow",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "level": 1,
    "curriculum": {
      "grade": 5,
      "scope": "core",
      "topic": "light",
      "competencies": [
        "E",
        "K"
      ]
    }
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
    },
    "curriculum": {
      "grade": 8,
      "scope": "extension",
      "topic": "reflection",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "curriculum": {
      "grade": 7,
      "scope": "support",
      "topic": "vision",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "curriculum": {
      "grade": 8,
      "scope": "extension",
      "topic": "refraction",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "curriculum": {
      "grade": 8,
      "scope": "support",
      "topic": "refraction",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "curriculum": {
      "grade": 8,
      "scope": "extension",
      "topic": "refraction",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "lens",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "eye",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "curriculum": {
      "grade": 8,
      "scope": "extension",
      "topic": "lens",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "curriculum": {
      "grade": 7,
      "scope": "core",
      "topic": "shadow",
      "competencies": [
        "E",
        "K"
      ]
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
    },
    "curriculum": {
      "grade": 8,
      "scope": "extension",
      "topic": "lens",
      "competencies": [
        "E",
        "K"
      ]
    }
  },
  {
    "id": "straight",
    "scene": "single-ray-demo",
    "level": 1,
    "curriculum": {
      "grade": 7,
      "scope": "core",
      "topic": "vision",
      "competencies": [
        "E",
        "K"
      ]
    },
    "de": {
      "title": "Geradlinige Lichtausbreitung",
      "prediction": "Wie verläuft Licht in gleichförmiger Luft?",
      "activity": "Erzeuge einen einzelnen Strahl und zeichne seinen Weg zwischen zwei Punkten.",
      "hint": "Unterscheide Strahl und Lichtquelle.",
      "solution": "Im homogenen Medium verläuft der Strahl geradlinig."
    },
    "en": {
      "title": "Straight-line propagation",
      "prediction": "How does light travel in uniform air?",
      "activity": "Create one ray and sketch its path between two points.",
      "hint": "Distinguish ray and source.",
      "solution": "In a homogeneous medium a ray travels in a straight line."
    }
  },
  {
    "id": "shadow2",
    "scene": "solar-eclipses",
    "level": 2,
    "curriculum": {
      "grade": 7,
      "scope": "core",
      "topic": "shadow",
      "competencies": [
        "E",
        "K"
      ]
    },
    "de": {
      "title": "Kern- und Halbschatten",
      "prediction": "Warum ist ein Schatten nicht überall gleich dunkel?",
      "activity": "Markiere Bereiche, von denen die Sonne vollständig, teilweise oder gar nicht sichtbar wäre. Skizziere die Randstrahlen.",
      "hint": "Die Lichtquelle ist ausgedehnt.",
      "solution": "Im Kernschatten ist die Lichtquelle vollständig verdeckt, im Halbschatten nur teilweise."
    },
    "en": {
      "title": "Umbra and penumbra",
      "prediction": "Why is a shadow not equally dark everywhere?",
      "activity": "Identify regions from which the Sun would be fully, partly or not visible. Sketch boundary rays.",
      "hint": "The light source is extended.",
      "solution": "The source is fully obscured in the umbra and partly obscured in the penumbra."
    }
  },
  {
    "id": "mirrorimage",
    "scene": "images-formed-by-two-mirrors",
    "level": 2,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "reflection",
      "competencies": [
        "E",
        "K"
      ]
    },
    "de": {
      "title": "Virtuelles Spiegelbild",
      "prediction": "Wo liegt das Bild hinter einem ebenen Spiegel?",
      "activity": "Betrachte zunächst nur eine Reflexion. Zeichne zwei reflektierte Strahlen und verlängere sie rückwärts.",
      "hint": "Vergleiche die senkrechten Abstände zur Spiegelebene.",
      "solution": "Das virtuelle Bild liegt symmetrisch zum Gegenstand hinter der Spiegelebene."
    },
    "en": {
      "title": "Virtual mirror image",
      "prediction": "Where is the image behind a plane mirror?",
      "activity": "Consider one reflection first. Draw two reflected rays and extend them backwards.",
      "hint": "Compare perpendicular distances from the mirror plane.",
      "solution": "The virtual image is symmetric to the object across the mirror plane."
    }
  },
  {
    "id": "lensplan",
    "scene": "lens-images",
    "level": 3,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "lens",
      "competencies": [
        "E",
        "K"
      ]
    },
    "de": {
      "title": "Versuchsplanung zur Bildweite",
      "prediction": "Was passiert mit der Bildweite, wenn die Gegenstandsweite oberhalb der Brennweite größer wird?",
      "activity": "Plane eine Messreihe mit konstant gehaltener Brennweite. Notiere mindestens fünf Paare aus Gegenstands- und Bildweite. Skizziere den Trend und bespreche einen entsprechenden Realversuch.",
      "hint": "Verändere immer nur die Gegenstandsweite.",
      "solution": "Bei fester positiver Brennweite nimmt die Bildweite für g > f mit wachsendem g ab und nähert sich f. Die Simulation ergänzt den Realversuch."
    },
    "en": {
      "title": "Planning an image-distance experiment",
      "prediction": "What happens to image distance as object distance increases above the focal length?",
      "activity": "Plan measurements with constant focal length. Record at least five object/image distance pairs. Sketch the trend and discuss a corresponding physical experiment.",
      "hint": "Change only the object distance.",
      "solution": "For fixed positive focal length and g > f, image distance decreases towards f as g increases. Simulation complements the physical experiment."
    }
  },
  {
    "id": "safety",
    "scene": "convex-lens",
    "level": 2,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "safety",
      "competencies": [
        "E",
        "B",
        "K"
      ]
    },
    "de": {
      "title": "Gefahren einer Sammellinse",
      "prediction": "Warum kann eine Sammellinse in Sonnenlicht gefährlich werden?",
      "activity": "Untersuche ausschließlich in der Simulation, wie parallele Strahlen gebündelt werden. Formuliere zwei Sicherheitsregeln.",
      "hint": "Die Strahlungsenergie wird auf einer kleinen Fläche konzentriert.",
      "solution": "Nicht durch Linsen in die Sonne schauen; Linsen nicht ungeschützt in direktem Sonnenlicht liegen lassen. Die Simulation berechnet keine reale Temperatur."
    },
    "en": {
      "title": "Converging lens hazards",
      "prediction": "Why can a converging lens be dangerous in sunlight?",
      "activity": "Use only the simulation to investigate focusing of parallel rays. Formulate two safety rules.",
      "hint": "Radiant energy is concentrated on a small area.",
      "solution": "Never look at the Sun through lenses; do not leave lenses unprotected in direct sunlight. The simulation does not calculate real temperatures."
    }
  },
  {
    "id": "fiber",
    "scene": "internal-reflection",
    "level": 3,
    "curriculum": {
      "grade": 8,
      "scope": "core",
      "topic": "tir",
      "competencies": [
        "E",
        "B",
        "K"
      ]
    },
    "de": {
      "title": "Lichtleiter in der Technik",
      "prediction": "Warum kann Licht in einem gebogenen Lichtleiter geführt werden?",
      "activity": "Untersuche Totalreflexion an einer Grenzfläche und übertrage das Prinzip auf einen Lichtleiter. Erläutere eine medizinische oder nachrichtentechnische Anwendung.",
      "hint": "Der Kern hat einen höheren Brechungsindex als der Mantel.",
      "solution": "Geeignete Strahlen werden durch Totalreflexion geführt. Lichtleiter übertragen beispielsweise optische Signale; reale Fasern haben Verluste und modale Effekte."
    },
    "en": {
      "title": "Optical fibres in technology",
      "prediction": "Why can light be guided along a curved optical fibre?",
      "activity": "Investigate total internal reflection at an interface and transfer the principle to an optical fibre. Explain a medical or communications application.",
      "hint": "The core has a higher refractive index than the cladding.",
      "solution": "Suitable rays are guided by total internal reflection. Fibres transmit optical signals, for example; real fibres have losses and modal effects."
    }
  },
  {
    "id": "eyemodel",
    "scene": "schematic-eye",
    "level": 3,
    "curriculum": {
      "grade": 12,
      "scope": "core",
      "topic": "eye",
      "competencies": [
        "E",
        "K"
      ]
    },
    "de": {
      "title": "Grenzen des Augenmodells",
      "prediction": "Welche Eigenschaften des Auges kann ein Strahlenmodell nicht erklären?",
      "activity": "Untersuche die Abbildung im Modellauge. Vergleiche die Modellbestandteile mit Hornhaut, Linse und Netzhaut und benenne drei Grenzen.",
      "hint": "Strahlenoptik berücksichtigt keine Beugung oder neuronale Verarbeitung.",
      "solution": "Beugungsbegrenzung, Rezeptordichte und neuronale Bildverarbeitung sind mit einem reinen Strahlenmodell nicht erfassbar."
    },
    "en": {
      "title": "Limits of the eye model",
      "prediction": "Which properties of the eye cannot a ray model explain?",
      "activity": "Investigate imaging in the model eye. Compare model components with cornea, lens and retina and identify three limitations.",
      "hint": "Ray optics does not account for diffraction or neural processing.",
      "solution": "Diffraction limits, receptor density and neural image processing cannot be captured by ray optics alone."
    }
  }
];
