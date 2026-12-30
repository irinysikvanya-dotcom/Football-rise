// ===== АНГЛИЙСКАЯ ПРЕМЬЕР-ЛИГА 2026/27 =====
// код|название|стадион|основной цвет|гостевой цвет|оценка силы
const EPL=`ARS|Arsenal|Emirates Stadium|#db0007|#12224a|86
AVL|Aston Villa|Villa Park|#670e36|#95bfe5|81
BOU|Bournemouth|Vitality Stadium|#da291c|#e8e3d5|79
BRE|Brentford|Gtech Community Stadium|#e30613|#ffd100|77
BHA|Brighton|American Express Stadium|#0057b8|#f4f4f4|81
CHE|Chelsea|Stamford Bridge|#034694|#f4f4f4|82
COV|Coventry City|Coventry Building Society Arena|#78d0f3|#1b1b3a|72
CRY|Crystal Palace|Selhurst Park|#1b458f|#f4f4f4|77
EVE|Everton|Hill Dickinson Stadium|#003399|#f7c6d0|77
FUL|Fulham|Craven Cottage|#f4f4f4|#111111|77
HUL|Hull City|MKM Stadium|#f5a12d|#111111|72
IPS|Ipswich Town|Portman Road|#0044a9|#d61f2c|73
LEE|Leeds United|Elland Road|#f4f4f4|#1d428a|79
LIV|Liverpool|Anfield|#c8102e|#e9e4d6|85
MCI|Manchester City|Etihad Stadium|#6cabdd|#1c2c5b|86
MUN|Manchester United|Old Trafford|#da291c|#f4f4f4|82
NEW|Newcastle United|St James' Park|#241f20|#8fd3c1|80
NFO|Nottingham Forest|City Ground|#dd0000|#f4f4f4|78
SUN|Sunderland|Stadium of Light|#eb172b|#143d2a|77
TOT|Tottenham Hotspur|Tottenham Hotspur Stadium|#f4f4f4|#132257|80`.split('\n').map(l=>{const[code,name,stadium,home,away,r]=l.split('|');return{code,name,stadium,home,away,r:+r}});
// номер|имя|фамилия|поз|возраст|рост|нога|страна|оценка
const SQUADS={ARS:`1|David|Raya|G|31|183|R|ESP|87
2|William|Saliba|D|25|192|R|FRA|88
6|Gabriel|Magalhães|D|29|190|L|BRA|89
4|Ben|White|D|29|186|R|ENG|81
33|Riccardo|Calafiori|D|24|188|L|ITA|83
41|Declan|Rice|M|27|188|R|ENG|89
39|Bruno|Guimarães|M|29|182|R|BRA|86
8|Martin|Ødegaard|M|28|178|L|NOR|85
7|Bukayo|Saka|F|25|178|L|ENG|87
29|Kai|Havertz|F|27|193|L|GER|82
17|Christos|Tzolis|F|24|179|R|GRE|82
13|Kepa|Arrizabalaga|G|32|189|R|ESP|78
30|Illan|Meslier|G|26|197|L|FRA|73
3|Cristhian|Mosquera|D|22|188|R|ESP|79
5|Piero|Hincapié|D|24|184|L|ECU|82
12|Jurriën|Timber|D|25|179|R|NED|85
15|Ezri|Konsa|D|29|183|R|ENG|83
36|Martín|Zubimendi|M|27|181|R|ESP|84
23|Mikel|Merino|M|30|189|L|ESP|81
49|Myles|Lewis-Skelly|M|20|178|L|ENG|79
10|Eberechi|Eze|F|28|178|R|ENG|83
14|Viktor|Gyökeres|F|28|187|R|SWE|82
20|Noni|Madueke|F|24|182|L|ENG|80
56|Max|Dowman|F|16|183|L|ENG|70
89|Marli|Salmon|D|17|186|R|ENG|63`,
CHE:`1|Emiliano|Martinez|G|34|195|R|ARG|84
24|Reece|James|D|27|180|R|ENG|85
6|Levi|Colwill|D|23|187|L|ENG|83
5|Maxence|Lacroix|D|26|190|R|FRA|82
21|Jorrel|Hato|D|20|182|L|NED|79
25|Moises|Caicedo|M|25|178|R|ECU|87
17|Morgan|Rogers|M|24|187||ENG|84
10|Cole|Palmer|M|24|185|L|ENG|86
7|Pedro|Neto|F|26|174|L|POR|83
9|Joao|Pedro|F|25|182|R|BRA|85
41||Estevao|F|19|176|L|BRA|82
39|Mike|Penders|G|21|200|L|BEL|74
28|Teddy|Sharman-Lowe|G|23|189|R|ENG|65
44|Gabriel|Slonina|G|22|193||USA|65
2|Marco|Palestra|D|21|186|R|ITA|79
3|Wesley|Fofana|D|26|188|R|FRA|80
4|Valentin|Barco|D|22|170|L|ARG|78
27|Malo|Gusto|D|23|178|R|FRA|81
29|Pep|Chavarria|D|28|174|L|ESP|77
30|Aaron|Anselmino|D|21|186|R|ARG|73
34|Josh|Acheampong|D|20|190|R|ENG|75
14|Jordan|Henderson|M|36|182|R|ENG|75
45|Romeo|Lavia|M|22|181|R|BEL|77
11|Jamie|Gittens|F|22|178|R|ENG|78
18|Danny|Welbeck|F|36|185|R|ENG|79
22|Emmanuel|Emegha|F|23|195|R|NED|77
23|Geovany|Quenda|F|19|172|L|GNB|77
32|Mahdi|Nicoll-Jazuli|D|16|||ENG|62
37|Olutayo|Subuloye|M|19|196||ENG|60`,
MCI:`1|Gianluigi|Donnarumma|G|27|196|R|ITA|89
27|Matheus|Nunes|D|28|183|R|POR|81
3|Ruben|Dias|D|29|187|R|POR|86
6|Marc|Guehi|D|26|182|R|ENG|85
24|Josko|Gvardiol|D|24|185|L|CRO|85
5|Elliot|Anderson|M|24|179||SCO|85
17|Enzo|Fernandez|M|25|178|R|ARG|86
10|Rayan|Cherki|M|23|177|B|FRA|86
42|Antoine|Semenyo|F|26|185|R|GHA|85
9|Erling|Haaland|F|26|195|L|NOR|92
11|Jeremy|Doku|F|24|173|R|BEL|85
28|Geronimo|Rulli|G|34|189|R|ARG|79
13|Marcus|Bettinelli|G|34|193|R|ENG|68
21|Rayan|Ait-Nouri|D|25|180|L|ALG|81
22|Vitor|Reis|D|||||78
33|Nico|O'Reilly|D|21|193|L|ENG|83
45|Abdukodir|Khusanov|D|22|186|R|UZB|80
82|Rico|Lewis|D|22|170|R|ENG|78
61|Kaden|Braithwaite|D|18|185|L|ENG|62
8|Mateo|Kovacic|M|32|177|R|CRO|80
32|Ayyoub|Bouaddi|M|19|186|R|FRA|81
47|Phil|Foden|M|26|171|L|ENG|84
30|Claudio|Echeverri|M|24|178|R|ARG|75
7|Iliman|Ndiaye|F|26|180|R|SEN|83
37||Allan|F|22|175||BRA|76
56|Ryan|McAidoo|F|18|||ENG|64`,
LIV:`1|Alisson|Becker|G|34|193|R|BRA|88
25|Giorgi|Mamardashvili|G|26|197|L|GEO|84
28|Freddie|Woodman|G|29|188|R|ENG|70
56|Vitezslav|Jaros|G|25|190|R|CZE|72
2|Joe|Gomez|D|29|188|R|ENG|80
4|Virgil|van Dijk|D|35|195|R|NED|88
5|Jeremy|Jacquet|D|21|190|R|FRA|79
6|Milos|Kerkez|D|23|180|L|HUN|82
12|Conor|Bradley|D|23|180|R|NIR|79
15|Giovanni|Leoni|D|20|190|R|ITA|77
21|Kostas|Tsimikas|D|30|179|L|GRE|77
30|Jeremie|Frimpong|D|26|171|R|NED|84
33|Ronald|Araujo|D|27|188|R|URU|85
44|Luke|Chambers|D|22|183|L|ENG|68
3|Wataru|Endo|M|33|178|R|JPN|78
7|Florian|Wirtz|M|23|177|R|GER|89
8|Dominik|Szoboszlai|M|26|186|R|HUN|86
10|Alexis|Mac Allister|M|27|176|R|ARG|87
38|Ryan|Gravenberch|M|24|190|R|NED|85
42|Trey|Nyoni|M|19|178|R|ENG|69
53|James|McConnell|M|22|183|R|ENG|68
9|Alexander|Isak|F|27|192|R|SWE|89
14|Federico|Chiesa|F|29|175|L|ITA|80
18|Cody|Gakpo|F|27|193|R|NED|84
22|Hugo|Ekitike|F|24|190|R|FRA|84
23|Victor|Munoz|F|23|177|R|ESP|76
29|Bradley|Barcola|F|24|182|R|FRA|85`,
MUN:`1|Senne|Lammens|G|24|193|R|BEL|82
12|Karl|Darlow|G|36|190|R|WAL|72
22|Tom|Heaton|G|40|188|R|ENG|68
45|Dermot|Mee|G|22|188|R|NIR|62
2|Diogo|Dalot|D|27|183|R|POR|82
3|Noussair|Mazraoui|D|29|183|R|MAR|81
4|Matthijs|de Ligt|D|27|189|R|NED|84
5|Harry|Maguire|D|33|194|R|ENG|79
6|Lisandro|Martinez|D|28|175|L|ARG|83
13|Patrick|Dorgu|D|22|185|L|DEN|78
15|Leny|Yoro|D|21|190|R|FRA|82
23|Luke|Shaw|D|31|181|L|ENG|80
26|Ayden|Heaven|D|20|189|L|ENG|70
41|Harry|Amass|D|19|178|L|ENG|67
7|Mason|Mount|M|27|181|R|ENG|80
8|Bruno|Fernandes|M|32|179|R|POR|87
17|Andrey|Santos|M|22|180|R|BRA|80
18|Youri|Tielemans|M|29|176|R|BEL|83
20|Carlos|Baleba|M|22|179|R|CMR|82
25|Manuel|Ugarte|M|25|182|R|URU|79
37|Kobbie|Mainoo|M|21|175|R|ENG|81
38|Jack|Fletcher|M|19|183|R|ENG|65
39|Tyler|Fletcher|M|19|183|R|SCO|64
9|Marcus|Rashford|F|29|185|R|ENG|83
10|Matheus|Cunha|F|27|184|R|BRA|84
11|Joshua|Zirkzee|F|25|193|R|NED|79
16|Amad|Diallo|F|24|173|L|CIV|83
19|Bryan|Mbeumo|F|27|171|L|CMR|84
30|Benjamin|Sesko|F|23|195|R|SVN|84
31|Shea|Lacey|F|19|170|L|ENG|70`,
AVL:`1|Zion|Suzuki|G|24|191||JPN|78
2|Matty|Cash|D|29|185||POL|80
3|Victor|Lindelof|D|32|188||SWE|78
4|Taylor|Harwood-Bellis|D|24|188||ENG|76
5|Tyrone|Mings|D|33|196||ENG|77
6|Ross|Barkley|M|32|188||ENG|77
7|John|McGinn|M|32|178||SCO|82
8|Boubacar|Kamara|M|26|183||FRA|82
10|Emiliano|Buendia|M|29|173||ARG|80
11|Nicolas|Jackson|F|25|188||SEN|82
13|Matteo|Ruggeri|D|24|188||ITA|78
14|Pau|Torres|D|29|191||ESP|83
17|Alejandro|Garnacho|F|22|180||ARG|83
18|Tammy|Abraham|F|29|191||ENG|79
19|Ibrahim|Mbaye|F|18|185||SEN|73
22|Ian|Maatsen|D|24|178||NED|80
24|Amadou|Onana|M|25|196||BEL|83
26|Lamare|Bogarde|D|22|183||NED|72
27|Leon|Goretzka|M|31|188||GER|83
29|Aaron|Wan-Bissaka|D|28|183||COD|80
35|Joao|Gomes|M|25|175||BRA|82
39|Brian|Madjo|F|17|185||ENG|66
40|Marco|Bizot|G|35|193||NED|76
42|James|Wright|G|21|188||ENG|62
44|Johan|Manzambi|M|21|183||SUI|72
45|Triston|Rowe|F||||ENG|62
47|Alysson||F|20|183||BRA|72
48|Modou|Keba Cisse|D|21|191||SEN|68
49|Bradley|Burrowes|D||||ENG|62
53|George|Hemmings|M|19|||ENG|62
74|Luka|Lynch|G||||ENG|60`,
BOU:`1|Djordje|Petrovic|G|27|193||SRB|80
2|Julian|Araujo|D|25|175||MEX|76
3|Adrien|Truffert|D|25|175||FRA|79
4|Lewis|Cook|M|29|175||ENG|77
5|James|Hill|D|24|183||ENG|72
6|Julio|Soler|D|21|175||ARG|75
7|David|Brooks|F|29|173||WAL|77
8|Alex|Scott|M|23|178||ENG|81
9|Evanilson||F|27|183||BRA|82
10|Ryan|Christie|M|31|178||SCO|78
11|Ben|Gannon-Doak|F|21|173||SCO|74
12|Tyler|Adams|M|27|175||USA|81
14|Antonio|Silva|D|23|188||POR|82
15|Adam|Smith|D|35|180||ENG|74
16|Marcus|Tavernier|M|27|178||ENG|80
17|Fraser|Forster|G|38|201||ENG|72
18|Bafode|Diakite|D|25|185||FRA|78
19|Justin|Kluivert|F|27|173||NED|81
20|Michele|Di Gregorio|G|29|188||ITA|81
21|Amine|Adli|F|26|175||MAR|80
22|Junior|Kroupi|F|20|178||FRA|75
24|Juanlu|Sanchez|D|23|183||ESP|76
27|Alex|Toth|M|21|180||HUN|72
28|Max|Aarons|D|26|178||ENG|75
29|Daniel|Jebbison|F|23|188||ENG|70
30|Alvaro|Rodriguez|F|22|193||ESP|74
37|Rayan||F|20|188||BRA|76
44|Veljko|Milosavljevic|D|19|193||SRB|70
47|Ben|Winterburn|D||||ENG|62`,
BRE:`1|Caoimhin|Kelleher|G|28|188||IRL|82
2|Aaron|Hickey|D|24|185||SCO|78
3|Rico|Henry|D|29|170||ENG|79
4|Sepp|van den Berg|D|25|188||NED|78
6|Yehor|Yarmoliuk|M|22|180||UKR|75
7|Kevin|Schade|F|25|183||GER|81
8|Mathias|Jensen|M|30|180||DEN|79
9|Igor|Thiago|F|25|190||BRA|82
10|Josh|Dasilva|M|28|183||ENG|77
11|Dango|Ouattara|F|24|178||BFA|80
12|Hakon|Valdimarsson|G|25|188||ISL|73
13|Callum|Wilson|F|34|180||ENG|78
14|Fabio|Carvalho|M|24|170||POR|78
17|Antoni|Milambo|M|21|178||NED|75
18|Mamadou|Sangare|M|24|180||MLI|76
19|Jaidon|Anthony|F|27|183||ENG|74
20|Kristoffer|Ajer|D|28|198||NOR|78
22|Nathan|Collins|D|25|193||IRL|80
23|Keane|Lewis-Potter|F|25|170||ENG|76
24|Mikkel|Damsgaard|M|26|180||DEN|80
25|El|Hadji Malick Diouf|D|21|183||SEN|76
27|Vitaly|Janelt|M|28|183||GER|78
31|Ellery|Balcombe|G|27|190||ENG|65
33|Michael|Kayode|D|22|178||ITA|76
36|Kim|Ji-Soo|D|22|193||KOR|68
39|Gustavo|Nunes|F|21|173||BRA|73
44|Jannik|Schuster|M|20|190||AUT|65
48|Benjamin|Fredrick|D|21|188||NGA|65
59|Caelan|Avenell|G||||ENG|60`,
BHA:`1|Bart|Verbruggen|G||||NED|82
3|Jaouen|Hadjam|D||||ALG|76
4|Pascal|Struijk|D||||NED|79
5|Lewis|Dunk|D||||ENG|80
7|Kaoru|Mitoma|F||||JPN|84
8|Jack|Hinshelwood|M||||ENG|77
9|Stefanos|Tzimas|F||||GRE|75
10|Georginio|Rutter|F||||FRA|81
11|Yankuba|Minteh|F||||GAM|80
12|Promise|David|F||||CAN|74
13|Pascal|Gross|M||||GER|80
14|Chema|Andres|M||||ESP|73
15|Ibrahim|Osman|F||||GHA|75
19|Charalampos|Kostoulas|F||||GRE|73
20|Costinha||D||||POR|75
21|Olivier|Boscagli|D||||FRA|79
22|Amario|Cozier-Duberry|F||||ENG|70
23|Jason|Steele|G||||ENG|72
24|Ferdi|Kadioglu|D||||TUR|81
25|Diego|Gomez|M||||PAR|76
26|Yasin|Ayari|M||||SWE|77
27|Mats|Wieffer|M||||NED|80
28|Evan|Ferguson|F||||IRL|78
29|Maxim|De Cuyper|D||||BEL|78
30|Michael|Svoboda|D||||AUT|73
33|Matt|ORiley|M||||DEN|80
35|Malick|Yalcouye|M||||MLI|70
36|Zadok|Yohanna|F||||ENG|63
38|Tom|McGill|G||||ENG|65
39|Femi|Azeez|F||||ENG|65
44|Luka|Vuskovic|D||||CRO|76
49|Nehemiah|Oriola|D||||ENG|60`,
COV:`2|Ethan|Pinnock|D||||JAM|78
3|Jay|Dasilva|D||||ENG|74
4|Bobby|Thomas|D||||ENG|75
5|Jack|Rudoni|M||||ENG|77
6|Matt|Grimes|M||||ENG|77
7|Tatsuhiro|Sakamoto|F||||JPN|76
8|Caleb|Yirenkyi|M||||GHA|69
9|Ellis|Simms|F||||ENG|77
10|Ephron|Mason-Clark|F||||ENG|76
11|Haji|Wright|F||||USA|79
12|Stephen|Mfuni|D||||ENG|65
13|Ben|Wilson|G||||ENG|72
14|Taiwo|Awoniyi|F||||NGA|78
16|Frank|Onyeka|M||||NGA|77
18|Loum|Tchaouna|F||||FRA|75
19|Carl|Rushworth|G||||ENG|74
20|Kaine|Kesler-Hayden|D||||ENG|73
21|Jake|Bidwell|D||||ENG|73
22|Joel|Latibeaudiere|D||||JAM|74
23|Brandon|Thomas-Asante|F||||GHA|76
24|Aurele|Amenda|D||||SUI|73
25|Dan|Bentley|G||||ENG|70
26|Luke|Woolfenden|D||||ENG|73
27|Milan|van Ewijk|D||||NED|78
28|Josh|Eccles|M||||ENG|74
29|Victor|Torp|M||||DEN|76
34|Yann|Gboho|F||||FRA|76
38|Gustavo|Hamer|M||||NED|80
49|Sidiki|Cherif|F||||FRA|68`,
CRY:`1|Dean|Henderson|G||||ENG|82
3|Tyrick|Mitchell|D||||ENG|79
4|Chadi|Riad|D||||MAR|77
5|Axel|Disasi|D||||FRA|79
6|Jaydee|Canvot|D||||FRA|69
7|Ismaila|Sarr|F||||SEN|81
8|Jefferson|Lerma|M||||COL|78
9|Eddie|Nketiah|F||||ENG|77
10|Yeremy|Pino|F||||ESP|82
11|Dwight|McNeil|M||||ENG|80
12|Zavier|Gozo|F||||USA|68
14|Jean-Philippe|Mateta|F||||FRA|82
17|Takehiro|Tomiyasu|D||||JPN|78
18|Daichi|Kamada|M||||JPN|79
19|Will|Hughes|M||||ENG|76
20|Adam|Wharton|M||||ENG|84
21|Honest|Ahanor|D||||ITA|68
22|Jorgen|Strand Larsen|F||||NOR|81
23|Quinten|Timber|M||||NED|80
24|Dario|Osorio|F||||CHI|77
25|Anan|Khalaili|F||||ISR|72
26|Chris|Richards|D||||USA|78
27|Matheus|Franca|M||||BRA|75
28|Cheick|Doucoure|M||||MLI|79
29|Evann|Guessand|F||||CIV|79
30|Oscar|Mingueza|D||||ESP|79
31|Remi|Matthews|G||||ENG|65
33|Ben|Chilwell|D||||ENG|78
44|Walter|Benitez|G||||ARG|79`,
EVE:`1|Jordan|Pickford|G|32|185||ENG|84
2|Ainsley|Maitland-Niles|D|29|178||ENG|76
4|Jarrad|Branthwaite|D|24|196||ENG|83
5|Michael|Keane|D|33|190||ENG|75
6|James|Tarkowski|D|34|185||ENG|80
8|Kiernan|Dewsbury-Hall|M|28|178||ENG|81
10|Jack|Grealish|F|31|180||ENG|82
11|Thierno|Barry|F|24|196||FRA|78
12|Mark|Travers|G|27|190||IRL|73
15|Jake|OBrien|D|25|198||IRL|77
16|Vitalii|Mykolenko|D|27|180||UKR|78
19|Tyrique|George|F|20|180||ENG|72
20|Tyler|Dibling|F|20|178||ENG|78
22|Brennan|Johnson|F|25|185||WAL|80
23|Christian|Norgaard|M|32|188||DEN|79
24|Charly|Alcaraz|M|24|175||ARG|77
30|Hayden|Hackney|M|24|178||ENG|77
31|Tom|King|G|31|193||WAL|65
34|Merlin|Rohl|M|24|193||GER|75
37|James|Garner|M|25|185||ENG|79
45|Harrison|Armstrong|M|19|185||ENG|68
47|Fraser|Barnsley|G||||ENG|60`,
FUL:`1|Bernd|Leno|G||||GER|82
2|Kenny|Tete|D||||NED|77
3|Calvin|Bassey|D||||NGA|79
4|Jorge|Cuenca|D||||ESP|75
5|Joachim|Andersen|D||||DEN|81
6|Harrison|Reed|M||||ENG|76
7|Gonzalo|Garcia|F||||ESP|74
8|Cesar|Palacios|M||||ESP|70
9|Rodrigo|Muniz|F||||BRA|79
10|Tom|Cairney|M||||SCO|76
11|Kevin||F||||BRA|77
14|Oscar|Bobb|F||||NOR|80
15|Hugo|Larsson|M||||SWE|81
16|Sander|Berge|M||||NOR|80
17|Alex|Iwobi|M||||NGA|81
18|Jonah|Kusi-Asare|F||||SWE|71
19|Shea|Charles|M||||NIR|74
20|Manuel|Angel|M||||ESP|70
21|Timothy|Castagne|D||||BEL|78
22|David|Affengruber|D||||AUT|77
23|Benjamin|Lecomte|G||||FRA|74
24|Josh|King|M||||ENG|70
30|Ryan|Sessegnon|D||||ENG|77
32|Emile|Smith Rowe|M||||ENG|81
33|Antonee|Robinson|D||||USA|82
35|Macaulay|Zepa|D||||ENG|62
36|Alex|Borto|G||||USA|62
39|Michael|Allen|M||||ENG|62
44|Luc|De Fougerolles|D||||CAN|67`,
HUL:`1|Jack|Butland|G||||ENG|77
2|Lewie|Coyle|D||||ENG|74
3|Ryan|Giles|D||||ENG|75
4|Charlie|Hughes|D||||ENG|73
5|Hidemasa|Morita|M||||JPN|79
6|Semi|Ajayi|D||||NGA|75
7|Sorba|Thomas|F||||WAL|76
8|Eliot|Matazo|M||||BEL|74
9|Oliver|McBurnie|F||||SCO|77
10|Mohamed|Belloumi|F||||ALG|75
11|Joe|Gelhardt|F||||ENG|74
12|Dillon|Phillips|G||||ENG|68
14|Jens|Hjerto-Dahl|M||||NOR|70
15|John|Egan|D||||IRL|75
17|Paddy|McNair|D||||NIR|75
18|Brooke|Norton-Cuffy|D||||ENG|76
19|Konstantinos|Tzolakis|G||||GRE|77
21|Elliot|Stroud|M||||ENG|68
22|Lucas|Herrington|D||||ENG|62
23|Matt|Targett|D||||ENG|75
25|Matt|Crooks|M||||ENG|74
27|Regan|Slater|M||||ENG|73
28|Ilyas|Ansah|F||||GER|71
29|Lucas|Gourna-Douath|M||||FRA|76
32|Nobel|Mendy|D||||SEN|72
33|Abdulkadir|Omur|M||||TUR|75
42|Tim|Iroegbunam|M||||ENG|75
50|Mohamed-Ali|Cho|F||||FRA|76`,
IPS:`1|Alex|Palmer|G||||ENG|75
2|Darnell|Furlong|D||||ENG|75
3|Leif|Davis|D||||ENG|80
4|Cedric|Kipre|D||||CIV|76
5|Azor|Matusiwa|M||||NED|77
6|Issa|Diop|D||||FRA|77
7|Abdul|Fatawu|F||||GHA|79
8|Sindre|Egeli|F||||NOR|72
9|Zian|Flemming|M||||NED|78
10|Julio|Enciso|F||||PAR|79
11|Jaden|Philogene|F||||ENG|80
12|Florentino||M||||POR|79
14|Jack|Taylor|M||||IRL|75
19|Emersonn||F||||BRA|70
20|Kasey|McAteer|F||||IRL|75
23|Sasa|Lukic|M||||SRB|77
24|Jacob|Greaves|D||||ENG|77
25|Exequiel|Palacios|M||||ARG|82
26|Dara|OShea|D||||IRL|77
27|David|Button|G||||ENG|67
28|Christian|Walton|G||||ENG|72
29|Chuba|Akpom|F||||NGA|75
32|Marcelino|Nunez|M||||CHI|76
33|Anis|Mehmeti|F||||ALB|76
37|Kjell|Scherpen|G||||NED|74
38|Daizen|Maeda|F||||JPN|79
42|Abdoul|Ouattara|F||||CIV|72
47|Jack|Clarke|F||||ENG|77`,
LEE:`1|James|Trafford|G||||ENG|80
2|Jayden|Bogle|D||||ENG|77
3|Gabriel|Gudmundsson|D||||SWE|77
4|Ethan|Ampadu|M||||WAL|80
5|Tarik|Muharemovic|D||||BIH|75
6|Joe|Rodon|D||||WAL|78
7|Daniel|James|F||||WAL|79
8|Sean|Longstaff|M||||ENG|77
9|Dominic|Calvert-Lewin|F||||ENG|79
10|Harry|Wilson|F||||WAL|80
11|Brenden|Aaronson|M||||USA|77
14|Lukas|Nmecha|F||||GER|76
15|Jaka|Bijol|D||||SVN|79
16|Michael|Zetterer|G||||GER|76
18|Anton|Stach|M||||GER|79
19|Noah|Okafor|F||||SUI|79
21|Alex|Cairns|G||||ENG|65
22|Ao|Tanaka|M||||JPN|78
23|Jean-Matteo|Bahoya|F||||FRA|73
24|James|Justin|D||||ENG|77
26|Melvin|Bard|D||||FRA|77
30|Nico|Elvedi|D||||SUI|79
44|Ilia|Gruev|M||||BUL|76
48|Rory|Mahady|G||||SCO|61
50|Alfie|Cresswell|D||||ENG|63
65|Jayden|Lienou|D||||ENG|61
72|Callum|Mills|M||||ENG|60`,
NEW:`1|Nick|Pope|G|34|190||ENG|82
2|Tino|Livramento|D|24|183||ENG|81
3|Lewis|Hall|D||||ENG|82
4|Sven|Botman|D|26|193||NED|82
5|Fabian|Schar|D|35|185||SUI|80
6|Nico|Gonzalez|M|24|188||ESP|80
7|Joelinton|Cássio|M|30|185||BRA|82
8|Aladji|Bamba|M|20|180||CIV|68
9|Yoane|Wissa|F|30|175||COD|82
10|William|Osula|F|23|180||DEN|75
11|Harvey|Barnes|F|29|175||ENG|81
12|Malick|Thiaw|D|25|193||GER|80
14|Sean|Steur|M|18|183||NED|68
17|Bazoumana|Toure|F|20|178||CIV|75
19|Anthony|Elanga|F|24|178||SWE|81
20|Matias|Fernandez-Pardo|F|21|183||BEL|77
21|Lukas|Hornicek|G|24|198||CZE|73
23|Jacob|Murphy|F|31|178||ENG|78
24|Ewen|Jaouen|G|20|201||FRA|68
28|Joe|Willock|M|27|178||ENG|79
29|Mark|Gillespie|G|34|193||ENG|65
31|Aidan|Harris|G||||ENG|60
33|Dan|Burn|D|34|201||ENG|78
37|Amar|Dedic|D|24|180||BIH|77
41|Jacob|Ramsey|M|25|180||ENG|80
51|Leo|Shahar|D||||ISR|63
67|Lewis|Miley|M|20|185||ENG|78`,
NFO:`2|Ousmane|Diomande|D||||CIV|80
3|Neco|Williams|D||||WAL|78
4|Morato||D||||BRA|77
5|Murillo||D||||BRA|83
6|Ibrahim|Sangare|M||||CIV|79
7|Callum|Hudson-Odoi|F||||ENG|80
8|Nicolas|Dominguez|M||||ARG|78
9|Chris|Wood|F||||NZL|81
10|Morgan|Gibbs-White|M||||ENG|84
11|Igor|Jesus|F||||BRA|78
12|John|Victor|G||||BRA|75
14|Dan|Ndoye|F||||SUI|80
15|Arnaud|Kalimuendo|F||||FRA|79
19|Liam|Delap|F||||ENG|80
21|Xaver|Schlager|M||||AUT|81
22|Ryan|Yates|M||||ENG|77
23|Jair|Cunha|D||||BRA|71
24|James|McAtee|M||||ENG|77
25|Luca|Netz|D||||GER|75
26|Matz|Sels|G||||BEL|81
27|Daniel|Munoz|D||||COL|80
31|Nikola|Milenkovic|D||||SRB|82
33|Steven|Benda|G||||GER|70
34|Ola|Aina|D||||NGA|80
37|Nicolo|Savona|D||||ITA|75
44|Zach|Abbott|D||||ENG|65
63|Aaron|Bott|D||||ENG|60`,
SUN:`4|Kevin|Danso|D||||AUT|78
5|Dan|Ballard|D||||NIR|77
6|Dayann|Methalie|D||||FRA|66
7|Chemsdine|Talbi|F||||MAR|75
8|Alan|Browne|M||||IRL|77
9|Brian|Brobbey|F||||NED|80
10|Nilson|Angulo|F||||ECU|74
11|Chris|Rigg|M||||ENG|78
12|Thomas|Meunier|D||||BEL|77
13|Luke|O'Nien|D||||ENG|75
14|Romaine|Mundle|F||||ENG|75
15|Omar|Alderete|D||||PAR|78
17|Reinildo|Mandava|D||||MOZ|77
18|Wilson|Isidor|F||||FRA|78
19|Habib|Diarra|M||||SEN|80
20|Nordi|Mukiele|D||||FRA|79
21|Simon|Moore|G||||ENG|65
22|Robin|Roefs|G||||NED|77
27|Noah|Sadiki|M||||COD|78
28|Enzo|Le Fee|M||||FRA|81
29|Jules|Ahoka|F||||FRA|65
31|Melker|Ellborg|G||||SWE|65
32|Trai|Hume|D||||NIR|78
34|Granit|Xhaka|M||||SUI|83
37|Jocelin|Ta Bi|F||||CIV|68
39|Malick|Fofana|F||||BEL|80
57|Tymur|Tutierov|F||||UKR|65`,
TOT:`3|Andy|Robertson|D|32|178||SCO|82
4|Tosin|Adarabioyo|D|29|196||ENG|78
5|Marcos|Senesi|D|29|185||ARG|80
6|Jan|Paul van Hecke|D|26|188||NED|80
7|Xavi|Simons|M|23|178||NED|84
8|Conor|Gallagher|M|26|183||ENG|81
10|James|Maddison|M|30|175||ENG|83
11|Mathys|Tel|F|21|183||FRA|79
13|Destiny|Udogie|D|24|185||ITA|81
14|Archie|Gray|M|20|188||ENG|78
15|Lucas|Bergvall|M|20|188||SWE|80
16|Sandro|Tonali|M|26|180||ITA|84
17|Savio||F|22|178||BRA|81
18|Mateus|Fernandes|M|22|178||POR|78
19|Dominic|Solanke|F|29|188||ENG|81
20|Mohammed|Kudus|F|26|178||GHA|82
21|Dejan|Kulusevski|F|26|185||SWE|83
22|Omar|Marmoush|F|27|180||EGY|83
23|Pedro|Porro|D|27|173||ESP|84
27|Mykhailo|Mudryk|F|25|175||UKR|78
28|Wilson|Odobert|F|22|183||FRA|77
30|Rodrigo|Bentancur|M|29|188||URU|80
31|Antonin|Kinsky|G|23|190||CZE|76
33|Ben|Davies|D|33|180||WAL|76
37|Micky|van de Ven|D|25|193||NED|83
39|Martin|Dubravka|G|37|190||SVK|76
40|Brandon|Austin|G|27|188||ENG|65
47|Mikey|Moore|F||||ENG|72
51|Jacob|Knightbridge|G||||ENG|60
68|Luca|Williams-Barnett|F|18|178||ENG|62`};
SQUADS.RMA=`1|Thibaut|Courtois|G|34|201||BEL|86
2|Dani|Carvajal|D|34|173||ESP|80
3|Éder|Militão|D|28|185||BRA|82
22|Antonio|Rüdiger|D|33|191||GER|84
12|Trent|Alexander-Arnold|D|28|175||ENG|85
14|Aurélien|Tchouaméni|M|26|188||FRA|84
8|Federico|Valverde|M|28|183||URU|87
5|Jude|Bellingham|M|23|185||ENG|89
7|Vinícius|Júnior|F|26|175||BRA|88
9|Kylian|Mbappé|F|28|178||FRA|91
11|Rodrygo|Rodrygo|F|25|175||BRA|84
13|Andriy|Lunin|G|27|191||UKR|78
26|Fran|González|G|21|201||ESP|70
34|Sergio|Mestre|G|21|193||ESP|65
4|David|Alaba|D|34|180||AUT|74
17|Lucas|Vázquez|D|35|173||ESP|70
20|Fran|García|D|27|170||ESP|75
23|Ferland|Mendy|D|31|180||FRA|76
24|Dean|Huijsen|D|21|196||ESP|79
29|Youssef|Lekhedim|D|21|175||MAR|62
31|Jacobo|Ramón|D|21|196||ESP|60
33|Rafael|Obrador|D|22|180||ESP|58
35|Marvel|Marvel|D|23|183||ESP|58
35|Raúl|Asencio|D|23|183||ESP|74
41|Jesús|Fortea|D|19|175||ESP|55
43|Diego|Aguado|D|19|180||ESP|55
15|Arda|Güler|M|21|175||TUR|82
6|Eduardo|Camavinga|M|24|183||FRA|83
10|Luka|Modric|M|41|173||CRO|80
19|Dani|Ceballos|M|30|178||ESP|74
21|Brahim|Díaz|M|27|170||MAR|79
36|Chema|Andrés|M|21|191||ESP|55
50|Mario|Martín|M|22|178||ESP|58
24|Reiner|Reiner|M|24|185||BRA|60
16|Endrick|Endrick|F|20|173||BRA|80
30|Gonzalo|García|F|22|183||ESP|74
34|Álvaro|Rodríguez|F|22|193||URU|70
44|Víctor|Muñoz|F|23|173||ESP|66`;
SQUADS.BAR=`1|Joan|García|G|25|193||ESP|84
23|Jules|Koundé|D|28|180||FRA|84
5|Pau|Cubarsí|D|19|183||ESP|85
24|Eric|García|D|25|180||ESP|80
3|Alejandro|Balde|D|23|178||ESP|81
16||Rodri|M|30|191||ESP|89
8||Pedri|M|23|175||ESP|89
7|Fermín|López|M|23|175||ESP|83
10|Lamine|Yamal|F|19|178||ESP|92
9|Gabriel|Jesus|F|29|175||BRA|80
11||Raphinha|F|29|175||BRA|88
13|Wojciech|Szczesny|G|36|196||POL|78
25|Dominik|Livakovic|G|31|188||CRO|78
31|Eder|Aller|G|19|193||ESP|60
35|Iker|Rodríguez|G|18|||ESP|55
2|João|Cancelo|D|32|183||POR|81
12|Xavi|Espart|D|19|175||ESP|68
15|Andreas|Christensen|D|30|188||DEN|80
18|Gerard|Martín|D|24|185||ESP|76
33|Jordi|Pesquer|D|17|||ESP|55
40|Guillem|Víctor|D|19|||ESP|55
41|Álex|Campos|D|18|||ESP|55
4|Brian|Fariñas|M|20|||ESP|60
6||Gavi|M|22|175||ESP|82
20|Dani|Olmo|M|28|183||ESP|84
21|Frenkie|de Jong|M|29|180||NED|84
22|Marc|Bernal|M|19|193||ESP|76
30|Ebrima|Tunkara|M|16|||ESP|55
32|Orian|Goren|M|17|||ISR|55
14|Karim|Adeyemi|F|24|180||GER|80
17|Anthony|Gordon|F|25|183||ENG|82
19|Roony|Bardghji|F|21|173||SWE|76
27|Jesse|Bisiwu|F|18|180||BEL|60
29|Hamza|Abdelkarim|F|18|183||EGY|60`;
SQUADS.ATM=`13|Jan|Oblak|G|33|188||SVN|86
18|Marc|Pubill|D|23|191||ESP|78
24|Robin|Le Normand|D|30|188||ESP|81
17|Dávid|Hancko|D|29|188||SVK|81
22|Alejandro|Grimaldo|D|31|170||ESP|84
6||Koke|M|34|175||ESP|80
8|Pablo|Barrios|M|23|183||ESP|83
10|Álex|Baena|M|25|175||ESP|83
19|Julián|Álvarez|F|26|170||ARG|88
9|Alexander|Sørloth|F|31|196||NOR|82
20|Giuliano|Simeone|F|24|173||ARG|80
1|Juan|Musso|G|32|191||ARG|76
25|Salvi|Esquivel|G|21|191||ESP|60
21|Cristian|Romero|D|28|185||ARG|84
26|Romeo|Hueso|D|||||50
27|Jorge|Domínguez|D|17|||ESP|55
30|Daniel|Martinez|D|22|185||ESP|58
32|Arnau|Solà|D|23|178||ESP|60
45|Javier|Gil|D|20|193||ESP|55
46|Jorge|Castillo|D|20|180||URU|55
3|Obed|Vargas|M|21|175||MEX|70
4|Rodrigo|Mendoza|M|21|183||ESP|72
5|Johnny|Cardoso|M|25|185||USA|77
7|Lee|Kang-In|M|25|173||KOR|80
14|Marcos|Llorente|M|31|183||ESP|81
23|Morten|Hjulmand|M|27|185||DEN|82
11|Ademola|Lookman|F|29|175||NGA|82
15|Jonathan|David|F|26|178||CAN|81
16|Arnau|Ortiz|F|25|175||ESP|70
29|Miguel|Cubo|F|18|||ESP|52
43|Marc|Domenech|F|20|183||ESP|55`;
const E=()=>Store.data.epl||(Store.data.epl={club:0,opp:13,form:'4-3-3',xi:{},cap:{},round:0,tab:{},sc:{},rosters:{}});
const full=i=>!!(E().rosters[EPL[i].code]||SQUADS[EPL[i].code]);
function roster(i){const c=ALL[i];if(c.list)return c.list;const src=E().rosters[c.code]||SQUADS[c.code];
 if(src)return src.trim().split('\n').map(l=>{const[num,first,last,pos,age,h,foot,nat,r]=l.split('|');return{num:+num,first:last?first:'',last:last||first,pos,age:age?+age:null,h:h?+h:null,foot:foot||'',nat:nat||'',r:cl(+r||c.r,1,99)}});
 return Array.from({length:18},(_,k)=>({num:k+1,first:'Игрок',last:'№'+(k+1),pos:'GDDDDMMMFFFGDDMMFF'[k],r:c.r-(k>10?5:0)}))}
const defaultXI=i=>{const l=roster(i),out=[];for(const[p,n]of[['G',1],['D',4],['M',3],['F',3]]){for(let k=0;k<l.length&&out.filter(j=>l[j].pos===p).length<n;k++)if(l[k].pos===p&&!out.includes(k))out.push(k)}for(let k=0;k<l.length&&out.length<11;k++)if(!out.includes(k))out.push(k);return out.slice(0,11)};
const xi=i=>{const l=roster(i),n=l.length,v=E().xi[ALL[i].code],valid=v&&v.length===11&&new Set(v).size===11&&v.every(k=>Number.isInteger(k)&&k>=0&&k<n)&&v.filter(k=>l[k].pos==='G').length===1;return valid?v:defaultXI(i)};
const OFF={G:[-25,-40,-15,-35,0,-5],D:[-3,-20,-7,-10,2,1],M:[-4,-7,2,0,-8,-6],F:[1,1,-6,1,-35,-4]};
const stats=q=>{const o=OFF[q.pos]||OFF.M,v=k=>cl(q.r+o[k],1,99);return{speed:v(0),accel:v(0),shot:v(1),pass:v(2),drib:v(3),def:q.pos==='G'?q.r:v(4),str:v(5),stam:q.r}};
// собственные эмблемы (не официальные)
const badge=(c,s=26)=>`<svg width="${s}" height="${s}" viewBox="0 0 40 44" style="vertical-align:middle"><path d="M3 3h34v24L20 42 3 27z" fill="${c.home}" stroke="#ffd23f" stroke-width="3"/><path d="M3 29h34L20 42z" fill="${c.away}"/><text x="20" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#fff" stroke="#000" stroke-width="2.5" paint-order="stroke">${c.code}</text></svg>`;
const fixtureOf=(club,round)=>{const q=pairs(EPL.map((c,i)=>i),round%19).find(q=>q.includes(club));const home=(q[0]===club)===(round<19);return{opp:q[0]===club?q[1]:q[0],home}};
function eplRecord(a,b,x,y){const t=E().tab;for(const[i,f,g]of[[a,x,y],[b,y,x]]){const r=t[i]||(t[i]=[0,0,0,0,0]);r[f>g?0:f===g?1:2]++;r[3]+=f;r[4]+=g}}
const scorer=(i,q,k)=>{const key=EPL[i].code+' '+q.first+' '+q.last,v=E().sc[key]||(E().sc[key]=[0,0]);v[k]++};
function simGoals(i,n){const l=xi(i).map(k=>roster(i)[k]),w=l.map(q=>({G:0,D:1,M:4,F:10})[q.pos]*q.r);for(let g=0;g<n;g++){const a=pick(w);scorer(i,l[a],0);if(Math.random()<.7)scorer(i,l[(a+1+Math.random()*10|0)%11],1)}}
function eplRound(my,opp,x,y,played){const c=E(),done=new Set([my,opp]);eplRecord(my,opp,x,y);
 if(!played){simGoals(my,x);simGoals(opp,y)}
 for(let i=0;i<20;i++){if(done.has(i))continue;const f=fixtureOf(i,c.round);done.add(i).add(f.opp);const a=goalsFor(EPL[i].r,EPL[f.opp].r),b=goalsFor(EPL[f.opp].r,EPL[i].r);eplRecord(i,f.opp,a,b);simGoals(i,a);simGoals(f.opp,b)}
 c.round++;Store.save()}
// внешность по референсу
const HAALAND={h:195,build:2,sh:2,chest:2,legs:2,arm:2,thigh:2,head:2,skin:1,eye:1,eyeSize:0,brow:0,nose:2,mouth:1,ear:2,mark:0,hair:-1,hairC:3,beard:0,boots:0,socks:2,thermal:0,wrist:0,tape:0,band:0,tattoo:0,celeb:0,stride:1,swing:1.15,bun:true};
// матч: реальные игроки в форме своих клубов
function dress(p,q,i,color,slot){const c=E(),old=p.m,code=ALL[i].code,L=randomLook(code+q.first+q.last,q.pos==='G'?'gk':'');if(q.h)L.h=q.h;if(code==='MCI'&&q.num===9)Object.assign(L,HAALAND);const city=code==='MCI'&&color===ALL[i].home&&slot;
 const m=makePlayer({last:q.last,num:q.num,shirt:slot?color:'#d9ff3d',trim:city?'#1c2c5b':color==='#f4f4f4'?'#111111':'#ffffff',shorts:city?'#f4f4f4':color,socks:city?color:undefined,gk:!slot,cap:roster(i)[c.cap[code]]?.num===q.num,look:L});
 m.position.copy(old.position);m.rotation.order='YXZ';m.rotation.y=old.rotation.y;m.scale.setScalar(1.25*L.h/180);scene.add(m);actors[actors.indexOf(old)]=m;dispose(old);p.m=m;p.s=stats(q);p.who=q;p.club=i}
let lineup=null;
const start0=startMatch;startMatch=()=>{start0();if(!fixture?.epl)return;
 M.ps.forEach(p=>{const i=fixture.ids[p.t],slot=p.i;dress(p,roster(i)[xi(i)[slot]],i,fixture.kit[p.t],slot)});M.hero=M.ps[9]};
function eplPlay(friendly){const c=E(),f=friendly?{opp:c.opp,home:true}:fixtureOf(c.club,c.round);if(f.opp===c.club)return;
 const A=EPL[c.club],B=EPL[f.opp],kit=[f.home?A.home:A.away,f.home?B.away:B.home];Store.data.form=c.form;
 fixture={epl:true,friendly,ids:[c.club,f.opp],kit,c:[A,B].map((k,t)=>({name:k.code,r:k.r,c1:kit[t],c2:kit[t]}))};go('quick')}
const end0=endFixture;endFixture=()=>{if(!fixture?.epl)return end0();const f=fixture,s=M.score;
 if(!f.friendly){for(const p of M.ps){for(let n=0;n<p.g;n++)scorer(p.club,p.who,0);for(let n=0;n<p.a;n++)scorer(p.club,p.who,1)}eplRound(f.ids[0],f.ids[1],s[0],s[1],true)}
 fixture=null;go('epl')};
// замены во время паузы
let subOut=null,subs=0;
function subUI(){const i=fixture.ids[0],l=roster(i),on=M.ps.slice(0,11).map(p=>p.who.num);
 $('over').innerHTML=`<div class="modal"><h2>Замены (${subs}/5)</h2><p>${subOut===null?'Кого убрать?':'Кто выйдет?'}</p>${(subOut===null?M.ps.slice(0,11).map((p,k)=>[k,p.who]):l.map((q,k)=>[k,q]).filter(([,q])=>!on.includes(q.num)&&!M.off.includes(q.num))).map(([k,q])=>`<button data-sub="${k}">${q.num} ${esc(q.last)} · ${q.pos} ${q.r}</button>`).join('')}<button data-act="resume">Готово</button></div>`}
const over0=overlay;overlay=(...a)=>{over0(...a);if(a[2]==='resume'&&fixture?.epl){const b=ui.querySelector?.('.modal button');b?.insertAdjacentHTML('afterend','<button data-sub="open">Замены</button>')}};
// ----- экран лиги -----
let eTab='main';
const eb=(a,l,cls='')=>`<button class="${cls}" data-e="${a}">${l}</button>`;
const clubSelect=(k,l)=>`<label>${l}<select data-ec="${k}">${EPL.map((c,i)=>`<option value="${i}" ${E()[k]===i?'selected':''}>${c.name}</option>`).join('')}</select></label>`;
function eplUI(){const c=E(),A=EPL[c.club],l=roster(c.club),on=xi(c.club);let h='';
 const note=full(c.club)?'':'<p>⚠️ Настоящий состав этого клуба ещё не внесён: играют безымянные игроки. Добавить его можно внизу вкладки «Состав».</p>';
 if(eTab==='main'){const f=c.round<38&&fixtureOf(c.club,c.round);h=`${clubSelect('club','Ваш клуб')}<p>${badge(A,44)} ${A.stadium} · сила ${A.r}</p>${note}<label>Схема<select data-ec="form">${Object.keys(FORMS).map(k=>`<option ${c.form===k?'selected':''}>${k}</option>`).join('')}</select></label>`+(f?`<p>Тур ${c.round+1}/38: ${badge(EPL[f.opp])} <b>${EPL[f.opp].name}</b> (${f.home?'дома':'в гостях'})</p>${eb('play','Играть тур','main')} ${eb('sim','Симулировать')}`:`<p>Сезон окончен.</p>${eb('new','Новый сезон','main')}`)+clubSelect('opp','Товарищеский матч')+eb('friendly','Играть товарищеский')}
 if(eTab==='squad')h=note+`<p>Нажмите на запасного, затем на игрока основы, чтобы поменять их. Ⓒ назначает капитана. Оценки предварительные.</p><table>${[...on,...l.map((q,k)=>k).filter(k=>!on.includes(k))].map((k,n)=>{const q=l[k],s=stats(q);return`<tr class="${n<11?'me':''}"><td>${eb('p:'+k,q.num+' '+esc(q.last))}<td>${q.pos} <b>${q.r}</b><td>${q.age??'—'} л, ${q.h??'—'} см, ${q.foot||'—'}, ${q.nat||'—'}<br>Ск ${s.speed} Уд ${s.shot} Пс ${s.pass} Др ${s.drib} Зщ ${s.def} Сл ${s.str} · пот. ${Math.min(99,q.r+Math.max(0,25-(q.age||25)))}<td>${eb('c:'+k,'Ⓒ',c.cap[A.code]===k?'on':'')}`}).join('')}</table><p>Свой состав: по строке на игрока<br>номер|имя|фамилия|G,D,M,F|возраст|рост|R/L|страна|оценка<br>Первые 11 — основа, начиная с вратаря.</p><textarea id="imp" rows="4" style="width:100%"></textarea>${eb('import','Загрузить состав')}`;
 if(eTab==='table'){const pts=i=>{const r=c.tab[i]||[0,0,0,0,0];return r[0]*3+r[1]},gd=i=>c.tab[i]?c.tab[i][3]-c.tab[i][4]:0;h=`<p>Таблица вашего сезона в игре.</p><table><tr><th>#<th>Клуб<th>В<th>Н<th>П<th>ГЗ<th>ГП<th>О</tr>${EPL.map((k,i)=>i).sort((a,b)=>pts(b)-pts(a)||gd(b)-gd(a)).map((i,n)=>`<tr class="${i===c.club?'me':''}"><td>${n+1}<td>${badge(EPL[i],20)} ${EPL[i].code}<td>${(c.tab[i]||[0,0,0,0,0]).join('<td>')}<td><b>${pts(i)}</b>`).join('')}</table>`}
 if(eTab==='cal')h=Array.from({length:38},(_,r)=>{const f=fixtureOf(c.club,r);return`${r<c.round?'✓':r+1+'.'} ${EPL[f.opp].name} (${f.home?'д':'г'})`}).join('<br>')+'<p>Порядок туров игровой, не официальный.</p>';
 if(eTab==='stat')h=[['Бомбардиры',0],['Ассистенты',1]].map(([t,k])=>`<p><b>${t}</b><br>${Object.entries(c.sc).filter(x=>x[1][k]).sort((a,b)=>b[1][k]-a[1][k]).slice(0,10).map(([n,v],i)=>`${i+1}. ${esc(n)}: ${v[k]}`).join('<br>')||'Пока нет.'}</p>`).join('');
 ui.innerHTML=`<div class="panel full"><h2>${badge(A)} Премьер-лига 26/27</h2><div class="tabs">${[['main','Матч'],['squad','Состав'],['table','Таблица'],['cal','Календарь'],['stat','Статы']].map(([k,n])=>eb('tab:'+k,n,eTab===k?'on':'')).join('')}</div>${h}<p>${back}</p></div>`}
let picked=null;
Screens.epl={enter(){fixture=null;view(0,0,0,90,.7,.5);eplUI()}};
ui.addEventListener('change',e=>{const k=e.target.dataset?.ec;if(!k)return;E()[k]=k==='form'?e.target.value:+e.target.value;Store.save();eplUI()});
ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const sb=b.dataset.sub;
 if(sb){if(sb==='open'){subOut=null}else if(subOut===null)subOut=+sb;else if(subs<5){const p=M.ps[subOut];M.off.push(p.who.num);dress(p,roster(p.club)[+sb],p.club,fixture.kit[0],subOut);subs++;subOut=null}return subUI()}
 if(!b.dataset.e)return;const[a,v]=b.dataset.e.split(':'),c=E(),code=EPL[c.club].code;
 if(a==='tab'){eTab=v;picked=null}
 if(a==='play'||a==='friendly')return eplPlay(a==='friendly');
 if(a==='sim'){const f=fixtureOf(c.club,c.round);eplRound(c.club,f.opp,goalsFor(EPL[c.club].r,EPL[f.opp].r),goalsFor(EPL[f.opp].r,EPL[c.club].r))}
 if(a==='new')Object.assign(c,{round:0,tab:{},sc:{}});
 if(a==='c')c.cap[code]=+v;
 if(a==='p'){const on=[...xi(c.club)],k=+v;if(picked===null)picked=k;else{const i=on.indexOf(picked),j=on.indexOf(k);if(i<0&&j>=0)on[j]=picked;else if(j<0&&i>=0)on[i]=k;else if(i>=0&&j>=0)[on[i],on[j]]=[on[j],on[i]];c.xi[code]=on;picked=null}}
 if(a==='import'){const t=$('imp').value.trim(),rows=t.split('\n');if(rows.length<11||rows.some(r=>r.split('|').length<9))return void($('imp').placeholder='Нужно минимум 11 строк по 9 полей.',$('imp').value='');c.rosters[code]=t.replace(/[<>"]/g,'');delete c.xi[code];delete c.cap[code]}
 Store.save();eplUI()});
const go1=go;go=(n,a)=>{if(n==='quick'){subs=0;subOut=null}go1(n,a);if(n==='quick')M.off=[]};

// ===== ЛИГИ В БЫСТРОМ МАТЧЕ И КАРЬЕРЕ =====
const FIC=CLUBS.map(c=>({...c}));
const asList=l=>{const q=l.map(p=>{const[first,...last]=p.name.split(' ');return{num:0,first,last:last.join(' '),pos:'GDMF'[POS.indexOf(p.pos)],r:p.r}});
 const order=[0,2,3,4,5,7,8,9,12,13,14];return order.concat(q.map((x,i)=>i).filter(i=>!order.includes(i))).map((i,n)=>({...q[i],num:n+1}))};
const LIGA=`BAR|Barcelona|Camp Nou|#a50044|#004d98|88
RMA|Real Madrid|Santiago Bernabéu|#f4f4f4|#1d2a4a|88
ATM|Atlético Madrid|Metropolitano|#c8102e|#1a2c5b|84
ATH|Athletic Club|San Mamés|#c8102e|#f4f4f4|80
VIL|Villarreal|Estadio de la Cerámica|#f7d117|#1b5ea7|79
BET|Real Betis|Benito Villamarín|#0b8c3a|#f4f4f4|78
RSO|Real Sociedad|Reale Arena|#0067b1|#f4f4f4|79
SEV|Sevilla|Ramón Sánchez-Pizjuán|#f4f4f4|#d7001d|78
VAL|Valencia|Mestalla|#f4f4f4|#111111|77
GET|Getafe|Coliseum Alfonso Pérez|#1f5fa8|#f4f4f4|75
CEL|Celta Vigo|Balaídos|#8dc4e8|#f4f4f4|75
ALA|Alavés|Mendizorrotza|#1f5fa8|#ffffff|74
OSA|Osasuna|El Sadar|#d7001d|#101010|74
ELC|Elche|Martínez Valero|#00a651|#f4f4f4|72
LEV|Levante|Ciutat de València|#d7001d|#1f3a93|72
ESP|Espanyol|RCDE Stadium|#1a5fb4|#f4f4f4|75
RAY|Rayo Vallecano|Estadio de Vallecas|#e30613|#ffffff|75
MAL|Málaga|La Rosaleda|#1e5799|#ffffff|72
RAC|Racing Santander|El Sardinero|#1b7a3e|#f4f4f4|72
DEP|Deportivo La Coruña|Riazor|#2d8bd0|#f4f4f4|71`.split('\n').map(l=>{const[code,name,stadium,home,away,r]=l.split('|');return{code,name,stadium,home,away,r:+r}});
const ALL=[...EPL,
 ...FIC.map((c,i)=>({code:'В'+(i+1),name:c.name,stadium:c.stadium,home:c.c1,away:c.c2,r:c.r,list:asList(squad(i))})),
 ...FOREIGN.map((c,i)=>({code:'З'+(i+1),name:c.name,stadium:c.name+' Арена',home:c.c1,away:'#f4f4f4',r:c.r,list:Array.from({length:16},(_,k)=>({num:k+1,first:'Игрок',last:'№'+(k+1),pos:'GDDDDMMMFFFGDMMF'[k],r:c.r}))})),...LIGA];
const span=(a,n)=>Array.from({length:n},(_,i)=>a+i);
const PICK=[['Свободный матч',[]],['Английская Премьер-лига',span(0,20)],['Высшая лига',span(20,20)],['Островная лига',span(40,8)],['Южная лига',span(48,8)],['Ла Лига',span(ALL.length-LIGA.length,LIGA.length)]];
const Q=()=>Store.data.qm||(Store.data.qm={l:1,c:0,ol:1,o:13});
const sel=(k,label,items,val)=>`<label>${label}<select data-q="${k}">${items.map(([v,n])=>`<option value="${v}" ${v===val?'selected':''}>${n}</option>`).join('')}</select></label>`;
const setup1=Screens.setup.enter;Screens.setup.enter=()=>{setup1();const q=Q(),first=ui.querySelector?.('.panel label');if(!first)return;
 const leagues=PICK.map(([n],i)=>[i,n]),clubs=l=>PICK[l][1].map(i=>[i,ALL[i].name+' · '+ALL[i].r]);
 first.insertAdjacentHTML('beforebegin',sel('l','Ваша лига',leagues,q.l)+(q.l?sel('c','Ваш клуб',clubs(q.l),q.c)+sel('ol','Лига соперника',leagues.slice(1),q.ol)+sel('o','Соперник',clubs(q.ol),q.o):''));
 const start=ui.querySelector('[data-go=quick]');if(q.l){start.removeAttribute('data-go');start.dataset.qm=1;
  if(q.l===1)start.parentNode.insertAdjacentHTML('afterend','<button data-qm="squad">Состав и сезон АПЛ</button>')}};
function quickPlay(){const q=Q(),A=ALL[q.c],B=ALL[q.o];if(q.c===q.o)return;const kit=[A.home,B.home===A.home?B.away:B.home];
 fixture={epl:true,quick:true,friendly:true,ids:[q.c,q.o],kit,c:[A,B].map((k,t)=>({name:k.name,r:k.r,c1:kit[t],c2:kit[t]}))};go('quick')}
const end1=endFixture;endFixture=()=>{if(!fixture?.quick)return end1();fixture=null;go('setup')};
ui.addEventListener('change',e=>{const k=e.target.dataset?.q;if(!k)return;const q=Q();q[k]=+e.target.value;
 if(k==='l'&&q.l)q.c=PICK[q.l][1][0];if(k==='ol')q.o=PICK[q.ol][1][0];if(q.c===q.o&&q.l)q.o=PICK[q.ol][1].find(i=>i!==q.c);Store.save();Screens.setup.enter()});
// ----- карьера -----
function applyLeague(league){
 const epl=league==='epl',order=span(0,20).sort((a,b)=>EPL[a].r-EPL[b].r);
 CLUBS.forEach((c,i)=>{delete c.ei;const e=EPL[order[i]];Object.assign(c,epl?{name:e.name,r:e.r,c1:e.home,c2:e.away,stadium:e.stadium,seats:0,budget:+(Math.pow(e.r/50,8)*4).toFixed(1),ei:order[i]}:FIC[i])});
 LEAGUES[0][0]=COMP.L=epl?'Премьер-лига':'Высшая лига';
}
const squad0=squad;squad=i=>CLUBS[i].ei===undefined?squad0(i):roster(CLUBS[i].ei).map(q=>({name:q.first+' '+q.last,pos:POS['GDMF'.indexOf(q.pos)],r:q.r}));
const new0=newCareer;newCareer=()=>{applyLeague('fic');new0();C().pick=true;Store.save()};
let chosen={league:'epl',club:0};
function pickUI(){const list=chosen.league==='epl'?span(0,20).sort((a,b)=>EPL[a].r-EPL[b].r).map((e,i)=>[i,EPL[e].name+' · '+EPL[e].r]):FIC.map((c,i)=>[i,c.name+' · '+c.r]);
 ui.innerHTML=`<div class="panel"><h2>Где начать карьеру?</h2><label>Лига<select data-cp="league"><option value="epl" ${chosen.league==='epl'?'selected':''}>Английская Премьер-лига</option><option value="fic" ${chosen.league==='fic'?'selected':''}>Высшая лига</option></select></label><label>Клуб<select data-cp="club">${list.map(([v,n])=>`<option value="${v}" ${v===chosen.club?'selected':''}>${n}</option>`).join('')}</select></label><p>В сильном клубе новичку труднее попасть в основу.</p><button class="main" data-qm="career">Подписать контракт</button> ${back}</div>`}
ui.addEventListener('change',e=>{const k=e.target.dataset?.cp;if(!k)return;if(k==='league')chosen={league:e.target.value,club:0};else chosen.club=+e.target.value;pickUI()});
function signCareer(){const c=C();applyLeague(chosen.league);Object.assign(c,{league:chosen.league,club:chosen.club,log:'Вы подписали контракт с клубом «'+CLUBS[chosen.club].name+'».'});delete c.pick;newSeason();Store.save();careerTab='main';go('career')}
const career0=Screens.career.enter;Screens.career.enter=()=>{if(C()?.pick){view(0,0,0,90,.7,.5);return pickUI()}career0()};
ui.addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.qm;if(!k)return;if(k==='squad'){E().club=Q().c;E().opp=Q().o<20?Q().o:E().opp;eTab='squad';return go('epl')}if(k==='career')return signCareer();quickPlay()});
// настоящие игроки клубов в матче карьеры
const start1=startMatch;startMatch=()=>{start1();if(!fixture||fixture.epl)return;
 M.ps.forEach(p=>{const e=fixture.c[p.t].ei;if(e===undefined||p===M.hero)return;const kit=p.t&&fixture.c[1].c1===fixture.c[0].c1?fixture.c[1].c2:fixture.c[p.t].c1;dress(p,roster(e)[xi(e)[p.i]],e,kit,p.i)})};
if(!E().v3){delete E().xi.MUN;delete E().cap.MUN;E().v3=1}
if(!E().v2){for(const k of['CHE','MCI']){delete E().xi[k];delete E().cap[k]}E().v2=1;Store.save()}
if(Store.data.career?.league==='epl')applyLeague('epl');

// карьера за вратаря: управление всегда остаётся у него
const startGK=startMatch;startMatch=()=>{startGK();M.lock=fixture&&!fixture.epl&&M.hero.i===0?M.hero:null;if(M.lock){M.ctrl=M.lock;msg('Вы вратарь. Без джойстика он сам выбирает позицию.')}};
const stepGK=step;step=dt=>{stepGK(dt);if(M.lock)M.ctrl=M.lock};

// ===== плашки: кто с мячом и ближайший соперник =====
let tagKey='',tagOwner=null;
const tagInfo=p=>{const me=!p.who&&p===M.hero?hero():null,q=p.who||me;
 return{last:(q&&q.last)||'Игрок',num:q?q.num:p.i+1,club:fixture?fixture.c[p.t].name:p.t?'Соперник':'Ваша команда',color:colorsOf()[p.t]}};
const tagCard=(title,p,ball)=>{const x=tagInfo(p);return`<div class="tag" style="border-left-color:${x.color}"><small>${title}${ball?' ⚽':''}</small><b>${x.num}</b><strong>${esc(x.last)}</strong><i>${esc(x.club)} · №${x.num}</i></div>`};
function updateTags(){const box=$('tags');if(!box||!M)return;if(M.owner)tagOwner=M.owner;const o=tagOwner;if(!o||!M.ps.includes(o)){box.innerHTML='';tagKey='';return}
 const r=near(team(1-o.t),px(o),pz(o)),key=M.ps.indexOf(o)+'-'+M.ps.indexOf(r)+(M.owner?'b':'')+tagInfo(o).last+tagInfo(r).last;
 if(key===tagKey)return;tagKey=key;box.innerHTML=tagCard('Владеет мячом',o,!!M.owner)+tagCard('Ближайший соперник',r)}
const matchUI9=matchUI;matchUI=()=>{matchUI9();tagKey='';tagOwner=null;ui.insertAdjacentHTML?.('beforeend','<div id="tags"></div>')};
const tick9=Screens.quick.tick;Screens.quick.tick=(dt,time)=>{tick9(dt,time);updateTags()};
