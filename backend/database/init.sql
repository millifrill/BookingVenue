INSERT INTO City (name) VALUES
('Stockholm'), ('Göteborg'), ('Malmö'), ('Uppsala'), ('Örebro'), ('Linköping'), ('Umeå');

INSERT INTO Venue (cityId, name, street, postalNumber, description, space, capacity, pricePerHour, imageURL) VALUES
(1, 'Konferensrum Ljuset',  'Storgatan 1',        '11129', 'Rummet ligger en trappa upp och har stora fönster ut mot en lugn innergård. Det går att möblera om borden själv beroende på om ni ska sitta i grupper eller runt ett långbord. Kaffe och te ingår i bokningen och står framdukat i korridoren.',                                                      40,   20,  500,  'https://images.pexels.com/photos/16585156/pexels-photo-16585156.jpeg'),
(2, 'Padelcenter Södra',    'Lillgatan 12',       '41103', 'Banan har högt i tak och ett nyare konstgräs med jämn studs. Kod till ytterdörren skickas ut på sms en timme innan bokad tid. Racketar och bollar finns att hyra i en varuautomat direkt innanför entrén.',                                                                                           200,  4,   300,  'https://images.pexels.com/photos/32474981/pexels-photo-32474981.jpeg'),
(3, 'Festvåningen Hamnen',  'Hamngatan 5',        '21121', 'Lokalen har en öppen planlösning med långbord som enkelt kan skjutas åt sidan när det är dags för dans. Egen mat och dryck får tas med, men städning efteråt ansvarar man själv för om det inte bokas till separat.',                                                                                 150,  80,  1200, 'https://images.pexels.com/photos/17294774/pexels-photo-17294774.jpeg'),
(4, 'Mötesrum Norra',       'Kungsgatan 22',      '75331', 'Ett enkelt och tyst rum som ligger några minuters promenad från tågstationen. Insläpp sker via portkod så ni behöver inte hämta någon nyckel i förväg. Utanför rummet finns en kaffemaskin och vattenkylare som ingår att använda.',                                                                  25,   10,  350,  'https://images.pexels.com/photos/22718136/pexels-photo-22718136.jpeg'),
(5, 'Dansstudion Rytmen',   'Drottninggatan 8',   '70210', 'Salen har ett sviktande trägolv och speglar längs hela ena långsidan. Endast inneskor med ljusa sulor eller barfota är tillåtet inne på dansgolvet. Nyckel hämtas i nyckelskåpet vid entrén och lämnas tillbaka direkt efter passet.',                                                                120,  30,  600,  'https://images.pexels.com/photos/1398266/pexels-photo-1398266.jpeg'),
(2, 'Loftet Haga',          'Östra Hamngatan 14', '41110', 'Gammal verkstadslokal med tegelväggar, betonggolv och rejäla takfönster som ger bra dagsljus. Det finns fällbord och stolar i ett förråd som ni får ställa fram precis som ni vill. Lokalen lämnas grovstädad med soporna utburna till miljörummet.',                                                 90,   40,  900,  'https://images.pexels.com/photos/7031834/pexels-photo-7031834.jpeg'),
(1, 'Aulan Sveavägen',      'Sveavägen 40',       '11134', 'Sluttande gradäng med fasta stolar och nedfällbara skrivskivor på varje plats. Akustiken är anpassad för tal så man hörs bra även längst bak i salen. En vaktmästare möter upp på plats en halvtimme före start för att låsa upp.',                                                                   300,  150, 2500, DEFAULT),
(6, 'Östgötahallen',        'Norra Storgatan 3',  '58222', 'Fullstor sporthall med uppvärmt golv som går att boka året runt. Målburar, koner och västar står i redskapsrummet och får lånas under tiden ni är där. Tänk på att lämna planen i tid eftersom nästa lag ofta kliver på direkt efteråt.',                                                             1800, 22,  1500, 'https://images.pexels.com/photos/36293742/pexels-photo-36293742.jpeg'),
(1, 'Takterrassen Strand',  'Strandvägen 7',      '11456', 'Terrassen ligger högst upp i huset med utsikt ut över vattnet och eftermiddagssol. En del av ytan ligger under tak med infravärme om det skulle bli kyligt framåt kvällen. Glas och porslin ingår inte, så det behöver ni ta med själva.',                                                            110,  50,  1800, 'https://images.pexels.com/photos/1955986/pexels-photo-1955986.jpeg'),
(7, 'Ljudstudion Norr',     'Kyrkogatan 19',      '90325', DEFAULT,                                                                                                                                                                                                                                                                                               18,   5,   400,  'https://images.pexels.com/photos/8197270/pexels-photo-8197270.jpeg'),
(1, 'Ateljén Hornstull',    'Hornsgatan 88',      '11726', 'Ligger i gatuplan med stora skyltfönster och ett rejält arbetsbord mitt i rummet. Underlaget tål lite stök, så det går bra att måla, bygga prototyper eller packa material. Persienner finns om ni vill skärma av insynen från gatan.',                                                               35,   12,  450,  'https://images.pexels.com/photos/18644891/pexels-photo-18644891.jpeg'),
(1, 'Rummet Södermalm',     'Götgatan 41',        '11621', 'Ett avskilt rum mot bakgården där man slipper trafikljudet utanför. Möbleringen består av ett vanligt konferensbord och bekväma kontorsstolar. Passar bäst för korta avstämningar eller när man bara behöver sitta ostört några timmar.',                                                             28,   10,  400,  'https://images.pexels.com/photos/4307568/pexels-photo-4307568.jpeg'),
(1, 'Salongen Vasastan',    'Odengatan 16',       '11351', 'Sekelskiftesrum med fiskbensparkett, kakelugn och drygt tre meter i takhöjd. Rummet är möblerat med både fåtöljer och ett större bord för sittande samtal. Skor tas av i hallen eller så använder man skoskydden som står vid dörren.',                                                               42,   18,  550,  'https://images.pexels.com/photos/27409006/pexels-photo-27409006.jpeg'),
(1, 'Kontoret Kungsholmen', 'Fleminggatan 9',     '11226', 'Mindre arbetsrum som delas av med glasväggar mot resten av kontorshotellet. Det finns gott om eluttag längs väggarna och bra belysning över bordet. Bra alternativ när ett litet gäng behöver stänga in sig och beta av en deadline.',                                                                24,   8,   350,  'https://images.pexels.com/photos/5444195/pexels-photo-5444195.jpeg'),
(2, 'Studion Majorna',      'Karl Johansgatan 5', '41455', 'Öppen lokal på bottenvåningen med egen ingång direkt från trottoaren. Det är enkelt att bära in utrustning eller möbler tack vare en bred dubbeldörr. Rummet hyrs ut tomt som standard, men stolar finns att plocka fram ur förrådet.',                                                               60,   20,  600,  'https://images.pexels.com/photos/7802300/pexels-photo-7802300.jpeg');

INSERT INTO Booking (bookingId, venueId, firstName, lastName, startTime, endTime) VALUES
-- Lokal 1: Konferensrum, Stockholm
('A2B3C4D5', 1,  'Anna',     'Svensson',  '2026-10-02T09:00+02:00', '2026-10-02T11:00+02:00'),
('B3C4D5E6', 1,  'Karin',    'Lindqvist', '2026-10-15T13:00+02:00', '2026-10-15T16:00+02:00'),
('C4D5E6F7', 1,  'Johan',    'Berg',      '2026-10-28T08:00+01:00', '2026-10-28T12:00+01:00'),
('D5E6F7G8', 1,  'Petra',    'Falk',      '2026-11-11T10:00+01:00', '2026-11-11T12:00+01:00'),
('E6F7G8H9', 1,  'Samir',    'Haddad',    '2026-12-03T14:00+01:00', '2026-12-03T17:00+01:00'),
-- Lokal 2: Padelbana, Göteborg
('F7G8H9J2', 2,  'Erik',     'Nilsson',   '2026-10-06T18:00+02:00', '2026-10-06T19:00+02:00'),
('G8H9J2K3', 2,  'Maja',     'Berg',      '2026-10-07T18:00+02:00', '2026-10-07T19:00+02:00'),
('H9J2K3M4', 2,  'Oskar',    'Holm',      '2026-10-20T19:00+02:00', '2026-10-20T20:00+02:00'),
('J2K3M4N5', 2,  'Tove',     'Ahlberg',   '2026-11-09T17:00+01:00', '2026-11-09T18:00+01:00'),
('K3M4N5P6', 2,  'Rasmus',   'Dahl',      '2026-12-07T20:00+01:00', '2026-12-07T21:00+01:00'),
-- Lokal 3: Festlokal, Malmö
('M4N5P6Q7', 3,  'Sofia',    'Ek',        '2026-10-17T17:00+02:00', '2026-10-17T23:00+02:00'),
('N5P6Q7R8', 3,  'Lars',     'Andersson', '2026-10-31T18:00+01:00', '2026-10-31T23:00+01:00'),
('P6Q7R8S9', 3,  'Cecilia',  'Moberg',    '2026-11-14T18:00+01:00', '2026-11-14T23:00+01:00'),
('Q7R8S9T2', 3,  'Henrik',   'Alm',       '2026-11-28T17:00+01:00', '2026-11-28T22:00+01:00'),
('R8S9T2U3', 3,  'Linnea',   'Sjöberg',   '2026-12-12T18:00+01:00', '2026-12-12T23:00+01:00'),
-- Lokal 4: Mötesrum, Uppsala
('S9T2U3V4', 4,  'Emma',     'Johansson', '2026-10-08T10:00+02:00', '2026-10-08T12:00+02:00'),
('T2U3V4W5', 4,  'Nils',     'Karlsson',  '2026-10-08T13:00+02:00', '2026-10-08T14:00+02:00'),
('U3V4W5X6', 4,  'Alva',     'Månsson',   '2026-11-05T09:00+01:00', '2026-11-05T11:00+01:00'),
('V4W5X6Y7', 4,  'Daniel',   'Roos',      '2026-11-25T15:00+01:00', '2026-11-25T17:00+01:00'),
('W5X6Y7Z8', 4,  'Ebba',     'Lindgren',  '2027-01-10T10:00+01:00', '2027-01-10T12:00+01:00'),
-- Lokal 5: Danslokal, Örebro
('X6Y7Z8A3', 5,  'Elin',     'Persson',   '2026-10-12T18:00+02:00', '2026-10-12T20:00+02:00'),
('Y7Z8A3B4', 5,  'Viktor',   'Olsson',    '2026-10-26T18:00+01:00', '2026-10-26T20:00+01:00'),
('Z8A3B4C5', 5,  'Moa',      'Engström',  '2026-11-02T18:00+01:00', '2026-11-02T20:00+01:00'),
('A3B4C5D6', 5,  'Axel',     'Wallin',    '2026-11-23T19:00+01:00', '2026-11-23T21:00+01:00'),
('B4C5D6E7', 5,  'Ida',      'Pettersson','2026-12-30T18:00+01:00', '2026-12-30T20:00+01:00'),
-- Lokal 6: Industriloft, Göteborg
('C5D6E7F8', 6,  'Hanna',    'Larsson',   '2026-10-10T12:00+02:00', '2026-10-10T18:00+02:00'),
('D6E7F8G9', 6,  'Jonas',    'Blom',      '2026-10-24T14:00+02:00', '2026-10-24T22:00+02:00'),
('E7F8G9H2', 6,  'Klara',    'Nyberg',    '2026-11-21T12:00+01:00', '2026-11-21T18:00+01:00'),
('F8G9H2J3', 6,  'Mikael',   'Bäck',      '2026-12-05T16:00+01:00', '2026-12-05T23:00+01:00'),
('G9H2J3K4', 6,  'Sara',     'Östlund',   '2026-12-19T12:00+01:00', '2026-12-19T20:00+01:00'),
-- Lokal 7: Auditorium, Stockholm
('H2J3K4M5', 7,  'Gustav',   'Eriksson',  '2026-10-14T09:00+02:00', '2026-10-14T17:00+02:00'),
('J3K4M5N6', 7,  'Amanda',   'Forsberg',  '2026-10-29T09:00+01:00', '2026-10-29T12:00+01:00'),
('K4M5N6P7', 7,  'Patrik',   'Sundin',    '2026-11-17T09:00+01:00', '2026-11-17T16:00+01:00'),
('M5N6P7Q8', 7,  'Louise',   'Hedberg',   '2026-12-01T10:00+01:00', '2026-12-01T15:00+01:00'),
('N6P7Q8R9', 7,  'Stefan',   'Ivarsson',  '2026-12-28T09:00+01:00', '2026-12-28T17:00+01:00'),
-- Lokal 8: Inomhushall, Linköping
('P7Q8R9S2', 8,  'Fredrik',  'Sandberg',  '2026-10-07T19:00+02:00', '2026-10-07T21:00+02:00'),
('Q8R9S2T3', 8,  'Lena',     'Wikström',  '2026-10-21T19:00+02:00', '2026-10-21T21:00+02:00'),
('R9S2T3U4', 8,  'Mattias',  'Fors',      '2026-11-04T20:00+01:00', '2026-11-04T22:00+01:00'),
('S2T3U4V5', 8,  'Therese',  'Gran',      '2026-11-18T19:00+01:00', '2026-11-18T21:00+01:00'),
('T3U4V5W6', 8,  'Oliver',   'Lund',      '2026-12-15T18:00+01:00', '2026-12-15T20:00+01:00'),
-- Lokal 9: Takterrass, Stockholm
('U4V5W6X7', 9,  'Maria',    'Lund',      '2026-10-03T16:00+02:00', '2026-10-03T22:00+02:00'),
('V5W6X7Y8', 9,  'Joakim',   'Berglund',  '2026-10-18T15:00+02:00', '2026-10-18T21:00+02:00'),
('W6X7Y8Z9', 9,  'Helena',   'Kron',      '2026-11-07T16:00+01:00', '2026-11-07T22:00+01:00'),
('X7Y8Z9A2', 9,  'Pontus',   'Edlund',    '2026-11-27T17:00+01:00', '2026-11-27T23:00+01:00'),
('Y8Z9A2B3', 9,  'Agnes',    'Holmgren',  '2027-01-05T15:00+01:00', '2027-01-05T21:00+01:00'),
-- Lokal 10: Studio, Umeå
('Z9A2B3C4', 10, 'Anders',   'Nyström',   '2026-10-09T10:00+02:00', '2026-10-09T12:00+02:00'),
('B2C3D4E5', 10, 'Julia',    'Hedlund',   '2026-10-09T13:00+02:00', '2026-10-09T15:00+02:00'),
('C3D4E5F6', 10, 'Malin',    'Dahlberg',  '2026-11-12T11:00+01:00', '2026-11-12T13:00+01:00'),
('D4E5F6G7', 10, 'Robin',    'Åkesson',   '2026-11-26T14:00+01:00', '2026-11-26T16:00+01:00'),
('E5F6G7H8', 10, 'Frida',    'Lundqvist', '2026-12-17T10:00+01:00', '2026-12-17T12:00+01:00');

INSERT INTO Amenity (name) VALUES
('WiFi'), ('Projektor'), ('Whiteboard'), ('Ljudanläggning'), ('Bar'),
('Kök'), ('Omklädningsrum'), ('Parkering'), ('Scen'), ('Tillgänglighetsanpassat');

INSERT INTO VenueAmenity (venueId, amenityId) VALUES
(1, 1), (1, 2), (1, 3), (1, 8),            -- Konferensrum: WiFi, Projektor, Whiteboard, Parkering
(2, 7), (2, 8),                            -- Padelcenter: Omklädningsrum, Parkering
(3, 4), (3, 5), (3, 6), (3, 10),           -- Festvåningen: Ljudanläggning, Bar, Kök, Tillgänglighetsanpassat
(4, 1), (4, 3),                            -- Mötesrum: WiFi, Whiteboard
(5, 4), (5, 7),                            -- Dansstudion: Ljudanläggning, Omklädningsrum
(6, 1), (6, 4), (6, 8),                    -- Loftet: WiFi, Ljudanläggning, Parkering
(7, 1), (7, 2), (7, 4), (7, 9), (7, 10),   -- Aulan: WiFi, Projektor, Ljudanläggning, Scen, Tillgänglighetsanpassat
(8, 7), (8, 8),                            -- Östgötahallen: Omklädningsrum, Parkering
(9, 4), (9, 5), (9, 10),                   -- Takterrassen: Ljudanläggning, Bar, Tillgänglighetsanpassat
(10, 1), (10, 4);                          -- Ljudstudion: WiFi, Ljudanläggning