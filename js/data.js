// Forscher-Akademie Sonnenberg — Inhalts-Daten
// Architektur: Jedes Fach/Bereich ist ein Objekt, das pro Tag einen Schlüssel "day1", "day2", ... bekommt.
// So können weitere Tage später einfach ergänzt werden, ohne die App-Struktur zu ändern.

const TOTAL_DAYS = 30;

const ISLANDS = [
  { week: 1, name: "Dschungel-Insel", theme: "Tiere & Pflanzen" },
  { week: 2, name: "Wetterstation-Insel", theme: "Wetter & Jahreszeiten" },
  { week: 3, name: "Körper-Insel", theme: "Körper, Gesundheit, Ernährung" },
  { week: 4, name: "Stadt-Insel", theme: "Berufe, Fahrzeuge, Zusammenleben" },
  { week: 5, name: "Forscher-Insel", theme: "Experimente & Umwelt" },
  { week: 6, name: "Weltkarten-Insel", theme: "Karten, Wiederholung, Abschlussfest" },
];

const MASCOT_TILLY_SVG = `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="55" cy="152" rx="18" ry="12" fill="#fcd9a8" stroke="#c88a4c" stroke-width="3"/>
  <ellipse cx="145" cy="152" rx="18" ry="12" fill="#fcd9a8" stroke="#c88a4c" stroke-width="3"/>
  <ellipse cx="42" cy="112" rx="16" ry="11" fill="#fcd9a8" stroke="#c88a4c" stroke-width="3"/>
  <ellipse cx="158" cy="112" rx="16" ry="11" fill="#fcd9a8" stroke="#c88a4c" stroke-width="3"/>
  <ellipse cx="100" cy="118" rx="72" ry="56" fill="#4ade80" stroke="#15803d" stroke-width="4"/>
  <path d="M100 66 L100 174" stroke="#15803d" stroke-width="3" fill="none"/>
  <path d="M31 118 L169 118" stroke="#15803d" stroke-width="3" fill="none"/>
  <path d="M52 78 L148 158" stroke="#15803d" stroke-width="3" fill="none"/>
  <path d="M148 78 L52 158" stroke="#15803d" stroke-width="3" fill="none"/>
  <circle cx="100" cy="55" r="32" fill="#fde3b6" stroke="#c88a4c" stroke-width="3"/>
  <circle cx="87" cy="48" r="8" fill="#fff"/>
  <circle cx="113" cy="48" r="8" fill="#fff"/>
  <circle cx="88" cy="49" r="4" fill="#1f2937"/>
  <circle cx="114" cy="49" r="4" fill="#1f2937"/>
  <ellipse cx="76" cy="63" rx="6.5" ry="4.5" fill="#fca5a5" opacity="0.7"/>
  <ellipse cx="124" cy="63" rx="6.5" ry="4.5" fill="#fca5a5" opacity="0.7"/>
  <path d="M87 66 Q100 76 113 66" stroke="#7c4a20" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;

const MASCOT_MOMO_SVG = `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <circle cx="45" cy="72" r="25" fill="#8a5a3a"/>
  <circle cx="155" cy="72" r="25" fill="#8a5a3a"/>
  <circle cx="45" cy="72" r="14" fill="#f3d9b1"/>
  <circle cx="155" cy="72" r="14" fill="#f3d9b1"/>
  <circle cx="100" cy="88" r="56" fill="#8a5a3a"/>
  <ellipse cx="100" cy="101" rx="39" ry="35" fill="#f3d9b1"/>
  <circle cx="85" cy="92" r="8.5" fill="#fff"/>
  <circle cx="115" cy="92" r="8.5" fill="#fff"/>
  <circle cx="86" cy="93" r="4.2" fill="#1f2937"/>
  <circle cx="116" cy="93" r="4.2" fill="#1f2937"/>
  <path d="M85 111 Q100 121 115 111" stroke="#5c3a20" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M62 132 Q100 154 138 132 L127 149 Q100 165 73 149 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
</svg>`;

const EXCURSIONS = [
  {
    week: 1, island: "Dschungel-Insel",
    options: [
      { name: "Zoo in eurer Nähe", desc: "Tiger, Affen und Elefanten hautnah erleben — passt perfekt zum Dschungel-Thema der Woche. Gut für beide Altersgruppen. (Tipp für Berlin: Zoo Berlin.)" },
      { name: "Tierpark oder Wildgehege in eurer Region", desc: "Weitläufiges Gelände mit großen Freigehegen, oft ruhiger als ein Zoo — gut geeignet, wenn eure kleinen Kinder viel Platz zum Laufen brauchen. (Tipp für Berlin: Tierpark Friedrichsfelde.)" }
    ]
  }
];

const WELCOME_LETTER_HTML = `
  <div class="letter-wrap">
    <div class="letter-card">
      <div class="letter-seal">🧭</div>
      <div class="letter-mascot letter-mascot-left">${MASCOT_TILLY_SVG}</div>
      <div class="letter-mascot letter-mascot-right">${MASCOT_MOMO_SVG}</div>
      <p class="letter-greeting">Liebes Forscherkind,</p>
      <div class="letter-body">
        <p><strong>wir freuen uns, dich auf der Forscher-Akademie aufzunehmen!</strong></p>
        <p>In den nächsten sechs Wochen wirst du eine echte kleine Forscherin oder ein echter kleiner
        Forscher der <em>Forscher-Akademie Sonnenberg</em>. Du bereist sechs geheimnisvolle Inseln:
        den wilden Dschungel, die stürmische Wetterstation, die spannende Körper-Insel,
        die belebte Stadt-Insel, die knifflige Forscher-Insel und ganz am Ende die
        große Weltkarten-Insel.</p>
        <p>Auf jeder Insel warten neue Abenteuer, Geschichten und Spiele auf dich.
        Tilly die Schildkröte und Momo der Affe begleiten dich dabei und helfen dir,
        wenn es mal knifflig wird.</p>
        <p><strong>Du bist unser Forscherkind</strong>: Du sammelst auf deiner Reise Sterne
        und Sticker. Bei dir zählt vor allem eins — mitmachen und Spaß haben!</p>
        <p>Pack deinen Forscher-Rucksack, denn morgen geht die Reise los.</p>
      </div>
      <p class="letter-signature">Wir freuen uns auf dich! 🧭<br>Deine Forscher-Akademie Sonnenberg</p>
    </div>
  </div>
`;

const SCHEDULE_HTML = `
  <div class="card">
    <h3>🕒 Der Tagesrhythmus</h3>
    <table class="milestone-table">
      <tr><th>Zeit (Richtwert)</th><th>Block</th></tr>
      <tr><td>09:00 – 09:15</td><td>💌 Kurzer Tagesstart (Vorfreude wecken)</td></tr>
      <tr><td>09:15 – 09:30</td><td>1. Bereich (kurze Einheit, 10–15 Min.)</td></tr>
      <tr><td>09:30 – 09:45</td><td>🏃 Bewegungspause</td></tr>
      <tr><td>09:45 – 10:00</td><td>2. Bereich (kurze Einheit, 10–15 Min.)</td></tr>
      <tr><td>10:00 – 10:30</td><td>🎨 Freies Spiel / längere Kreativeinheit</td></tr>
      <tr><td>Nachmittag</td><td>Frei, spielen, ausruhen</td></tr>
      <tr><td>Abends</td><td>🎉 Abschlussritual</td></tr>
    </table>
    <p style="font-size:13.5px;color:#6b7280;margin-top:10px;">
      Die Lerneinheiten sind bewusst kurz (10–15 Minuten), damit dein Kind nicht überfordert wird. Spiel-,
      Bewegungs- und Kreativeinheiten dürfen dafür deutlich länger dauern — dein Kind soll sich vor allem
      wie in den Ferien fühlen. Die Reihenfolge der Bereiche darf je nach Tagesform getauscht werden.
    </p>
  </div>
  <div class="card">
    <h3>🏝️ Die sechs Inseln</h3>
    <table class="milestone-table">
      <tr><th>Woche</th><th>Insel</th><th>Thema</th></tr>
      ${ISLANDS.map(i => `<tr><td>${i.week}</td><td>${i.name}</td><td>${i.theme}</td></tr>`).join("")}
    </table>
  </div>
`;

function trackerGridHtml(activeColor, child) {
  let cells = "";
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const isToday = d === 1;
    const style = isToday ? `style="border-color:${activeColor};color:${activeColor};background:${activeColor}1a;"` : "";
    cells += `<div class="tracker-day" data-child="${child}" data-day="${d}" ${style}>Tag ${d}</div>`;
  }
  return `<div class="tracker-grid">${cells}</div>`;
}

const TRACKER_HTML = `
  <p class="page-subtitle">Tipp: Tippe auf einen Tag, um ihn abzuhaken!</p>
  <div class="card allow-break">
    <h3>🐢 Forscherkind-Sterne-Tracker</h3>
    <p>Kein Testcharakter, kein Punktesystem — jede Teilnahme ist ein Erfolg! Für jeden Kurstag gibt
    es einen Stern oder Sticker zum Aufkleben.</p>
    <p style="font-size:13.5px;color:#6b7280;">Am Ende jeder Woche gibt es ein eigenes kleines Wochendiplom.</p>
    <p class="tracker-live-count" style="font-size:13px;color:#6b7280;">0 von ${TOTAL_DAYS} Tagen abgehakt</p>
    ${trackerGridHtml("#db2777", "lili")}
  </div>
`;

const MATERIALS = {
  day1: {
    toPrint: [
      { item: "Ausmalbild „Tilly die Schildkröte“", note: "Kreativ & Ausmalen — oder direkt am Bildschirm/Tablet zeigen und auf Papier nachmalen lassen." },
      { item: "Tagesdiplom", note: "Für das Abschlussritual am Abend." },
      { item: "Sterne-Tracker-Poster", note: "Nur nötig, falls du lieber ein Poster an die Wand hängen statt digital abzuhaken." }
    ],
    toGet: [
      { item: "Klopapierrolle + braune Farbe oder braunes Papier, Schere, Kleber, Wolle", note: "Für die Bastelidee „Klopapierrollen-Affe“." },
      { item: "Ein großes gesammeltes grünes Blatt, weißes Papier", note: "Alternative Bastelidee „Blätter-Frosch“." },
      { item: "Buntstifte oder Wachsmalstifte", note: "Für das Ausmalbild." },
      { item: "Durchsichtiges Glas, Lebensmittelfarbe (blau oder rot), weiße Blume oder Selleriestängel mit Blättern", note: "Für das Experiment „Wie trinkt eine Blume?“ — morgens ansetzen, abends das Ergebnis anschauen." },
      { item: "Sticker oder kleine Stern-Aufkleber", note: "Für den Sterne-Tracker." },
      { item: "Drucker + Papier", note: "Nur, falls du etwas von der Liste oben tatsächlich ausdrucken möchtest — alles funktioniert auch rein digital." }
    ]
  },
  day2: {
    toPrint: [
      { item: "Ausmalbild „Momo der Affe“", note: "Kreativ & Ausmalen." }
    ],
    toGet: [
      { item: "Gesammelte Blätter oder buntes Papier, Buntstifte", note: "Für die Bastelidee „Blätter-Kunst-Dschungelbild“." },
      { item: "Eine kleine Papiertüte, gelbe/orange Farbe, Wolle", note: "Alternative Bastelidee „Papiertüten-Löwe“." },
      { item: "Große Schüssel Wasser + Alltagsgegenstände (Holzlöffel, Stein, Büroklammer, Korken, Plastiklöffel, Papier)", note: "Für das Experiment „Schwimmt es oder sinkt es?“." }
    ]
  },
  day3: {
    toPrint: [
      { item: "Ausmalbild „Coco der Papagei“", note: "Kreativ & Ausmalen." }
    ],
    toGet: [
      { item: "Papierteller, bunte Papierstreifen oder Fingerfarbe", note: "Für die Bastelidee „Papierteller-Papagei“ oder „Fingerabdruck-Federn“." },
      { item: "Ein Glas Mineralwasser mit viel Kohlensäure, ein paar Rosinen", note: "Für das Experiment „Die tanzenden Rosinen“." },
      { item: "Bauklötze, Perlen oder kleines Spielzeug in 2 Farben", note: "Für das Muster-Spiel." }
    ]
  },
  day4: {
    toPrint: [
      { item: "Ausmalbild „Karl das Krokodil“", note: "Kreativ & Ausmalen." }
    ],
    toGet: [
      { item: "2 Klopapierrollen, grüne + braune/graue Farbe, Schere (Elternteil)", note: "Für „Klopapierrollen-Krokodil“ oder „-Faultier“." },
      { item: "Großes Glas Wasser, Rasierschaum, blaue Lebensmittelfarbe", note: "Für das Experiment „Wolken im Glas“." },
      { item: "Decken, Kissen, Taschenlampe", note: "Für eine gemütliche Kuschelhöhle." }
    ]
  },
  day5: {
    toPrint: [
      { item: "Ausmalbild „Regenbogen über der Dschungel-Insel“", note: "Kreativ & Ausmalen." },
      { item: "Wochendiplom", note: "Für die Feier am Freitagabend." }
    ],
    toGet: [
      { item: "Buntes Papier, Klebstoff, Schere (Elternteil)", note: "Für die Party-Krone." },
      { item: "Flacher Teller, Vollmilch, Lebensmittelfarbe, Spülmittel, Wattestäbchen", note: "Für das Experiment „Milch-Farben-Tanz“." },
      { item: "Kleine Snacks oder Beeren zum Feiern", note: "Für das kleine Dschungel-Fest am Abend." }
    ]
  }
};


const CLOSING_HTML = `
  <div class="card">
    <h3>🌙 Das Abschlussritual (jeden Abend)</h3>
    <ol>
      <li>Eine kurze Geschichte mit Momo und Tilly (siehe den Bereich "Geschichte" für die Tagesgeschichte).</li>
      <li>Erzähl-Runde: Dein Kind beantwortet die Frage "Was war dein Lieblingsmoment heute?"</li>
      <li>Das Tagesdiplom wird ausgehändigt.</li>
    </ol>
  </div>
  <div class="card">
    <h3>🐢 Forscherkind-Tagesdiplom (Vorlage)</h3>
    <p style="font-size:14px;">
    <strong>Urkunde der Forscher-Akademie Sonnenberg</strong><br>
    Hiermit wird bestätigt, dass das Forscherkind <strong>_________________________</strong>
    heute mutig mitgemacht hat.<br>
    Verdiente Sterne heute: ____________________<br>
    Unterschrift der Akademie: ____________________</p>
  </div>
  <div class="card">
    <h3>🏆 Das große Abschlussfest (Ende Woche 6)</h3>
    <p>Am letzten Kurstag, auf der Weltkarten-Insel, blickt dein Kind auf seine ganze
    Reise zurück. Es gibt eine kleine Feier mit dem großen Wochendiplom, der Verleihung aller
    gesammelten Tierabzeichen und einer eigenen "Weltkarte der Forscher-Akademie", auf der es
    einträgt, welche Insel ihm am besten gefallen hat.</p>
    <p style="font-size:13.5px;color:#6b7280;">Die vollständigen Inhalte für Woche 6 werden ergänzt,
    sobald die vorherigen Wochen fertig ausgearbeitet sind.</p>
  </div>
`;

// ============================================================
// LILI — Bereiche
// ============================================================

const LILI = {
  geschichte: {
    color: "var(--color-geschichte)",
    label: "Geschichte",
    days: {
      day1: {
        guide: "Lies deinem Forscherkind heute die Geschichte gemütlich vor, am besten im neuen „Dschungel-Lager“. Betone beim Vorlesen, wie mutig Tilly am Ende ist. Solche gemeinsamen Vorlesemomente bleiben oft ein Leben lang in Erinnerung.",
        activityHtml: `
          <div class="card">
            <h3>📖 Tilly entdeckt die Dschungel-Insel</h3>
            <div class="mascot-row">
              <div class="mascot-icon">${MASCOT_TILLY_SVG}</div>
              <div class="mascot-icon">${MASCOT_MOMO_SVG}</div>
            </div>
            <p>Tilly die Schildkröte watschelte gemütlich am Ufer entlang, als sie plötzlich ein
            lautes Rascheln hörte. Ihr Herz klopfte schnell. "Was, wenn da ein Monster im Dschungel
            wohnt?", dachte sie und zog ihren Kopf ein Stückchen in ihren Panzer.</p>
            <p>Da hüpfte Momo der Affe von einem Ast herunter und lachte fröhlich. "Tilly, komm mit!
            Ich zeige dir die schönste Insel, die ich kenne!" Tilly zitterte ein bisschen.
            "Aber ich habe Angst vor dem, was da drin ist", flüsterte sie.</p>
            <p>Momo setzte sich neben sie. "Weißt du, Mut heißt nicht, gar keine Angst zu haben.
            Mut heißt: Man hat ein kleines bisschen Angst — und geht trotzdem los."</p>
            <p>Tilly dachte kurz nach, atmete tief durch und streckte ihren Kopf wieder heraus.
            "Dann bin ich jetzt mutig!", sagte sie und watschelte los. Im Dschungel wartete keine
            Gefahr, sondern bunte Vögel, freundliche Frösche und duftende Blumen. Tilly und Momo
            hatten von diesem Tag an ganz viele neue Freunde auf der Dschungel-Insel.</p>
          </div>
        `
      },
      day2: {
        guide: "Heute geht es um Teamarbeit: Tilly und Momo finden gemeinsam eine Lösung. Betone das beim Vorlesen ruhig extra – es ist eine schöne kleine Botschaft fürs Leben.",
        activityHtml: `
          <div class="card">
            <h3>📖 Der Wasserfall der geteilten Früchte</h3>
            <div class="mascot-row">
              <div class="mascot-icon">${MASCOT_TILLY_SVG}</div>
              <div class="mascot-icon">${MASCOT_MOMO_SVG}</div>
            </div>
            <p>Am nächsten Tag entdeckten Tilly und Momo einen glitzernden Wasserfall. Direkt daneben
            hing ein Baum voller saftiger, gelber Mangofrüchte — aber ganz oben, viel zu hoch für Momo
            zum Springen.</p>
            <p>Momo sprang und sprang, aber die Frucht blieb außer Reichweite. "Ich schaffe das nicht
            allein", seufzte er. Tilly überlegte kurz. "Ich bin zwar langsam, aber mein Panzer ist stark
            und stabil. Steig auf meinen Rücken!"</p>
            <p>Momo kletterte auf Tillys Panzer, streckte sich — und konnte die Mango endlich pflücken!
            Die beiden teilten die Frucht brüderlich und lachten über den glitzernden Wasserfall.</p>
            <p>"Zusammen schaffen wir mehr als allein", sagte Tilly zufrieden. Und Momo nickte mit vollen
            Backen.</p>
          </div>
        `
      },
      day3: {
        guide: "Ein neuer Freund kommt dazu: der ängstliche Coco. Zeig beim Vorlesen, wie freundlich Tilly und Momo ihm begegnen – Kinder lernen von solchen Vorbildern oft mehr als von jeder Ermahnung.",
        activityHtml: `
          <div class="card">
            <h3>📖 Ein neuer Freund: Coco der Papagei</h3>
            <div class="mascot-row">
              <div class="mascot-icon">${MASCOT_TILLY_SVG}</div>
              <div class="mascot-icon">${MASCOT_MOMO_SVG}</div>
            </div>
            <p>Tilly und Momo hörten ein trauriges Piepen zwischen den Blättern. Dort saß ein bunter
            Papagei namens Coco, ganz allein und verängstigt. "Ich habe meinen Schwarm verloren!",
            schluchzte er.</p>
            <p>"Keine Sorge", sagte Momo sanft, "wir helfen dir, deine Familie wiederzufinden."
            Tilly nickte. "Bleib erstmal bei uns, du bist nicht allein."</p>
            <p>Gemeinsam suchten sie den ganzen Nachmittag, bis sie endlich Cocos Schwarm auf einem
            hohen Baum entdeckten. Coco flog freudig zu ihnen zurück, drehte sich aber noch einmal um.
            "Danke, dass ihr so lieb zu mir wart, obwohl ihr mich gar nicht kanntet!"</p>
            <p>Von diesem Tag an besuchte Coco seine neuen Freunde Tilly und Momo jede Woche am
            Wasserfall.</p>
          </div>
        `
      },
      day4: {
        guide: "Ein Gewitter kann kleinen Kindern Angst machen – lies diesen Teil besonders liebevoll und beruhigend vor. So meistert dein Forscherkind die Geschichte gemeinsam mit Tilly und ihren Freunden.",
        activityHtml: `
          <div class="card">
            <h3>📖 Der kleine Sturm</h3>
            <div class="mascot-row">
              <div class="mascot-icon">${MASCOT_TILLY_SVG}</div>
              <div class="mascot-icon">${MASCOT_MOMO_SVG}</div>
            </div>
            <p>Es donnerte laut über der Dschungel-Insel. Tilly zog erschrocken ihren Kopf in ihren
            Panzer zurück. "Ich mag das laute Donnern nicht!", flüsterte sie.</p>
            <p>Momo kletterte schnell zu ihr und breitete ein großes Blatt wie ein Dach über beiden
            aus. "Komm, wir warten zusammen, bis der Sturm vorbei ist. Ich singe dir ein Lied."</p>
            <p>Momo summte eine leise, beruhigende Melodie, und ganz langsam wurde Tilly ruhiger. Nach
            einer Weile hörte der Regen auf, und ein wunderschöner Regenbogen erschien am Himmel.</p>
            <p>"Siehst du", sagte Momo lächelnd, "nach jedem Sturm kommt etwas Schönes. Und du musstest
            nicht allein warten."</p>
          </div>
        `
      },
      day5: {
        guide: "Die letzte Geschichte bringt alle Freunde noch einmal zusammen – ein fröhlicher Abschluss. Frag dein Forscherkind danach, welcher Moment der Woche am schönsten war.",
        activityHtml: `
          <div class="card">
            <h3>📖 Das große Dschungel-Fest</h3>
            <div class="mascot-row">
              <div class="mascot-icon">${MASCOT_TILLY_SVG}</div>
              <div class="mascot-icon">${MASCOT_MOMO_SVG}</div>
            </div>
            <p>Am Ende der Woche luden Tilly und Momo alle ihre neuen Freunde zu einem großen Fest am
            Wasserfall ein: die kluge Schlange Kiara, das hilfsbereite Krokodil Karl und den bunten
            Papagei Coco.</p>
            <p>Jeder brachte etwas mit: Kiara brachte süße Beeren, Karl half beim Aufbauen der
            Sitzplätze aus Blättern, und Coco sang ein fröhliches Lied.</p>
            <p>"Diese Woche war die schönste Woche meines Lebens", sagte Tilly glücklich. "Und das
            Beste daran ist: Wir haben jetzt so viele Freunde!"</p>
            <p>Alle Tiere tanzten und lachten bis die Sonne unterging. Die Dschungel-Insel hatte sich
            in einen Ort voller Freundschaft verwandelt.</p>
          </div>
        `
      }
    }
  },

  sprache: {
    color: "var(--color-sprache, var(--color-deutsch))",
    label: "Sprache",
    days: {
      day1: {
        guide: "Klatscht heute gemeinsam die Silben der Tierwörter – laut und mit viel Übertreibung. Genau dieses Spiel schärft ganz nebenbei das Ohr für Sprache.",
        activityHtml: `
          <div class="card">
            <h3>👏 Silben klatschen: Dschungeltiere</h3>
            <p>Sagt jedes Wort langsam und klatscht bei jeder Silbe einmal in die Hände:</p>
            <table class="match-table">
              <tr><td>Af-fe</td><td>👏👏 (2 Silben)</td></tr>
              <tr><td>Ti-ger</td><td>👏👏 (2 Silben)</td></tr>
              <tr><td>Frosch</td><td>👏 (1 Silbe)</td></tr>
              <tr><td>E-le-fant</td><td>👏👏👏 (3 Silben)</td></tr>
              <tr><td>Schlan-ge</td><td>👏👏 (2 Silben)</td></tr>
              <tr><td>Kro-ko-dil</td><td>👏👏👏 (3 Silben)</td></tr>
            </table>
            <p style="font-size:13.5px;color:#6b7280;">Danach: Wer findet noch ein Tier mit nur einer Silbe? (z. B. Bär, Wolf)</p>
          </div>
        `
      },
      day2: {
        guide: "Reime machen heute Spaß und schulen das Ohr für Sprache. Sprecht die Reimpaare gemeinsam nach – ein kleines Spiel mit großer Wirkung.",
        activityHtml: `
          <div class="card">
            <h3>🎵 Reime finden: Dschungel-Reime</h3>
            <p>Sprich das erste Wort, das Forscherkind sucht das reimende Wort aus den beiden Möglichkeiten:</p>
            <table class="match-table">
              <tr><td><strong>Baum</strong></td><td>Traum <em>oder</em> Tisch? → <strong>Traum</strong></td></tr>
              <tr><td><strong>Maus</strong></td><td>Haus <em>oder</em> Ball? → <strong>Haus</strong></td></tr>
              <tr><td><strong>Frosch</strong></td><td>Kloß <em>oder</em> Sonne? → <strong>Kloß</strong></td></tr>
              <tr><td><strong>Hand</strong></td><td>Sand <em>oder</em> Stuhl? → <strong>Sand</strong></td></tr>
            </table>
            <p style="font-size:13.5px;color:#6b7280;">Danach frei weiterspielen: Wer findet noch mehr Wörter, die sich auf "-aus" reimen?</p>
          </div>
        `
      },
      day3: {
        guide: "Ein Sortierspiel: Dein Forscherkind lernt, Dinge nach Kategorien zu ordnen. So einfach das klingt – es ist ein wichtiger Baustein, um die Welt zu verstehen.",
        activityHtml: `
          <div class="card">
            <h3>🗂️ Was gehört zusammen?</h3>
            <p>Legt Bildkarten oder sagt die Wörter laut: Affe, Banane, Tiger, Apfel, Frosch, Traube.
            Das Forscherkind sortiert sie in zwei Gruppen:</p>
            <table class="match-table">
              <tr><td><strong>Tiere</strong></td><td>Affe, Tiger, Frosch</td></tr>
              <tr><td><strong>Früchte</strong></td><td>Banane, Apfel, Traube</td></tr>
            </table>
            <p style="font-size:13.5px;color:#6b7280;">Danach: Wer findet noch ein Tier oder eine Frucht,
            die dazu passen würde?</p>
          </div>
        `
      },
      day4: {
        guide: "Gegensätze werden heute mit Bewegung verbunden – das bleibt besonders gut im Kopf. Je mehr Körpereinsatz, desto mehr Spaß und desto mehr bleibt hängen.",
        activityHtml: `
          <div class="card">
            <h3>🔄 Gegensätze spielen</h3>
            <p>Sage ein Wort, das Forscherkind macht das Gegenteil vor:</p>
            <table class="match-table">
              <tr><td><strong>groß</strong></td><td>klein → ganz klein zusammenkauern</td></tr>
              <tr><td><strong>laut</strong></td><td>leise → ganz leise flüstern</td></tr>
              <tr><td><strong>schnell</strong></td><td>langsam → in Zeitlupe laufen</td></tr>
              <tr><td><strong>hoch</strong></td><td>tief → auf die Zehenspitzen stellen / hinhocken</td></tr>
            </table>
          </div>
        `
      },
      day5: {
        guide: "Freitag heißt: ein fröhliches Abschlussspiel, das alles aus der Woche noch einmal aufgreift. Du wirst überrascht sein, wie viel Sprachgefühl dein Forscherkind diese Woche schon aufgebaut hat.",
        activityHtml: `
          <div class="card">
            <h3>🎉 Das große Dschungel-Ratespiel</h3>
            <p>Mische alles, was das Forscherkind diese Woche gelernt hat: Silben klatschen, Reime, Oberbegriffe
            und Gegensätze. Stelle abwechselnd Fragen:</p>
            <p>"Klatsche die Silben von Kro-ko-dil!" · "Was reimt sich auf Baum?" · "Ist ein Affe ein
            Tier oder eine Frucht?" · "Zeig mir das Gegenteil von groß!"</p>
            <p style="font-size:13.5px;color:#6b7280;">Lob jede Antwort — es geht nur ums fröhliche Wiederholen, nicht ums Testen.</p>
          </div>
        `
      }
    }
  },

  mathe: {
    color: "var(--color-mathe)",
    label: "Mathe",
    days: {
      day1: {
        guide: "Heute entdeckt dein Forscherkind kleine Mengen einfach als Bild im Kopf. Zeig beim Vorlesen auf die Matten und lass die Menge auf dein Kind wirken. So entsteht ganz nebenbei ein erstes Gefühl für Zahlen.",
        activityHtml: `
          <div class="card">
            <h3>🐒 Die Affen und ihre Matten</h3>
            <p><strong>Schau mal:</strong> Ein Affe liegt auf seiner Matte und macht ein Nickerchen.</p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
          </div>
            <p><strong>Da kommt noch einer dazu</strong> und legt sich auf seine eigene Matte.</p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
          </div>
            <p><strong>Und jetzt kommt noch einer!</strong> Jetzt liegen alle drei gemütlich nebeneinander in der Sonne.</p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
          </div>
            <p style="font-size:13.5px;color:#6b7280;">Bitte nicht (vor)zählen — einfach die Geschichte erzählen und
            auf die Matten zeigen. Zeig am Ende alle drei Bilder noch einmal und lass das Forscherkind darauf zeigen,
            wo die meisten Affen liegen.</p>
          </div>
        `
      },
      day2: {
        guide: "Die Affengruppe wächst heute bis auf fünf, Stück für Stück als Bild im Kopf. Dein Forscherkind übt, auch etwas größere Mengen auf einen Blick zu erfassen. Ein kleiner, aber wichtiger Schritt.",
        activityHtml: `
          <div class="card">
            <h3>🐒 Noch mehr Affen kommen dazu</h3>
            <p><strong>Heute kommen noch mehr Besucher!</strong> Ein Affe macht es sich auf seiner Matte gemütlich.</p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
          </div>
            <p><strong>Ein zweiter Affe</strong> gesellt sich dazu.</p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
          </div>
            <p><strong>Dann kommt ein dritter.</strong></p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
          </div>
            <p><strong>Und noch einer!</strong> Jetzt sind es schon vier.</p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
          </div>
            <p><strong>Zum Schluss kommt der letzte Affe dazu</strong> — jetzt ist die ganze Affenbande versammelt!</p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">🐒</div>
          </div>
            <p style="font-size:13.5px;color:#6b7280;">Auch hier gilt: nicht zählen, einfach Bild für Bild anschauen
            und die wachsende Menge auf das Forscherkind wirken lassen.</p>
          </div>
        `
      },
      day3: {
        guide: "Heute geht es um Muster erkennen und fortsetzen – ganz spielerisch mit Farben und Formen. Wer Muster versteht, tut sich später mit Zahlenfolgen viel leichter. Lass dein Kind ruhig auch eigene Muster erfinden.",
        activityHtml: `
          <div class="card">
            <h3>🔴🔵 Muster fortsetzen</h3>
            <p>Lege oder male ein Muster vor und lass das Forscherkind es fortsetzen:</p>
            <p style="font-size:30px;">🔴🔵🔴🔵🔴 ___?</p>
            <p style="font-size:14px;color:#6b7280;">(Lösung: 🔵)</p>
            <p style="font-size:30px;">🐒🐸🐒🐸🐒 ___?</p>
            <p style="font-size:14px;color:#6b7280;">(Lösung: 🐸)</p>
            <p>Danach darf das Forscherkind selbst ein Muster mit Bauklötzen, Perlen oder Spielzeug legen, das du fortsetzen sollst!</p>
          </div>
        `
      },
      day4: {
        guide: "Formen im Alltag entdecken – beim Spazierengehen oder Zuhause umschauen. Kreis, Dreieck und Viereck überall wiederzufinden, macht Formen greifbar, lange bevor die Fachbegriffe wichtig werden.",
        activityHtml: `
          <div class="card">
            <h3>🔵🔺 Formen entdecken</h3>
            <p>Zeige dem Forscherkind die drei Grundformen und sucht gemeinsam passende Dinge im Dschungel-Bild oder im Zimmer:</p>
            <p style="font-size:26px;">⭕ Kreis — wie die Sonne ☀️<br>
            🔺 Dreieck — wie ein Blatt 🍃<br>
            🟧 Viereck — wie ein Fenster</p>
            <p style="font-size:13.5px;color:#6b7280;">Spiel danach: "Ich sehe was, das rund ist!" — das Forscherkind sucht im Raum danach.</p>
          </div>
        `
      },
      day5: {
        guide: "Heute trainiert dein Kind eine besondere Fähigkeit: kleine Mengen auf einen Blick zu erkennen, ganz wie ein kleiner Rechenprofi. So entsteht Schritt für Schritt ein echtes Gefühl für Zahlen, das dein Kind später beim Rechnen enorm hilft. Eine clevere kleine Übung mit großer Wirkung.",
        activityHtml: `
          <div class="card">
            <h3>💎 Die große Schatzsuche</h3>
            <p><strong>Tief im Dschungel wartet ein Schatz!</strong> Versteckt 5 kleine Schätze (Knöpfe, Steine
            oder Perlen) im Zimmer, bevor ihr startet. Das Forscherkind sucht — und jeder gefundene Schatz
            kommt auf ein Schatztuch oder einen Teller.</p>
            <p><strong>Der erste Schatz ist gefunden!</strong></p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
          </div>
            <p><strong>Ein zweiter Schatz kommt dazu.</strong></p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
          </div>
            <p><strong>Und ein dritter!</strong></p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
          </div>
            <p><strong>Ein vierter Schatz taucht auf!</strong></p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
          </div>
            <p><strong>Und zum Schluss der fünfte Schatz</strong> — die ganze Schatzkiste ist komplett!</p>
            <div style="display:flex;gap:12px;margin:14px 0;">
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
            <div style="background:#fde68a;border-radius:10px;width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;">💎</div>
          </div>
            <p style="font-size:13.5px;color:#6b7280;">Bitte nicht zählen — einfach freuen, wenn ein neuer Schatz
            dazukommt, und am Ende alle fünf gemeinsam anschauen.</p>
            <p><strong>Und jetzt das Schatzspiel:</strong> "Zeig mir mal 3 von deinen Schätzen!" Das Forscherkind
            schiebt auf einen Blick drei Schätze beiseite, ohne zu zählen. Dann fragt ihr: "Und wie viele hast
            du da noch übrig?" — das Forscherkind schaut auf den kleinen Rest und erfasst die Menge direkt,
            ganz ohne nachzuzählen.</p>
          </div>
        `
      }
    }
  },

  englisch: {
    color: "var(--color-englisch)",
    label: "Englisch",
    days: {
      day1: {
        guide: "Heute wird gesungen und gezeigt – ganz entspannt und spielerisch. Zeig beim Singen auf das passende Tier, das macht die neuen Wörter lebendig. Genau so bleiben erste englische Wörter am längsten hängen.",
        activityHtml: `
          <div class="card">
            <h3>🎵 Farben-Lied: What color is it?</h3>
            <p>Singt oder sprecht rhythmisch:</p>
            <p>"Green, green, the little frog. 🐸<br>
            Orange, orange, the big tiger. 🐯<br>
            Brown, brown, the funny monkey. 🐒<br>
            What color, what color, do you see?"</p>
            <p style="font-size:13.5px;color:#6b7280;">Danach: Zeig auf ein Tier im Zimmer/Buch und
            frag "What color is it?" — das Forscherkind darf raten oder zeigen.</p>
          </div>
        `
      },
      day2: {
        guide: "Englische Zahlwörter, heute mit viel Bewegung verbunden. Je mehr Körpereinsatz, desto mehr Spaß – und desto besser bleiben die Wörter im Kopf.",
        activityHtml: `
          <div class="card">
            <h3>🎵 Zähl-Lied: One, two, three!</h3>
            <p>Singt oder sprecht rhythmisch, bei jeder Zahl einmal in die Hände klatschen:</p>
            <p>"One, two, three, jump with me! 🐒<br>
            Four, five, six, gather sticks! 🌿<br>
            Seven, eight, nine, all in line! 🐍<br>
            Ten! We made it, feeling fine!" 🎉</p>
            <p style="font-size:13.5px;color:#6b7280;">Danach: Zähle gemeinsam Gegenstände im Zimmer auf Englisch, von eins bis fünf.</p>
          </div>
        `
      },
      day3: {
        guide: "Ein Ja/Nein-Ratespiel verbindet heute Farben und Größen der letzten Tage. Genau diese Wiederholung sorgt dafür, dass der Wortschatz wirklich hängen bleibt.",
        activityHtml: `
          <div class="card">
            <h3>❓ Yes or No? Ratespiel</h3>
            <p>Stelle einfache Fragen, das Forscherkind antwortet mit "Yes" oder "No":</p>
            <p>"Is the frog green? 🐸" → <strong>Yes!</strong><br>
            "Is the elephant small? 🐘" → <strong>No, it's big!</strong><br>
            "Is the sun blue? ☀️" → <strong>No!</strong></p>
            <p style="font-size:13.5px;color:#6b7280;">Danach: das Forscherkind darf selbst eine Frage stellen, du antwortest mit "Yes" oder "No".</p>
          </div>
        `
      },
      day4: {
        guide: "Big and small auf Englisch, wieder mit Bewegung verbunden. So ein einfaches Gegensatzpaar bleibt am besten im Gedächtnis, wenn der ganze Körper mitmacht.",
        activityHtml: `
          <div class="card">
            <h3>🐘🐜 Big and small</h3>
            <p>Macht euch groß und klein passend zum Wort:</p>
            <p>"Big, big, the elephant!" 🐘 (ganz groß machen und Arme ausbreiten)<br>
            "Small, small, the little ant!" 🐜 (ganz klein zusammenkauern)</p>
            <p style="font-size:13.5px;color:#6b7280;">Wiederholen und dabei immer schneller werden — sorgt für viel Gelächter!</p>
          </div>
        `
      },
      day5: {
        guide: "Freitag heißt: ein fröhliches Abschluss-Lied mit Farben, Zahlen und Größen der Woche. Vielleicht summt dein Forscherkind es noch tagelang vor sich hin.",
        activityHtml: `
          <div class="card">
            <h3>🎵 Abschluss-Lied: My Jungle Friends</h3>
            <p>Singt gemeinsam, mit viel Bewegung dazu:</p>
            <p>"One green frog, two red birds,<br>
            Big elephant, small little ant,<br>
            Colors and numbers, all in a song,<br>
            Our jungle week was never too long!"</p>
            <p style="font-size:13.5px;color:#6b7280;">Danach: das Forscherkind darf sein Lieblingstier aus dem Lied zeigen und benennen.</p>
          </div>
        `
      }
    }
  },

  kreativ: {
    color: "var(--color-kreativ)",
    label: "Kreativ & Ausmalen",
    days: {
      day1: {
        guide: "Erst das Ausmalbild, dann – wenn noch Lust ist – eine Bastelidee. Hier zählt einzig die Freude am eigenen Werk. Jedes Ergebnis ist genau richtig, so wie dein Kind es gestaltet.",
        activityHtml: `
          <div class="card">
            <h3>🎨 Ausmalbild: Tilly die Schildkröte</h3>
            <svg class="coloring-svg" viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg"
              stroke="#333" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <ellipse cx="150" cy="120" rx="90" ry="70"/>
              <path d="M150 50 L150 190"/>
              <path d="M60 120 L240 120"/>
              <path d="M85 70 L215 170"/>
              <path d="M215 70 L85 170"/>
              <circle cx="150" cy="35" r="25"/>
              <circle cx="142" cy="30" r="3" fill="#333"/>
              <circle cx="158" cy="30" r="3" fill="#333"/>
              <ellipse cx="60" cy="70" rx="20" ry="12" transform="rotate(-30 60 70)"/>
              <ellipse cx="240" cy="70" rx="20" ry="12" transform="rotate(30 240 70)"/>
              <ellipse cx="60" cy="170" rx="20" ry="12" transform="rotate(30 60 170)"/>
              <ellipse cx="240" cy="170" rx="20" ry="12" transform="rotate(-30 240 170)"/>
              <path d="M150 190 L150 210"/>
            </svg>
          </div>
          <div class="card">
            <h3>✂️ Bastelideen (eine auswählen)</h3>
            <p><strong>Option 1 — Klopapierrollen-Affe:</strong> Klopapierrolle braun anmalen oder mit
            braunem Papier bekleben, runde Ohren aus Papier aufkleben, Gesicht aufmalen, einen
            geschwungenen Schwanz aus Wolle oder Papier hinten ankleben.</p>
            <p><strong>Option 2 — Blätter-Frosch:</strong> Ein großes grünes Blatt (gesammelt beim
            Spaziergang oder aus Papier ausgeschnitten) als Körper aufkleben, mit weißen Kreisen für
            Augen und wackeligen Beinen aus Papierstreifen ergänzen.</p>
          </div>
        `
      },
      day2: {
        guide: "Wieder erst Malen, dann Basteln – heute dreht sich alles um Momo. Diese kleine feste Struktur gibt deinem Forscherkind Sicherheit und Vorfreude.",
        activityHtml: `
          <div class="card">
            <h3>🎨 Ausmalbild: Momo der Affe</h3>
            <svg class="coloring-svg" viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg"
              stroke="#333" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="70" cy="95" r="32"/>
              <circle cx="230" cy="95" r="32"/>
              <circle cx="150" cy="115" r="72"/>
              <ellipse cx="150" cy="135" rx="46" ry="42"/>
              <circle cx="132" cy="122" r="6" fill="#333"/>
              <circle cx="168" cy="122" r="6" fill="#333"/>
              <path d="M132 150 Q150 163 168 150"/>
              <path d="M105 180 Q150 215 195 180 L195 225 Q150 245 105 225 Z"/>
            </svg>
          </div>
          <div class="card">
            <h3>✂️ Bastelideen (eine auswählen)</h3>
            <p><strong>Option 1 — Blätter-Kunst-Dschungelbild:</strong> Gesammelte Blätter (oder aus Papier
            ausgeschnittene) auf ein Blatt Papier kleben und mit Buntstiften zu Tieren oder Bäumen
            weitermalen — jedes Blatt wird Teil eines größeren Dschungel-Bildes.</p>
            <p><strong>Option 2 — Papiertüten-Löwe:</strong> Eine kleine Papiertüte gelb/orange anmalen,
            Wollfäden oder Papierstreifen als Mähne rundherum ankleben, Gesicht aufmalen.</p>
          </div>
        `
      },
      day3: {
        guide: "Heute steht der bunte Papagei Coco im Mittelpunkt. Lass dein Forscherkind ruhig eigene Farben wählen, auch wenn sie in der Natur anders aussehen.",
        activityHtml: `
          <div class="card">
            <h3>🎨 Ausmalbild: Coco der Papagei</h3>
            <svg class="coloring-svg" viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg"
              stroke="#333" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="130" cy="70" r="45"/>
              <circle cx="115" cy="60" r="5" fill="#333"/>
              <path d="M85 75 Q60 85 85 100 Q95 90 95 78 Z"/>
              <ellipse cx="130" cy="170" rx="60" ry="80"/>
              <path d="M170 120 Q210 160 170 220 Q150 190 155 150 Z"/>
              <path d="M110 245 Q100 290 80 300"/>
              <path d="M130 250 Q130 295 130 300"/>
              <path d="M150 245 Q160 290 180 300"/>
            </svg>
          </div>
          <div class="card">
            <h3>✂️ Bastelideen (eine auswählen)</h3>
            <p><strong>Option 1 — Papierteller-Papagei:</strong> Papierteller bunt anmalen, aus buntem
            Papier ausgeschnittene Federn am Rand ankleben, Schnabel und Augen aufmalen.</p>
            <p><strong>Option 2 — Fingerabdruck-Federn:</strong> Mit den Fingern in verschiedenen Farben
            Fingerabdrücke als Federn auf ein aufgemaltes Papagei-Umriss-Bild drucken — je bunter, desto schöner.</p>
          </div>
        `
      },
      day4: {
        guide: "Heute wird gleich doppelt gebastelt: Krokodil Karl und das gemütliche Faultier. Zwei Techniken an einem Tag halten die Motivation richtig hoch.",
        activityHtml: `
          <div class="card">
            <h3>🎨 Ausmalbild: Karl das Krokodil</h3>
            <svg class="coloring-svg" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"
              stroke="#333" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <ellipse cx="160" cy="130" rx="140" ry="40"/>
              <circle cx="240" cy="95" r="10"/>
              <circle cx="265" cy="98" r="10"/>
              <path d="M280 120 L310 115 L280 140 Z"/>
              <path d="M70 95 L85 75 L100 95"/>
              <path d="M115 90 L130 70 L145 90"/>
              <path d="M160 90 L175 70 L190 90"/>
              <path d="M90 170 L80 190"/>
              <path d="M140 170 L135 190"/>
              <path d="M190 170 L195 190"/>
            </svg>
          </div>
          <div class="card">
            <h3>✂️ Bastelideen (eine auswählen)</h3>
            <p><strong>Option 1 — Klopapierrollen-Krokodil:</strong> Klopapierrolle grün anmalen, oben
            einen Zickzack-Schnitt für die Zähne einschneiden (Elternteil hilft), Augen aufkleben.</p>
            <p><strong>Option 2 — Klopapierrollen-Faultier:</strong> Klopapierrolle braun/grau anmalen,
            lange Arme aus Papier ankleben, damit es sich an einem "Ast" (Stift oder Stock) festhält —
            passend zum gemütlichen Faultier von heute.</p>
          </div>
        `
      },
      day5: {
        guide: "Ein festliches Bastelprojekt für die große Abschlussfeier am Ende der Woche. Darauf darf dein Forscherkind zu Recht stolz sein.",
        activityHtml: `
          <div class="card">
            <h3>🎉 Ausmalbild: Regenbogen über der Dschungel-Insel</h3>
            <svg class="coloring-svg" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg"
              stroke="#333" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 180 A130 130 0 0 1 280 180"/>
              <path d="M50 180 A100 100 0 0 1 250 180"/>
              <path d="M80 180 A70 70 0 0 1 220 180"/>
              <circle cx="60" cy="160" r="18"/>
              <circle cx="240" cy="160" r="14"/>
            </svg>
          </div>
          <div class="card">
            <h3>✂️ Bastelidee: Dschungel-Party-Krone</h3>
            <p>Einen Papierstreifen um den Kopf messen und zu einem Kronenring kleben. Aus buntem
            Papier ausgeschnittene "Blätter" und Tierbilder (Tiger, Affe, Schlange, Krokodil, Papagei,
            Faultier) daran ankleben — für das große Dschungel-Fest heute Abend!</p>
          </div>
        `
      }
    }
  },

  naturwissen: {
    color: "var(--color-naturwissen)",
    label: "Naturwissen",
    days: {
      day1: {
        guide: "Heute wird morgens ein kleines Experiment gestartet, das abends sein Geheimnis verrät: Wie trinkt eine Blume eigentlich? Die Vorfreude auf das Ergebnis ist oft das Schönste am ganzen Tag.",
        activityHtml: `
          <div class="card">
            <h3>🧪 Wie trinkt eine Blume?</h3>
            <p><strong>Material:</strong> ein Glas Wasser, Lebensmittelfarbe (blau oder rot),
            eine weiße Blume oder ein Selleriestängel mit Blättern.</p>
            <p><strong>So geht's:</strong></p>
            <ol>
              <li>Ein paar Tropfen Lebensmittelfarbe ins Wasser geben und umrühren.</li>
              <li>Die Blume oder den Selleriestängel hineinstellen.</li>
              <li>Ein paar Stunden warten und immer wieder nachschauen.</li>
            </ol>
            <p><strong>Was passiert?</strong> Die Blume "trinkt" das gefärbte Wasser durch ganz feine
            Röhrchen im Stängel nach oben — nach einer Weile werden die Blütenblätter oder Blätter
            bunt gefärbt!</p>
          </div>
        `
      },
      day2: {
        guide: "Schwimmt es oder sinkt es? Lasst euer Forscherkind vorher raten, bevor ihr es gemeinsam ausprobiert. Genau dieses Raten macht aus einem einfachen Versuch ein kleines Abenteuer.",
        activityHtml: `
          <div class="card">
            <h3>🧪 Schwimmt es oder sinkt es?</h3>
            <p><strong>Material:</strong> eine große Schüssel Wasser und verschiedene Gegenstände
            (z. B. ein Holzlöffel, ein Stein, eine Büroklammer, ein Korken, ein Plastiklöffel, ein Blatt Papier).</p>
            <p><strong>So geht's:</strong></p>
            <ol>
              <li>Das Forscherkind darf für jeden Gegenstand erst raten: Schwimmt er oder sinkt er?</li>
              <li>Dann vorsichtig ins Wasser legen und schauen, was wirklich passiert.</li>
              <li>Die Gegenstände in zwei Gruppen sortieren: "schwimmt" und "sinkt".</li>
            </ol>
            <p><strong>Was passiert?</strong> Leichte Dinge wie Holz oder Korken schwimmen oben,
            schwere Dinge wie Steine oder Metall sinken nach unten.</p>
          </div>
        `
      },
      day3: {
        guide: "Ein kleines Zauber-Experiment, das garantiert für strahlende Augen sorgt: tanzende Rosinen im Glas. Das Öffnen des Mineralwassers übernimmst du am besten selbst.",
        activityHtml: `
          <div class="card">
            <h3>🧪 Die tanzenden Rosinen</h3>
            <p><strong>Material:</strong> ein Glas Mineralwasser mit viel Kohlensäure, ein paar Rosinen.</p>
            <p><strong>So geht's:</strong></p>
            <ol>
              <li>Das Glas mit Mineralwasser füllen.</li>
              <li>Ein paar Rosinen hineingeben.</li>
              <li>Genau hinschauen: Was passiert mit den Rosinen?</li>
            </ol>
            <p><strong>Was passiert?</strong> Die Rosinen sinken zuerst nach unten. Dann setzen sich
            kleine Sprudel-Bläschen an ihnen fest und tragen sie nach oben — die Rosinen "tanzen" im
            Glas auf und ab!</p>
          </div>
        `
      },
      day4: {
        guide: "Passend zur Sturm-Geschichte von heute entsteht im Glas ein eigenes kleines Gewitter. Der Moment, in dem die Farbe herabtropft, sorgt garantiert für ein Staunen.",
        activityHtml: `
          <div class="card">
            <h3>🧪 Wolken im Glas (Regen-Experiment)</h3>
            <p><strong>Material:</strong> ein großes Glas Wasser, Rasierschaum, Lebensmittelfarbe (blau).</p>
            <p><strong>So geht's:</strong></p>
            <ol>
              <li>Das Glas zu zwei Dritteln mit Wasser füllen.</li>
              <li>Rasierschaum als "Wolke" obendrauf spritzen.</li>
              <li>Tropfenweise blaue Lebensmittelfarbe auf die "Wolke" träufeln und beobachten.</li>
            </ol>
            <p><strong>Was passiert?</strong> Die Farbe sammelt sich zuerst in der Schaum-Wolke, bis sie
            zu schwer wird — dann "regnet" sie als blaue Tropfen ins Wasser darunter, genau wie eine
            echte Regenwolke!</p>
          </div>
        `
      },
      day5: {
        guide: "Zum großen Fest-Abschluss wartet das magischste Experiment der Woche: der Milch-Farben-Tanz. Ein wirklich schöner Schlusspunkt für eine ganze Woche voller kleiner Entdeckungen.",
        activityHtml: `
          <div class="card">
            <h3>🧪 Der Milch-Farben-Tanz</h3>
            <p><strong>Material:</strong> ein flacher Teller Vollmilch, ein paar Tropfen
            Lebensmittelfarbe (mehrere Farben), ein Wattestäbchen, ein Tropfen Spülmittel.</p>
            <p><strong>So geht's:</strong></p>
            <ol>
              <li>Milch in den Teller füllen.</li>
              <li>Ein paar Tropfen verschiedener Lebensmittelfarben auf die Milch tropfen.</li>
              <li>Das Wattestäbchen kurz in Spülmittel tauchen und die Mitte des Tellers berühren.</li>
            </ol>
            <p><strong>Was passiert?</strong> Die Farben beginnen sofort, wild durcheinander zu tanzen
            und bunte Muster zu bilden — wie ein kleines Feuerwerk in der Milch! Ein schönes,
            magisches Finale für die erste Woche der Forscher-Akademie.</p>
          </div>
        `
      }
    }
  }
};
