// Begriffsdatenbank - Kreuzworträtsel IT-Berufe
// Grundlage: Westermann IT-Berufe (GS 2020, FS I 2022, FS II 2023) + Fragenpool K25-09 Westermann-Quiz
// w = Lösungswort (A-Z, Umlaute aufgelöst), d = Anzeige-Schreibweise, c = Hinweis, s = Quelle/LF

const PUZZLES = [
  {
    id: 'netz',
    nr: '01',
    title: 'Netze, Protokolle & Adressierung',
    subtitle: 'Vom Patchfeld bis zum Standardgateway',
    exam: 'AP1',
    examLabel: 'Teil 1 · Einrichten eines IT-gestützten Arbeitsplatzes',
    lf: 'LF 3, LF 9',
    words: [
      { w: 'SUBNETZMASKE', clue: 'Trennt in einer IPv4-Adresse den Netz- vom Hostanteil ab.', s: 'LF 3.4' },
      { w: 'STANDARDGATEWAY', clue: 'Adresse, an die ein Client alle Pakete schickt, deren Ziel außerhalb des eigenen Subnetzes liegt.', s: 'LF 3.5' },
      { w: 'BROADCAST', clue: 'Aussendung an alle Teilnehmer eines Netzsegments gleichzeitig - ein Switch begrenzt sie, ein Router blockt sie.', s: 'LF 3.2' },
      { w: 'SWITCH', clue: 'Koppelelement der Schicht 2, das Frames anhand seiner MAC-Adresstabelle nur an den Zielport weiterleitet.', s: 'LF 3.2' },
      { w: 'ROUTER', clue: 'Koppelelement der Schicht 3, das unterschiedliche Netze miteinander verbindet.', s: 'LF 3.5' },
      { w: 'VLAN', clue: 'Logische Aufteilung eines physischen Switches in mehrere getrennte Broadcast-Domänen.', s: 'LF 3.7' },
      { w: 'DHCP', clue: 'Protokoll, das Clients automatisch IP-Adresse, Maske, Gateway und DNS-Server zuweist.', s: 'LF 3.5' },
      { w: 'ICMP', clue: 'Protokoll für Steuer- und Fehlermeldungen - Grundlage von ping und traceroute.', s: 'LF 3.6' },
      { w: 'TRACERT', clue: 'Windows-Befehl, der jeden Router auf dem Weg zum Ziel einzeln auflistet.', s: 'LF 3.6' },
      { w: 'IPCONFIG', clue: 'Windows-Konsolenbefehl zur Anzeige der aktuellen IP-Konfiguration; mit /all auch MAC-Adresse und DNS.', s: 'LF 3.5' },
      { w: 'DAEMPFUNG', clue: 'Abschwächung des Signals mit zunehmender Leitungslänge - begrenzt die maximale Segmentlänge. (ä = AE)', s: 'LF 3.3' },
      { w: 'GLASFASER', clue: 'Übertragungsmedium, das völlig unempfindlich gegen elektromagnetische Störfelder ist.', s: 'LF 3.3' },
      { w: 'PATCHFELD', clue: 'Rangierfeld im Verteilerschrank, auf dem die fest verlegten Kabel auflaufen.', s: 'LF 3.3' },
      { w: 'LATENZ', clue: 'Zeitverzögerung, die ein Paket auf dem Weg zum Ziel erfährt.', s: 'LF 3.9' },
      { w: 'DUPLEX', clue: 'Betriebsart, bei der eine Verbindung gleichzeitig in beide Richtungen senden kann.', s: 'LF 3.2' },
      { w: 'OKTETT', clue: 'Bezeichnung für einen der vier durch Punkte getrennten 8-Bit-Blöcke einer IPv4-Adresse.', s: 'LF 3.4' }
    ]
  },

  {
    id: 'security',
    nr: '02',
    title: 'IT-Sicherheit & Datenschutz',
    subtitle: 'Schutzziele, Angriffe, Gegenmaßnahmen',
    exam: 'AP1+AP2',
    examLabel: 'Beide Prüfungsteile · hohe Aufgabendichte',
    lf: 'LF 4, LF 9',
    words: [
      { w: 'VERTRAULICHKEIT', clue: 'Schutzziel: Daten sind nur für Berechtigte einsehbar.', s: 'LF 4.1' },
      { w: 'INTEGRITAET', clue: 'Schutzziel: Daten sind vollständig und unverändert. (ä = AE)', s: 'LF 4.1' },
      { w: 'HASHWERT', clue: 'Prüfsumme fester Länge, an der sich jede nachträgliche Änderung einer Datei erkennen lässt.', s: 'LF 4.3' },
      { w: 'RANSOMWARE', clue: 'Schadsoftware, die Daten verschlüsselt und für die Freigabe Lösegeld fordert.', s: 'LF 4.2' },
      { w: 'PHISHING', clue: 'Angriff über gefälschte Mails oder Webseiten mit dem Ziel, Zugangsdaten abzugreifen.', s: 'LF 4.2' },
      { w: 'SOCIALENGINEERING', clue: 'Angriffsform, die nicht die Technik, sondern Hilfsbereitschaft und Vertrauen von Menschen ausnutzt.', s: 'LF 4.2' },
      { w: 'DMZ', clue: 'Vom internen LAN abgeschottetes Netzsegment für Server, die aus dem Internet erreichbar sein müssen.', s: 'LF 3.8 / 9.4' },
      { w: 'FIREWALL', clue: 'Filtert den Datenverkehr zwischen Netzen anhand eines Regelwerks.', s: 'LF 3.8' },
      { w: 'AES', clue: 'Symmetrisches Verschlüsselungsverfahren, das DES abgelöst hat.', s: 'LF 11a.3' },
      { w: 'RISIKOANALYSE', clue: 'Systematische Bewertung von Gefährdungen nach Eintrittswahrscheinlichkeit und Schadenshöhe.', s: 'LF 4.2' },
      { w: 'DSGVO', clue: 'EU-Verordnung, die die Verarbeitung personenbezogener Daten regelt.', s: 'LF 4.1' },
      { w: 'GRUNDSCHUTZ', clue: 'Vom BSI herausgegebenes Standardwerk mit Bausteinen für ein angemessenes Sicherheitsniveau.', s: 'LF 4.1' },
      { w: 'PSEUDONYMISIERUNG', clue: 'Ersetzen identifizierender Merkmale durch ein Kennzeichen - der Bezug bleibt mit Zusatzwissen herstellbar.', s: 'LF 4.1' },
      { w: 'ZERTIFIKAT', clue: 'Digital signierter Nachweis, der einen öffentlichen Schlüssel einer Identität zuordnet.', s: 'LF 4.3' },
      { w: 'BACKUP', clue: 'Datensicherung - schützt gegen Verlust, nicht gegen unbefugte Einsicht.', s: 'LF 4.4' },
      { w: 'VPN', clue: 'Verschlüsselter Tunnel, der einen Client über ein unsicheres Netz ins Firmennetz einbindet.', s: 'LF 3.8' }
    ]
  },

  {
    id: 'hardware',
    nr: '03',
    title: 'Hardware, Systeme & Virtualisierung',
    subtitle: 'Was im Gehäuse und im Rack steckt',
    exam: 'AP1',
    examLabel: 'Teil 1 · Einrichten eines IT-gestützten Arbeitsplatzes',
    lf: 'LF 2, LF 9',
    words: [
      { w: 'VONNEUMANN', clue: 'Rechnerarchitektur aus den 1940er-Jahren, bei der ein gemeinsamer Speicher Befehle und Daten hält.', s: 'LF 2.1' },
      { w: 'STEUERWERK', clue: 'Teil der CPU, der Befehle holt, dekodiert und die Ausführung koordiniert.', s: 'LF 2.1' },
      { w: 'FORMFAKTOR', clue: 'Genormte Bauform von Mainboard, Netzteil und Gehäuse - z. B. ATX oder Mini-ITX.', s: 'LF 2.3' },
      { w: 'BIOS', clue: 'Firmware, die beim Einschalten die Hardware initialisiert und das Betriebssystem startet.', s: 'LF 2.4' },
      { w: 'ECC', clue: 'Arbeitsspeicher mit Fehlerkorrektur - Pflicht in Servern, im Standard-PC unüblich.', s: 'LF 2.4' },
      { w: 'RAID', clue: 'Zusammenschluss mehrerer Datenträger zu einem logischen Laufwerk für Ausfallsicherheit oder Tempo.', s: 'LF 9.3' },
      { w: 'HYPERVISOR', clue: 'Schicht, die physische Ressourcen auf mehrere virtuelle Maschinen aufteilt und verwaltet.', s: 'LF 9.8' },
      { w: 'NAS', clue: 'Eigenständiger Netzwerkspeicher, der Freigaben auf Dateiebene bereitstellt.', s: 'LF 9.3' },
      { w: 'BAREBONE', clue: 'Vorkonfiguriertes Grundgerüst aus Gehäuse, Netzteil und Mainboard - CPU und RAM kommen dazu.', s: 'LF 2.6' },
      { w: 'TREIBER', clue: 'Softwaremodul, über das ein Betriebssystem ein bestimmtes Gerät ansprechen kann.', s: 'LF 2.4' },
      { w: 'USV', clue: 'Überbrückt Stromausfälle und fährt Systeme kontrolliert herunter.', s: 'LF 3.9' },
      { w: 'GREENIT', clue: 'Ansatz, IT über den gesamten Lebenszyklus ressourcen- und energieschonend zu gestalten.', s: 'LF 2.3' },
      { w: 'SNAPSHOT', clue: 'Eingefrorener Zustand einer virtuellen Maschine, zu dem sich zurückkehren lässt.', s: 'LF 9.8' },
      { w: 'ELEKTROG', clue: 'Gesetz, das Hersteller zur Rücknahme und fachgerechten Entsorgung von Altgeräten verpflichtet.', s: 'LF 2.10' },
      { w: 'BUSSYSTEM', clue: 'Leitungsbündel, über das CPU, Speicher und Peripherie Daten, Adressen und Steuersignale austauschen.', s: 'LF 2.1' },
      { w: 'CONTAINER', clue: 'Virtualisierung auf Betriebssystemebene - teilt sich den Kernel, startet in Sekunden.', s: 'LF 9.8' }
    ]
  },

  {
    id: 'prog',
    nr: '04',
    title: 'Programmierung & Software-Entwicklung',
    subtitle: 'Objekte, Kontrollstrukturen, Werkzeuge',
    exam: 'AP2',
    examLabel: 'Teil 2 · fachrichtungsspezifisch, v. a. Anwendungsentwicklung',
    lf: 'LF 5, LF 8, LF 11a',
    words: [
      { w: 'POLYMORPHIE', clue: 'Gleicher Methodenaufruf, unterschiedliches Verhalten je nach konkreter Klasse.', s: 'LF 8.3' },
      { w: 'VERERBUNG', clue: 'Eine Klasse übernimmt Attribute und Methoden einer Oberklasse und erweitert sie.', s: 'LF 8.3' },
      { w: 'KAPSELUNG', clue: 'Attribute werden nach außen verborgen und nur über definierte Methoden zugänglich gemacht.', s: 'LF 8.3' },
      { w: 'ABSTRAKTION', clue: 'Reduktion auf die wesentlichen Merkmale - Details bleiben hinter einer Schnittstelle verborgen.', s: 'LF 11a.1' },
      { w: 'KOPPLUNG', clue: 'Maß für die Abhängigkeit zwischen Modulen - je geringer, desto wartbarer die Software.', s: 'LF 11a.1' },
      { w: 'COMPILER', clue: 'Übersetzt den gesamten Quelltext vor der Ausführung in Maschinen- oder Zwischencode.', s: 'LF 5.3' },
      { w: 'INTERPRETER', clue: 'Führt Quelltext Zeile für Zeile zur Laufzeit aus - kein separater Übersetzungslauf.', s: 'LF 5.3' },
      { w: 'JVM', clue: 'Laufzeitumgebung, die Java-Bytecode auf dem jeweiligen Betriebssystem ausführt.', s: 'LF 8.5' },
      { w: 'REKURSION', clue: 'Verfahren, bei dem eine Funktion sich selbst aufruft, bis eine Abbruchbedingung greift.', s: 'LF 11a.3' },
      { w: 'BUBBLESORT', clue: 'Einfaches Sortierverfahren, das benachbarte Elemente vergleicht und tauscht.', s: 'LF 11a.3' },
      { w: 'LIFO', clue: 'Zugriffsprinzip des Stapelspeichers: zuletzt abgelegt, zuerst entnommen.', s: 'LF 11a.2' },
      { w: 'STRUKTOGRAMM', clue: 'Grafische Darstellung eines Algorithmus aus ineinandergeschachtelten Blöcken nach Nassi-Shneiderman.', s: 'LF 5.2' },
      { w: 'SYNTAX', clue: 'Regelwerk einer Programmiersprache - ein Verstoß verhindert bereits die Übersetzung.', s: 'LF 5.3' },
      { w: 'DEBUGGER', clue: 'Werkzeug, mit dem sich ein Programm anhalten und Variableninhalte im Lauf betrachten lassen.', s: 'LF 5.3' },
      { w: 'COMMIT', clue: 'Git-Vorgang, der die vorgemerkten Änderungen dauerhaft in die Historie schreibt.', s: 'LF 5.3' },
      { w: 'MVC', clue: 'Architekturmuster, das Datenhaltung, Darstellung und Steuerung voneinander trennt.', s: 'LF 10a.2' }
    ]
  },

  {
    id: 'db',
    nr: '05',
    title: 'Datenbanken & SQL',
    subtitle: 'Vom ER-Modell zur normalisierten Tabelle',
    exam: 'AP1+AP2',
    examLabel: 'Beide Prüfungsteile · Dauerbrenner in schriftlichen Aufgaben',
    lf: 'LF 5, LF 8',
    words: [
      { w: 'PRIMAERSCHLUESSEL', clue: 'Attribut, das jeden Datensatz einer Tabelle eindeutig identifiziert. (ä = AE, ü = UE)', s: 'LF 5.7 / 8.7' },
      { w: 'FREMDSCHLUESSEL', clue: 'Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist. (ü = UE)', s: 'LF 5.7' },
      { w: 'NORMALISIERUNG', clue: 'Schrittweises Zerlegen von Tabellen zur Beseitigung von Redundanzen und Anomalien.', s: 'LF 5.7' },
      { w: 'REDUNDANZ', clue: 'Mehrfache Speicherung derselben Information - Hauptursache von Änderungsanomalien.', s: 'LF 8.2' },
      { w: 'KARDINALITAET', clue: 'Gibt im ER-Modell an, wie viele Entitäten einer Beziehung gegenüberstehen, z. B. 1:n. (ä = AE)', s: 'LF 5.7' },
      { w: 'ENTITAET', clue: 'Eindeutig unterscheidbares Objekt der realen Welt, das in einer Tabelle abgebildet wird. (ä = AE)', s: 'LF 5.7' },
      { w: 'TRANSAKTION', clue: 'Folge von Datenbankoperationen, die nur vollständig oder gar nicht ausgeführt wird.', s: 'LF 8.7' },
      { w: 'SELECT', clue: 'SQL-Befehl, mit dem Daten aus einer oder mehreren Tabellen gelesen werden.', s: 'LF 5.7' },
      { w: 'JOIN', clue: 'Verknüpft Datensätze mehrerer Tabellen über eine gemeinsame Bedingung.', s: 'LF 5.7' },
      { w: 'INDEX', clue: 'Zusätzliche Struktur, die Suchvorgänge beschleunigt und Schreibvorgänge etwas verlangsamt.', s: 'LF 8.7' },
      { w: 'NOSQL', clue: 'Datenbankfamilie ohne festes relationales Schema, z. B. für Dokumente oder Graphen.', s: 'LF 8.7' },
      { w: 'ANOMALIE', clue: 'Fehlverhalten beim Einfügen, Ändern oder Löschen in unzureichend normalisierten Tabellen.', s: 'LF 5.7' },
      { w: 'TUPEL', clue: 'Fachbegriff für eine einzelne Zeile einer Relation.', s: 'LF 5.7' },
      { w: 'CSV', clue: 'Textbasiertes Austauschformat, in dem Felder durch ein Trennzeichen getrennt sind.', s: 'LF 5.6' },
      { w: 'ATTRIBUT', clue: 'Einzelne Eigenschaft einer Entität - in der Tabelle eine Spalte.', s: 'LF 5.7' }
    ]
  },

  {
    id: 'wiso',
    nr: '06',
    title: 'Wirtschaft, Recht & Ausbildung',
    subtitle: 'WISO und Vertragsrecht - in jeder Prüfung dabei',
    exam: 'WISO',
    examLabel: 'Eigener Prüfungsbereich · Wirtschafts- und Sozialkunde',
    lf: 'LF 1, LF 2, LF 6',
    words: [
      { w: 'BERUFSBILDUNGSGESETZ', clue: 'Regelt Rechte und Pflichten in der dualen Ausbildung, u. a. Vertragsinhalte und Probezeit.', s: 'LF 1.2' },
      { w: 'PROKURA', clue: 'Umfassendste handelsrechtliche Vollmacht - entsteht erst mit Eintrag ins Handelsregister.', s: 'LF 1.3' },
      { w: 'HANDELSREGISTER', clue: 'Öffentliches Verzeichnis der wesentlichen Rechtsverhältnisse von Kaufleuten und Gesellschaften.', s: 'LF 1.3' },
      { w: 'JAV', clue: 'Gewählte Interessenvertretung speziell für Jugendliche und Auszubildende im Betrieb.', s: 'LF 1.2' },
      { w: 'BETRIEBSRAT', clue: 'Gewähltes Organ der Belegschaft mit Mitbestimmungsrechten nach dem BetrVG.', s: 'LF 1.2' },
      { w: 'TARIFVERTRAG', clue: 'Vereinbarung zwischen Gewerkschaft und Arbeitgeberseite über Entgelt und Arbeitsbedingungen.', s: 'LF 1.2' },
      { w: 'KAUFVERTRAG', clue: 'Kommt durch zwei übereinstimmende Willenserklärungen zustande: Antrag und Annahme.', s: 'LF 2.8' },
      { w: 'WERKVERTRAG', clue: 'Vertragsart, bei der ein konkreter Erfolg geschuldet wird - nicht bloß das Tätigwerden.', s: 'LF 2.9' },
      { w: 'GEWAEHRLEISTUNG', clue: 'Gesetzliche Mängelhaftung des Verkäufers - im Gegensatz zur freiwilligen Garantie. (ä = AE)', s: 'LF 6.1' },
      { w: 'KULANZ', clue: 'Freiwilliges Entgegenkommen ohne rechtliche Verpflichtung.', s: 'LF 6.1' },
      { w: 'SKONTO', clue: 'Preisnachlass für Zahlung innerhalb einer verkürzten Frist.', s: 'LF 6.5' },
      { w: 'ABCANALYSE', clue: 'Verfahren, das Beschaffungsgüter nach ihrem wertmäßigen Anteil in drei Klassen einteilt.', s: 'LF 2.8' },
      { w: 'OUTSOURCING', clue: 'Auslagerung von Leistungen an externe Dienstleister.', s: 'LF 2.2' },
      { w: 'WIRTSCHAFTSKREISLAUF', clue: 'Modell des Austauschs zwischen Haushalten und Unternehmen: Faktorleistungen gegen Einkommen.', s: 'LF 1.4' },
      { w: 'LEASING', clue: 'Nutzungsüberlassung gegen laufende Rate - Eigentum bleibt beim Geber.', s: 'LF 2.9' },
      { w: 'DECKUNGSBEITRAG', clue: 'Differenz aus Erlös und variablen Kosten - was zur Deckung der Fixkosten übrig bleibt.', s: 'LF 6.5' }
    ]
  },

  {
    id: 'pm',
    nr: '07',
    title: 'Projektmanagement & Qualität',
    subtitle: 'Vom Lastenheft bis zu Lessons Learned',
    exam: 'AP2',
    examLabel: 'Teil 2 · Projektarbeit und Dokumentation',
    lf: 'LF 2, LF 5, LF 8, LF 12a',
    words: [
      { w: 'LASTENHEFT', clue: 'Der Auftraggeber beschreibt darin, was gefordert ist und wofür - noch ohne Lösungsweg.', s: 'LF 2.5' },
      { w: 'PFLICHTENHEFT', clue: 'Der Auftragnehmer beschreibt darin, wie und womit die Forderungen umgesetzt werden.', s: 'LF 2.5' },
      { w: 'MEILENSTEIN', clue: 'Terminiertes Zwischenergebnis, an dem der Projektfortschritt überprüft wird.', s: 'LF 12a.2' },
      { w: 'STAKEHOLDER', clue: 'Person oder Gruppe, die vom Projekt betroffen ist oder Einfluss darauf nimmt.', s: 'LF 12a.2' },
      { w: 'KICKOFF', clue: 'Auftaktveranstaltung, in der Ziele, Rollen und Vorgehen gemeinsam festgelegt werden.', s: 'LF 12a.1' },
      { w: 'SPRINT', clue: 'Fester Zeitraum in Scrum, an dessen Ende ein nutzbares Zwischenprodukt steht.', s: 'LF 8.1' },
      { w: 'BACKLOG', clue: 'Priorisierte Liste aller offenen Anforderungen an das Produkt.', s: 'LF 8.1' },
      { w: 'NETZPLAN', clue: 'Ablaufdarstellung, aus der sich Pufferzeiten und der kritische Pfad berechnen lassen.', s: 'LF 12a.2' },
      { w: 'PUFFERZEIT', clue: 'Spielraum, um den sich ein Vorgang verzögern darf, ohne den Endtermin zu gefährden.', s: 'LF 12a.2' },
      { w: 'MAGISCHESDREIECK', clue: 'Spannungsfeld aus Zeit, Kosten und Qualität - eine Größe lässt sich nicht ohne die anderen ändern.', s: 'LF 12a.1' },
      { w: 'SMART', clue: 'Merkregel für Zielformulierungen: spezifisch, messbar, attraktiv, realistisch, terminiert.', s: 'LF 2.5' },
      { w: 'LESSONSLEARNED', clue: 'Strukturierte Auswertung am Projektende - was lief gut, was künftig anders.', s: 'LF 5.9' },
      { w: 'ABNAHME', clue: 'Formale Bestätigung des Auftraggebers, dass die Leistung vertragsgemäß erbracht wurde.', s: 'LF 9.7' },
      { w: 'AEQUIVALENZKLASSE', clue: 'Testverfahren: Eingabewerte werden zu Gruppen zusammengefasst, aus denen je ein Vertreter geprüft wird. (Ä = AE)', s: 'LF 8.8 / 11a.4' },
      { w: 'FMEA', clue: 'Methode zur vorbeugenden Analyse möglicher Fehler und ihrer Auswirkungen.', s: 'LF 7.6' },
      { w: 'TESTPLAN', clue: 'Dokument, das Testfälle, Zuständigkeiten und Abnahmekriterien festhält.', s: 'LF 10a.5' }
    ]
  },

  {
    id: 'service',
    nr: '08',
    title: 'IT-Service, Cloud & vernetzte Systeme',
    subtitle: 'Betrieb, Support und das Internet der Dinge',
    exam: 'AP2',
    examLabel: 'Teil 2 · Betrieb, Service und vernetzte Systeme',
    lf: 'LF 6, LF 7, LF 9',
    words: [
      { w: 'TICKETSYSTEM', clue: 'Werkzeug, das Serviceanfragen erfasst, klassifiziert und nachverfolgbar macht.', s: 'LF 6.2' },
      { w: 'ESKALATION', clue: 'Weitergabe eines Vorfalls an eine höhere Support-Ebene, wenn Zeit oder Kompetenz nicht reichen.', s: 'LF 6.2' },
      { w: 'MONITORING', clue: 'Laufende Überwachung von Systemzuständen mit Schwellwerten und Alarmierung.', s: 'LF 6.5' },
      { w: 'ITIL', clue: 'Sammlung bewährter Verfahren für das IT-Service-Management.', s: 'LF 6.1' },
      { w: 'BROKER', clue: 'Zentrale Vermittlungsstelle bei MQTT, die Nachrichten von Publishern an Subscriber verteilt.', s: 'LF 7.2' },
      { w: 'EDGECOMPUTING', clue: 'Vorverarbeitung der Daten direkt an der Datenquelle statt erst in der Cloud.', s: 'LF 7.3' },
      { w: 'MIKROCONTROLLER', clue: 'Kompletter Kleinstrechner auf einem Chip - Kern typischer IoT-Geräte.', s: 'LF 7.1' },
      { w: 'AKTOR', clue: 'Gegenstück zum Sensor: setzt ein Steuersignal in eine physische Wirkung um.', s: 'LF 7.1' },
      { w: 'SAAS', clue: 'Cloud-Servicemodell, bei dem nur noch die fertige Anwendung genutzt wird.', s: 'LF 9.8' },
      { w: 'SKALIERBARKEIT', clue: 'Fähigkeit eines Systems, bei wachsender Last Ressourcen flexibel mitwachsen zu lassen.', s: 'LF 9.8' },
      { w: 'DEVOPS', clue: 'Arbeitsweise, die Entwicklung und Betrieb zu einem durchgehenden Prozess verbindet.', s: 'LF 9.1' },
      { w: 'SSH', clue: 'Verschlüsseltes Protokoll für den Fernzugriff auf die Konsole eines Systems.', s: 'LF 9.6' },
      { w: 'REDUNDANZ', clue: 'Bewusst doppelt ausgelegte Komponente, die beim Ausfall die Funktion übernimmt.', s: 'LF 9.3' },
      { w: 'LORAWAN', clue: 'Funktechnik für sehr große Reichweiten bei niedriger Datenrate und minimalem Stromverbrauch.', s: 'LF 7.2' },
      { w: 'WISSENSDATENBANK', clue: 'Gepflegte Sammlung von Lösungswegen, die Wiederholfälle im Support beschleunigt.', s: 'LF 6.3' },
      { w: 'REQUIREMENT', clue: 'Dokumentierte Anforderung an ein System - unterschieden in funktional und nicht funktional.', s: 'LF 9.2' }
    ]
  }
];

module.exports = PUZZLES;
