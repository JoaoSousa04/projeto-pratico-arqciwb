// Editorial summaries in Portuguese and verified StarWars.com references, keyed by SWAPI ID.
const databankProfiles = {
  "people": {
    "1": {
      "title": "Luke Skywalker",
      "summary": "Criado em Tatooine, Luke se juntou à Aliança Rebelde e seguiu o caminho dos Jedi.",
      "source": "https://www.starwars.com/databank/luke-skywalker",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/luke-skywalker-main_7ffe21c7.jpeg?region=130%2C147%2C1417%2C796",
      "order": 0
    },
    "2": {
      "title": "C-3PO (See-Threepio)",
      "summary": "O droide de protocolo montado por Anakin Skywalker acompanha R2-D2 em missões da Rebelião.",
      "source": "https://www.starwars.com/databank/c-3po",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/c-3po-main_d6850e28.jpeg?region=176%2C0%2C951%2C536"
    },
    "3": {
      "title": "R2-D2",
      "summary": "Astromecânico que transportou os planos da Estrela da Morte e ajudou Luke em suas missões.",
      "source": "https://www.starwars.com/databank/r2-d2",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/r2-d2-main_f315b094.jpeg?region=273%2C0%2C951%2C536"
    },
    "4": {
      "title": "Darth Vader",
      "summary": "Anakin Skywalker adotou o nome Darth Vader ao se tornar lorde Sith e passou a servir ao Império.",
      "source": "https://www.starwars.com/databank/darth-vader",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/maul-shadow-lord-season-1-finale-darth-vader_9d1e251b.jpeg?region=238%2C0%2C1444%2C812",
      "order": 2
    },
    "5": {
      "title": "Princess Leia Organa",
      "summary": "Princesa de Alderaan, Leia liderou a luta da Aliança Rebelde contra o Império.",
      "source": "https://www.starwars.com/databank/princess-leia-organa",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/leia-organa-main_9af6ff81.jpeg?region=187%2C157%2C1400%2C786",
      "order": 1
    },
    "6": {
      "title": "Owen Lars",
      "summary": "Fazendeiro de umidade em Tatooine, Owen criou Luke com Beru na propriedade dos Lars.",
      "source": "https://www.starwars.com/databank/owen-lars",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/owen-lars-main_08c717c8.jpeg?region=0%2C34%2C1053%2C593"
    },
    "7": {
      "title": "Beru Lars",
      "summary": "Beru e Owen Lars acolheram Luke Skywalker e o criaram na fazenda da família em Tatooine.",
      "source": "https://www.starwars.com/databank/beru-lars",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/beru-lars-main_fa680a4c.png?region=342%2C0%2C938%2C527"
    },
    "8": {
      "title": "R5-D4",
      "summary": "A falha de R5-D4 durante uma venda dos Jawas levou Owen Lars a comprar R2-D2.",
      "source": "https://www.starwars.com/databank/r5-d4",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/r5-d4_main_image_7d5f078e.jpeg?region=374%2C0%2C1186%2C666"
    },
    "9": {
      "title": "Biggs Darklighter",
      "summary": "Amigo de infância de Luke, Biggs pilotou um X-wing na ofensiva contra a primeira Estrela da Morte.",
      "source": "https://www.starwars.com/databank/biggs-darklighter",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/image_606ff7f7.jpeg?region=0%2C0%2C1560%2C878"
    },
    "10": {
      "title": "Obi-Wan Kenobi",
      "summary": "Mestre Jedi que treinou Anakin e apresentou Luke aos ensinamentos da Força.",
      "source": "https://www.starwars.com/databank/obi-wan-kenobi",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/obi-wan-kenobi-main_3286c63c.jpeg?region=0%2C0%2C1280%2C721"
    },
    "11": {
      "title": "Anakin Skywalker",
      "summary": "Piloto de Tatooine que se tornou cavaleiro Jedi durante as Guerras Clônicas e depois sucumbiu ao lado sombrio.",
      "source": "https://www.starwars.com/databank/anakin-skywalker",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/anakin-skywalker-main_23e5105b.jpeg?region=387%2C27%2C1350%2C760"
    },
    "12": {
      "title": "Grand Moff Tarkin",
      "summary": "Oficial imperial que comandava a primeira Estrela da Morte.",
      "source": "https://www.starwars.com/databank/grand-moff-tarkin",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/grand-moff-tarkin-main_10a4c888.jpeg?region=0%2C0%2C1403%2C790"
    },
    "13": {
      "title": "Chewbacca",
      "summary": "Wookiee de Kashyyyk e copiloto de Han Solo na Millennium Falcon.",
      "source": "https://www.starwars.com/databank/chewbacca",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/chewie-main_e1968a8a.jpeg?region=131%2C0%2C951%2C536"
    },
    "14": {
      "title": "Han Solo",
      "summary": "Contrabandista de Corellia que se juntou à Rebelião ao lado de Chewbacca.",
      "source": "https://www.starwars.com/databank/han-solo",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/han-solo-main_a4c8ff79.jpeg?region=0%2C0%2C1920%2C1080"
    },
    "15": {
      "title": "Greedo",
      "summary": "Caçador de recompensas rodiano que foi atrás de Han Solo por causa de sua dívida com Jabba.",
      "source": "https://www.starwars.com/databank/greedo",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_greedo_01_169_3e4b96ef.jpeg?region=0%2C0%2C1560%2C878"
    },
    "16": {
      "title": "Jabba the Hutt",
      "summary": "Chefão do crime em Tatooine que cobrava uma dívida de Han Solo.",
      "source": "https://www.starwars.com/databank/jabba-the-hutt",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/Jabba-The-Hutt_b5a08a70.jpeg?region=0%2C0%2C1200%2C675"
    },
    "18": {
      "title": "Wedge Antilles",
      "summary": "Piloto rebelde presente nas batalhas de Yavin e Endor.",
      "source": "https://www.starwars.com/databank/wedge-antilles",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_wedgeantilles_01_169_b8185dce.jpeg?region=0%2C0%2C1560%2C878"
    },
    "19": {
      "title": "Jek Porkins",
      "summary": "Piloto de X-wing do Esquadrão Vermelho na missão contra a primeira Estrela da Morte.",
      "source": "https://www.starwars.com/databank/jek-porkins",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/jek-porkins-main-image_0b8d2d13.jpeg?region=0%2C0%2C1280%2C721"
    },
    "20": {
      "title": "Yoda",
      "summary": "Mestre Jedi que se refugiou em Dagobah e treinou Luke Skywalker.",
      "source": "https://www.starwars.com/databank/yoda",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/Yoda-Retina_2a7ecc26.jpeg?region=0%2C0%2C1536%2C864"
    },
    "21": {
      "title": "Emperor Palpatine (Darth Sidious)",
      "summary": "Político de Naboo que se tornou imperador enquanto agia como o lorde Sith Darth Sidious.",
      "source": "https://www.starwars.com/databank/emperor-palpatine-darth-sidious",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/emperor-palpatine_9a0e992d.jpeg?region=0%2C25%2C1280%2C718"
    },
    "22": {
      "title": "Boba Fett",
      "summary": "Caçador de recompensas que aprendeu o ofício com Jango Fett e perseguiu Han Solo.",
      "source": "https://www.starwars.com/databank/boba-fett",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/boba-fett-main_a8fade4d.jpeg?region=203%2C34%2C1077%2C606"
    },
    "23": {
      "title": "IG-88",
      "summary": "Droide caçador de recompensas convocado por Darth Vader para localizar a Millennium Falcon.",
      "source": "https://www.starwars.com/databank/ig-88",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/ig_88_cdd5cc52.jpeg?region=0%2C95%2C2453%2C1375"
    },
    "24": {
      "title": "Bossk",
      "summary": "Caçador trandoshano contratado pelo Império para perseguir a Millennium Falcon.",
      "source": "https://www.starwars.com/databank/bossk",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_bossk_01_169_c3c42fbe.jpeg?region=0%2C0%2C1560%2C878"
    },
    "25": {
      "title": "Lando Calrissian",
      "summary": "Administrador da Cidade das Nuvens que depois pilotou a Millennium Falcon na Batalha de Endor.",
      "source": "https://www.starwars.com/databank/lando-calrissian",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/lando-main_a207290e.jpeg?region=147%2C0%2C951%2C536"
    },
    "26": {
      "title": "Lobot",
      "summary": "Colaborador de Lando Calrissian que usa um implante cibernético na Cidade das Nuvens.",
      "source": "https://www.starwars.com/databank/lobot",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_lobot_01_169_8a50d7ae.jpeg?region=0%2C0%2C1560%2C878"
    },
    "27": {
      "title": "Admiral Ackbar",
      "summary": "Almirante de Mon Cala que comandou a frota rebelde na Batalha de Endor.",
      "source": "https://www.starwars.com/databank/admiral-ackbar",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_ackbar_01_169_55137220.jpeg?region=0%2C0%2C1560%2C878"
    },
    "28": {
      "title": "Mon Mothma",
      "summary": "Líder da Aliança Rebelde que convocou a ofensiva contra a segunda Estrela da Morte.",
      "source": "https://www.starwars.com/databank/mon-mothma",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/mon-mothma-main_effb3e9c.jpeg?region=168%2C0%2C944%2C531"
    },
    "30": {
      "title": "Wicket W. Warrick",
      "summary": "Ewok de Endor que encontrou Leia e ajudou os rebeldes na missão contra o gerador de escudo.",
      "source": "https://www.starwars.com/databank/wicket-w-warrick",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_wickettwwarrick_01_169_86d1210c.jpeg?region=0%2C0%2C1560%2C878"
    },
    "31": {
      "title": "Nien Nunb",
      "summary": "Piloto sullustano que foi copiloto de Lando na Batalha de Endor.",
      "source": "https://www.starwars.com/databank/nien-nunb",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/nien-nunb-main_1dbef681.jpeg?region=0%2C58%2C1281%2C720"
    },
    "32": {
      "title": "Qui-Gon Jinn",
      "summary": "Mestre Jedi que encontrou Anakin em Tatooine e defendeu seu treinamento.",
      "source": "https://www.starwars.com/databank/qui-gon-jinn",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/qui-gon-jinn-main_3386f119.jpeg?region=296%2C3%2C937%2C527"
    },
    "33": {
      "title": "Nute Gunray",
      "summary": "Vice-rei da Federação do Comércio durante a invasão de Naboo.",
      "source": "https://www.starwars.com/databank/nute-gunray",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_nutegunray_01_169_9d66ded2.jpeg?region=0%2C0%2C1560%2C878"
    },
    "34": {
      "title": "Supreme Chancellor Valorum",
      "summary": "Chanceler da República que ocupava o cargo quando a Federação do Comércio bloqueou Naboo.",
      "source": "https://www.starwars.com/databank/supreme-chancellor-valorum",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/valorum_a31904f4.jpeg?region=200%2C0%2C1698%2C955"
    },
    "35": {
      "title": "Padmé Amidala",
      "summary": "Rainha de Naboo durante a crise da Federação do Comércio e, mais tarde, senadora da República.",
      "source": "https://www.starwars.com/databank/padme-amidala",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/Padme-Amidala_05d50c8a.jpeg?region=0%2C0%2C1536%2C864"
    },
    "36": {
      "title": "Jar Jar Binks",
      "summary": "Gungan que ajudou a aproximar seu povo dos habitantes de Naboo durante a invasão.",
      "source": "https://www.starwars.com/databank/jar-jar-binks",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_jarjarbinks_01_169_c70767ab.jpeg?region=0%2C0%2C1560%2C878"
    },
    "37": {
      "title": "General Tarpals",
      "summary": "Oficial gungan que enfrentou as forças da Federação do Comércio em Naboo.",
      "source": "https://www.starwars.com/databank/general-tarpals",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_generaltarpals_01_169_cb2134d2.jpeg?region=0%2C0%2C1560%2C878"
    },
    "38": {
      "title": "Boss Nass",
      "summary": "Líder gungan que se aliou a Padmé para enfrentar a invasão de Naboo.",
      "source": "https://www.starwars.com/databank/boss-nass",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_bossnass_01_169_ef11c0db.jpeg?region=0%2C0%2C1560%2C878"
    },
    "39": {
      "title": "Ric Olie",
      "summary": "Piloto da nave real de Naboo que apresentou a Anakin os controles durante a viagem da rainha.",
      "source": "https://www.starwars.com/databank/ric-olie",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_ricolie_01_169_f175f81b.jpeg?region=0%2C0%2C1560%2C878"
    },
    "40": {
      "title": "Watto",
      "summary": "Comerciante de peças em Mos Espa e antigo proprietário de Anakin e Shmi Skywalker.",
      "source": "https://www.starwars.com/databank/watto",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_watto_01_169_ecd563f1.jpeg?region=0%2C0%2C1560%2C878"
    },
    "41": {
      "title": "Sebulba",
      "summary": "Piloto dug que disputou a corrida de Boonta Eve contra Anakin.",
      "source": "https://www.starwars.com/databank/sebulba",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/sebulba_1f3fe180.jpeg?region=0%2C0%2C2453%2C1380"
    },
    "42": {
      "title": "Captain Panaka",
      "summary": "Capitão encarregado da segurança da rainha Amidala durante a crise de Naboo.",
      "source": "https://www.starwars.com/databank/captain-panaka",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_captainpanaka_01_169_6a3ccac5.jpeg?region=0%2C0%2C1560%2C878"
    },
    "43": {
      "title": "Shmi Skywalker Lars",
      "summary": "Mãe de Anakin Skywalker que viveu em Tatooine e mais tarde se casou com Cliegg Lars.",
      "source": "https://www.starwars.com/databank/shmi-skywalker-lars",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_shmiskywalkerlars_01_169_7449f0a8.jpeg?region=0%2C0%2C1560%2C878"
    },
    "44": {
      "title": "Maul",
      "summary": "Aprendiz de Darth Sidious que enfrentou Qui-Gon e Obi-Wan em Naboo.",
      "source": "https://www.starwars.com/databank/maul",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/maul-main_4520a060.jpeg?region=238%2C0%2C1444%2C812"
    },
    "45": {
      "title": "Bib Fortuna",
      "summary": "Assistente twi'lek que recebia visitantes no palácio de Jabba.",
      "source": "https://www.starwars.com/databank/bib-fortuna",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/bib-fortuna-main_376ba1ba.jpeg?region=304%2C0%2C1778%2C1000"
    },
    "46": {
      "title": "Aayla Secura",
      "summary": "Jedi twi'lek que comandou tropas clones e lutou em Felucia.",
      "source": "https://www.starwars.com/databank/aayla-secura",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_aaylasecura_01_169_39a65af2.jpeg?region=0%2C0%2C1560%2C878"
    },
    "47": {
      "title": "Ratts Tyerell",
      "summary": "Piloto aleena que competiu em Boonta Eve e sofreu um acidente na prova.",
      "source": "https://www.starwars.com/databank/ratts-tyerell",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_rattstyerell_01_169_031aea6d.jpeg?region=0%2C0%2C1560%2C878"
    },
    "48": {
      "title": "Dud Bolt",
      "summary": "Piloto que disputou a corrida de Boonta Eve em Tatooine.",
      "source": "https://www.starwars.com/news/star-wars-galactic-racer-podracer-poll",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/podracer-dud-bolt_d0e30030.jpeg?region=131%2C0%2C1018%2C573",
      "sourceLabel": "Consultar em StarWars.com"
    },
    "49": {
      "title": "Gasgano",
      "summary": "Piloto xexto que competiu com Anakin na corrida de Boonta Eve.",
      "source": "https://www.starwars.com/databank/gasgano",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/gasgano_6f648f83.jpeg?region=0%2C48%2C2252%2C1267"
    },
    "50": {
      "title": "Ben Quadinaros",
      "summary": "Piloto cujo podracer teve problemas na largada da corrida de Boonta Eve.",
      "source": "https://www.starwars.com/databank/ben-quadinaros",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_benquadinaros_01_169_0c77b6a0.jpeg?region=0%2C0%2C1560%2C878"
    },
    "51": {
      "title": "Mace Windu",
      "summary": "Mestre do Conselho Jedi reconhecível pelo sabre de luz violeta.",
      "source": "https://www.starwars.com/databank/mace-windu",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/Mace-Windu_b35242e5.jpeg?region=0%2C0%2C1637%2C921"
    },
    "52": {
      "title": "Ki-Adi-Mundi",
      "summary": "Mestre cereano do Conselho Jedi que liderou tropas clones em Mygeeto.",
      "source": "https://www.starwars.com/databank/ki-adi-mundi",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_kiadimundi_01_169_0a8842d3.jpeg?region=0%2C0%2C1560%2C878"
    },
    "53": {
      "title": "Kit Fisto",
      "summary": "Jedi nautolano que participou da batalha na arena de Geonosis.",
      "source": "https://www.starwars.com/databank/kit-fisto",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_kitfisto_01_169_21517d01.jpeg?region=0%2C0%2C1560%2C878"
    },
    "54": {
      "title": "Eeth Koth",
      "summary": "Mestre Jedi zabrak que integrou o Conselho antes das Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/eeth-koth",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/Eeth-Koth2_246ea172.jpeg?region=126%2C0%2C1010%2C568"
    },
    "55": {
      "title": "Adi Gallia",
      "summary": "Mestre do Conselho Jedi que participou de missões durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/adi-gallia",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_adigallia_169_8b798f27.jpeg?region=0%2C0%2C1560%2C878"
    },
    "56": {
      "title": "Saesee Tiin",
      "summary": "Mestre iktotchi e piloto que integrou o Conselho Jedi.",
      "source": "https://www.starwars.com/databank/saesee-tiin",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_saeseetiin_01_169_c9a8a41c.jpeg?region=0%2C0%2C1560%2C878"
    },
    "57": {
      "title": "Yarael Poof",
      "summary": "Mestre quermiano que ocupava um assento no Conselho Jedi durante a crise de Naboo.",
      "source": "https://www.starwars.com/databank/yarael-poof",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/screen_shot_2015-08-03_at_10_b0b47660.jpeg?region=0%2C361%2C1560%2C878"
    },
    "58": {
      "title": "Plo Koon",
      "summary": "Mestre Jedi de Dorin que comandou pilotos clones durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/plo-koon",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_plokoon_01_169_92e6679c.jpeg?region=0%2C0%2C1560%2C878"
    },
    "59": {
      "title": "Mas Amedda",
      "summary": "Político chagriano que atuou ao lado de Palpatine na liderança da República.",
      "source": "https://www.starwars.com/databank/mas-amedda",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/mas-amedda-main_3e450a61.jpeg?region=237%2C0%2C1445%2C813"
    },
    "60": {
      "title": "Captain Typho",
      "summary": "Oficial da segurança de Naboo encarregado de proteger a senadora Amidala.",
      "source": "https://www.starwars.com/databank/captain-typho",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/captain-typho_f9e8d7bd.jpeg?region=0%2C0%2C1186%2C668"
    },
    "61": {
      "title": "Cordé · Naboo Royal Cruiser",
      "summary": "Acompanhante de Padmé Amidala que se passou pela senadora na chegada a Coruscant.",
      "source": "https://www.starwars.com/databank/naboo-royal-cruiser",
      "sourceLabel": "Consultar menção no Databank"
    },
    "62": {
      "title": "Cliegg Lars",
      "summary": "Fazendeiro de Tatooine que se casou com Shmi Skywalker.",
      "source": "https://www.starwars.com/databank/cliegg-lars",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_cliegglars_01_169_c2f0b9cb.jpeg?region=0%2C0%2C1560%2C878"
    },
    "63": {
      "title": "Poggle the Lesser",
      "summary": "Líder geonosiano associado à produção de droides para os separatistas.",
      "source": "https://www.starwars.com/databank/poggle-the-lesser",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_pogglethelesser_01_169_7095ae3c.jpeg?region=0%2C0%2C1560%2C878"
    },
    "64": {
      "title": "Luminara Unduli",
      "summary": "Mestre Jedi mirialana que treinou Barriss Offee.",
      "source": "https://www.starwars.com/databank/luminara-unduli",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/luminara_c05b2971.jpeg?region=0%2C0%2C1601%2C901"
    },
    "65": {
      "title": "Barriss Offee",
      "summary": "Jedi mirialana cujo envolvimento no atentado ao Templo afetou a trajetória de Ahsoka Tano.",
      "source": "https://www.starwars.com/databank/barriss-offee",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/barriss-offee-main_417e02bd.jpeg?region=247%2C0%2C1426%2C802"
    },
    "66": {
      "title": "Dormé",
      "summary": "Acompanhante de Padmé que permaneceu em Coruscant quando a senadora viajou com Anakin.",
      "source": "https://www.starwars.com/databank/dorm",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/dorme-2_dd1590e9.jpeg?region=781%2C333%2C1186%2C667"
    },
    "67": {
      "title": "Count Dooku",
      "summary": "Ex-Jedi que liderou os separatistas e se tornou aprendiz Sith de Darth Sidious.",
      "source": "https://www.starwars.com/databank/count-dooku",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/Count-Dooku_4f552149.jpeg?region=0%2C0%2C1436%2C808"
    },
    "68": {
      "title": "Bail Organa",
      "summary": "Senador de Alderaan e aliado da Ordem Jedi que adotou Leia.",
      "source": "https://www.starwars.com/databank/bail-organa",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/bail-organa-main_51b60030.jpeg?region=0%2C0%2C1920%2C1080"
    },
    "69": {
      "title": "Jango Fett",
      "summary": "Caçador de recompensas escolhido como modelo genético para o exército clone da República.",
      "source": "https://www.starwars.com/databank/jango-fett",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_jangofett_01_169_884cefab.jpeg?region=0%2C0%2C1560%2C878"
    },
    "70": {
      "title": "Zam Wesell",
      "summary": "Caçadora de recompensas metamorfa contratada para atentar contra Padmé.",
      "source": "https://www.starwars.com/databank/zam-wesell",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/zam-wesell_bbaffe9f.jpeg?region=190%2C0%2C1180%2C664"
    },
    "71": {
      "title": "Dexter Jettster",
      "summary": "Dono de um restaurante em Coruscant que ajudou Obi-Wan a identificar dardos de Kamino.",
      "source": "https://www.starwars.com/databank/dexter-jettster",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_dexterjettster_01_169_09c89b71.jpeg?region=0%2C0%2C1560%2C878"
    },
    "72": {
      "title": "Lama Su",
      "summary": "Primeiro-ministro de Kamino que recebeu Obi-Wan durante a investigação do exército clone.",
      "source": "https://www.starwars.com/databank/lama-su",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/lama-su-main_63f653f9.jpeg?region=277%2C70%2C1320%2C743"
    },
    "73": {
      "title": "Taun We",
      "summary": "Kaminoana que guiou Obi-Wan pelas instalações de clonagem de Tipoca City.",
      "source": "https://www.starwars.com/databank/taun-we",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/the-bad-batch-bounty-lost-story-gallery-03_1878426f.jpeg?region=440%2C24%2C838%2C471"
    },
    "74": {
      "title": "Jocasta Nu",
      "summary": "Bibliotecária Jedi encarregada dos arquivos do Templo em Coruscant.",
      "source": "https://www.starwars.com/databank/jocasta-nu",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/jocasta-nu_a3b32f08.jpeg?region=18%2C0%2C2208%2C1242"
    },
    "75": {
      "title": "R4-P17",
      "summary": "Droide astromecânico que acompanhou Obi-Wan Kenobi em missões.",
      "source": "https://www.starwars.com/databank/r4-p17",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/r4-p17_19602f62.jpeg?region=314%2C0%2C1181%2C665"
    },
    "76": {
      "title": "Wat Tambor",
      "summary": "Líder da União Tecnológica e integrante do Conselho Separatista.",
      "source": "https://www.starwars.com/databank/wat-tambor",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_emirwattambor_01_169_9528ba0f.jpeg?region=53%2C0%2C1454%2C818"
    },
    "77": {
      "title": "San Hill",
      "summary": "Dirigente do Clã Bancário Intergaláctico que apoiou a causa separatista.",
      "source": "https://www.starwars.com/databank/san-hill",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/san-hill_852a226d.jpeg?region=298%2C0%2C1175%2C661"
    },
    "78": {
      "title": "Shaak Ti",
      "summary": "Mestre Jedi togruta que supervisionou o treinamento de clones em Kamino.",
      "source": "https://www.starwars.com/databank/shaak-ti",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/shaak_ti_9523e7c7.jpeg?region=241%2C0%2C1438%2C809"
    },
    "79": {
      "title": "General Grievous",
      "summary": "Comandante ciborgue do exército droide separatista que enfrentou Obi-Wan em Utapau.",
      "source": "https://www.starwars.com/databank/general-grievous",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/General-Grievous_c9df9cb5.jpeg?region=0%2C0%2C1200%2C675"
    },
    "80": {
      "title": "Tarfful",
      "summary": "Líder wookiee que defendeu Kashyyyk durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/tarfful",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/tarrful_f20d3412.jpeg?region=359%2C0%2C1136%2C639"
    },
    "81": {
      "title": "Captain Antilles",
      "summary": "Capitão da Tantive IV que servia a Leia quando Darth Vader abordou a nave.",
      "source": "https://www.starwars.com/databank/captain-antilles",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_captainantilles_01_169_75e05265.jpeg?region=0%2C0%2C1560%2C878"
    },
    "82": {
      "title": "Sly Moore",
      "summary": "Assistente umbarana que acompanhou Palpatine nos últimos anos da República.",
      "source": "https://www.starwars.com/databank/sly-moore",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/sly-moore_6af90e66.jpeg?region=95%2C133%2C1116%2C628"
    },
    "83": {
      "title": "Tion Medon",
      "summary": "Líder pauano que informou Obi-Wan sobre a presença de Grievous em Utapau.",
      "source": "https://www.starwars.com/databank/tion-medon",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_tionmedon_01_169_bf78864d.jpeg?region=0%2C0%2C1560%2C878"
    }
  },
  "planets": {
    "1": {
      "title": "Tatooine",
      "summary": "Mundo desértico da Borda Exterior, com dois sóis e portos espaciais como Mos Eisley.",
      "source": "https://www.starwars.com/databank/tatooine",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/tatooine-main_9542b896.jpeg?region=165%2C0%2C949%2C534",
      "order": 0
    },
    "2": {
      "title": "Alderaan",
      "summary": "Mundo montanhoso e lar adotivo de Leia Organa, destruído pela primeira Estrela da Morte.",
      "source": "https://www.starwars.com/databank/alderaan",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/alderaan-main_f5b676cf.jpeg?region=0%2C0%2C1280%2C720",
      "order": 1
    },
    "3": {
      "title": "Yavin 4",
      "summary": "Lua de Yavin onde a Aliança Rebelde instalou uma base em um antigo templo.",
      "source": "https://www.starwars.com/databank/yavin-4",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/yavin-4-main_bd23f447.jpeg?region=331%2C0%2C949%2C534"
    },
    "4": {
      "title": "Hoth",
      "summary": "Mundo de neve e gelo onde a Rebelião abrigou a Base Eco.",
      "source": "https://www.starwars.com/databank/hoth",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/Hoth_d074d307.jpeg?region=0%2C0%2C1200%2C675",
      "order": 2
    },
    "5": {
      "title": "Dagobah",
      "summary": "Local de pântanos onde Yoda viveu em exílio e treinou Luke Skywalker.",
      "source": "https://www.starwars.com/databank/dagobah",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/Dagobah_890df592.jpeg?region=0%2C80%2C1260%2C711"
    },
    "6": {
      "title": "Bespin",
      "summary": "Gigante gasoso que abriga a Cidade das Nuvens, conhecida pela extração de gás tibanna.",
      "source": "https://www.starwars.com/databank/bespin",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/Bespin_2d0759aa.jpeg?region=0%2C0%2C1560%2C878"
    },
    "7": {
      "title": "Endor",
      "summary": "A lua florestal de Endor abriga os ewoks e foi palco da missão rebelde contra o gerador de escudo imperial.",
      "source": "https://www.starwars.com/databank/endor",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_endor_01_169_68ba9bdc.jpeg?region=0%2C0%2C1560%2C878"
    },
    "8": {
      "title": "Naboo",
      "summary": "Lar de Padmé Amidala e dos gungans, invadido pela Federação do Comércio.",
      "source": "https://www.starwars.com/databank/naboo",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_naboo_01_169_6cd7e1e0.jpeg?region=0%2C0%2C1560%2C878"
    },
    "9": {
      "title": "Coruscant",
      "summary": "Planeta coberto por uma metrópole que sediava o Senado e o Templo Jedi.",
      "source": "https://www.starwars.com/databank/coruscant",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/coruscant-main_d2fad5f2.jpeg?region=245%2C0%2C1430%2C804"
    },
    "10": {
      "title": "Kamino",
      "summary": "Mundo oceânico onde os kaminoanos produziram o exército clone da República.",
      "source": "https://www.starwars.com/databank/kamino",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/kamino-main_3001369e.jpeg?region=158%2C0%2C964%2C542"
    },
    "11": {
      "title": "Geonosis",
      "summary": "Mundo árido que sediou a primeira grande batalha das Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/geonosis",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_geonosis_01_169_1d04e086.jpeg?region=0%2C0%2C1560%2C878"
    },
    "12": {
      "title": "Utapau",
      "summary": "Planeta de grandes sumidouros onde Obi-Wan encontrou o General Grievous.",
      "source": "https://www.starwars.com/databank/utapau",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_utapau_01_169_14a54eb1.jpeg?region=0%2C0%2C1560%2C878"
    },
    "13": {
      "title": "Mustafar",
      "summary": "Mundo vulcânico onde Anakin e Obi-Wan se enfrentaram no fim das Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/mustafar",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_mustafar_01_169_5b470758.jpeg?region=0%2C0%2C1560%2C878"
    },
    "14": {
      "title": "Kashyyyk",
      "summary": "Lar dos wookiees, conhecido pelas florestas altas e pela resistência à invasão separatista.",
      "source": "https://www.starwars.com/databank/kashyyyk",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/kashyyyk-main_37a2e497.jpeg?region=237%2C0%2C1445%2C813"
    },
    "15": {
      "title": "Polis Massa",
      "summary": "Local remoto com instalações médicas onde nasceram Luke e Leia.",
      "source": "https://www.starwars.com/databank/polis-massa",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_polismassa_01_169_21f04b76.jpeg?region=0%2C0%2C1560%2C878"
    },
    "16": {
      "title": "Mygeeto",
      "summary": "Mundo gelado onde Ki-Adi-Mundi comandou tropas clones até a Ordem 66.",
      "source": "https://www.starwars.com/databank/mygeeto",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/mygeeto-main-image_91c503cc.jpeg?region=49%2C0%2C1181%2C665"
    },
    "17": {
      "title": "Felucia",
      "summary": "Planeta de vegetação incomum onde Aayla Secura atuou nas Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/felucia",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_felucia_01_169_2070e38e.jpeg?region=0%2C0%2C1560%2C878"
    },
    "18": {
      "title": "Cato Neimoidia",
      "summary": "Mundo neimoidiano com cidades suspensas que foi cenário de combates aéreos.",
      "source": "https://www.starwars.com/databank/cato-neimoidia",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_catoneimoidia_01_169_d2b9bb58.jpeg?region=0%2C0%2C1560%2C878"
    },
    "19": {
      "title": "Saleucami",
      "summary": "Mundo da Borda Exterior que foi palco de confrontos durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/saleucami",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/saleucami-main_41b56ea0.jpeg?region=161%2C0%2C958%2C539"
    },
    "20": {
      "title": "Stewjon",
      "summary": "O Databank identifica Stewjon como o mundo natal de Obi-Wan Kenobi.",
      "source": "https://www.starwars.com/databank/stewjon"
    },
    "21": {
      "title": "Eriadu",
      "summary": "Mundo montanhoso da Borda Exterior que abrigou uma fortaleza imperial ligada à família Tarkin.",
      "source": "https://www.starwars.com/databank/eriadu",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/the-bad-batch-story-gallery-the-summit-04_e0c438cb.jpeg?region=237%2C0%2C1445%2C813"
    },
    "22": {
      "title": "Corellia",
      "summary": "Mundo natal de Han Solo, conhecido por seus estaleiros.",
      "source": "https://www.starwars.com/databank/corellia",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/corellia-main_621fbca8.jpeg?region=158%2C0%2C964%2C542"
    },
    "23": {
      "title": "Rodia",
      "summary": "Mundo natal dos rodianos, coberto por vegetação tropical.",
      "source": "https://www.starwars.com/databank/rodia",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_rodia_01_169_6f76b79d.jpeg?region=0%2C0%2C1560%2C878"
    },
    "24": {
      "title": "Nal Hutta",
      "summary": "Mundo pantanoso que abriga comunidades e centros de poder dos hutts.",
      "source": "https://www.starwars.com/databank/nal-hutta",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/nal-hutta-main_bba68429.jpeg?region=0%2C0%2C1920%2C1080"
    },
    "25": {
      "title": "Dantooine",
      "summary": "Mundo da Borda Exterior citado por Leia como antiga localização de uma base rebelde.",
      "source": "https://www.starwars.com/databank/dantooine",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/dantooine_f1c04676.jpeg?region=0%2C20%2C1560%2C878"
    },
    "27": {
      "title": "Ord Mantell",
      "summary": "Mundo da Borda Média que abriga portos frequentados por contrabandistas.",
      "source": "https://www.starwars.com/databank/ord-mantell",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/ordo-mantell-main_0320929c.jpeg?region=158%2C0%2C964%2C542"
    },
    "29": {
      "title": "Trandosha",
      "summary": "Mundo natal dos trandoshanos, espécie conhecida por seus caçadores.",
      "source": "https://www.starwars.com/databank/trandosha",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_trandoshan_01_169_26a8a28f.jpeg?region=0%2C0%2C1560%2C878"
    },
    "31": {
      "title": "Mon Cala",
      "summary": "Mundo oceânico dos Mon Calamari e dos quarren, disputado durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/mon-cala",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_moncala_01_169_b5bc76f1.jpeg?region=0%2C0%2C1560%2C878"
    },
    "32": {
      "title": "Chandrila",
      "summary": "Mundo natal de Mon Mothma que sediou o governo da Nova República após Endor.",
      "source": "https://www.starwars.com/databank/chandrila",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/chandrilla-main_be2b5f47.jpeg?region=165%2C0%2C950%2C534"
    },
    "33": {
      "title": "Sullust",
      "summary": "Mundo vulcânico dos sullustanos, perto de um confronto entre a República e os separatistas.",
      "source": "https://www.starwars.com/databank/sullust"
    },
    "34": {
      "title": "Toydaria",
      "summary": "Lar dos toydarianos, cujo rei foi procurado por Yoda durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/toydaria",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_toydaria_01_169_70b20e0e.jpeg?region=0%2C0%2C1560%2C878"
    },
    "35": {
      "title": "Malastare",
      "summary": "Mundo natal dos dugs e importante fonte de combustível durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/malastare",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_malastare_01_169_59df245f.jpeg?region=0%2C0%2C1560%2C878"
    },
    "36": {
      "title": "Dathomir",
      "summary": "Lar das Irmãs da Noite, associado a Asajj Ventress e Maul.",
      "source": "https://www.starwars.com/databank/dathomir",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/dathomir-main_86dfa75a.jpeg?region=245%2C0%2C1429%2C804"
    },
    "37": {
      "title": "Ryloth",
      "summary": "Mundo natal dos twi'leks, ocupado por forças separatistas durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/ryloth",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/ryloth-main_72a1cd8c.jpeg?region=157%2C0%2C965%2C543"
    },
    "38": {
      "title": "Aleen",
      "summary": "Lar dos aleenas, visitado por C-3PO e R2-D2 após um terremoto.",
      "source": "https://www.starwars.com/databank/aleen",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_aleen_01_169_40bcb2df.jpeg?region=0%2C0%2C1560%2C878"
    },
    "42": {
      "title": "Haruun Kal",
      "summary": "Mundo natal de Mace Windu, integrante do Conselho Jedi nos últimos anos da República.",
      "source": "https://www.starwars.com/news/jedi-council",
      "sourceLabel": "Consultar em StarWars.com"
    },
    "43": {
      "title": "Cerea",
      "summary": "Mundo natal dos cereanos, espécie do mestre Jedi Ki-Adi-Mundi.",
      "source": "https://www.starwars.com/databank/cerea"
    },
    "44": {
      "title": "Glee Anselm",
      "summary": "Mundo aquático de origem dos nautolanos, entre eles o mestre Jedi Kit Fisto.",
      "source": "https://www.starwars.com/databank/glee-anselm"
    },
    "45": {
      "title": "Iridonia",
      "summary": "Mundo natal de Eeth Koth, mestre zabrak que integrou o Conselho Jedi.",
      "source": "https://www.starwars.com/news/jedi-council",
      "sourceLabel": "Consultar em StarWars.com"
    },
    "47": {
      "title": "Iktotch",
      "summary": "Mundo natal do mestre Jedi Saesee Tiin, conhecido por sua habilidade como piloto.",
      "source": "https://www.starwars.com/news/jedi-council",
      "sourceLabel": "Consultar em StarWars.com"
    },
    "48": {
      "title": "Quermia",
      "summary": "Mundo natal de Yarael Poof, que integrou o Conselho Jedi por vários séculos.",
      "source": "https://www.starwars.com/news/jedi-council",
      "sourceLabel": "Consultar em StarWars.com"
    },
    "49": {
      "title": "Dorin",
      "summary": "Mundo natal dos Kel Dor, espécie do mestre Jedi Plo Koon.",
      "source": "https://www.starwars.com/databank/dorin"
    },
    "51": {
      "title": "Mirial · Keo Venzee",
      "summary": "Mundo onde nasceu Keo Venzee, piloto que mais tarde se juntou ao Esquadrão Vanguard.",
      "source": "https://www.starwars.com/databank/keo-venzee",
      "sourceLabel": "Consultar menção no Databank"
    },
    "52": {
      "title": "Serenno",
      "summary": "Mundo natal de Conde Dooku e sede da propriedade de sua família.",
      "source": "https://www.starwars.com/databank/serenno",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_serenno_01_169_0541fc55.jpeg?region=0%2C0%2C1560%2C878"
    },
    "53": {
      "title": "Concord Dawn",
      "summary": "Mundo associado aos mandalorianos, em uma região marcada por conflitos.",
      "source": "https://www.starwars.com/databank/concord-dawn",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/concord-dawn_4277a880.jpeg?region=4%2C0%2C1552%2C873"
    },
    "54": {
      "title": "Zolan · Zam Wesell",
      "summary": "Mundo natal de Zam Wesell, caçadora de recompensas clawdite.",
      "source": "https://www.starwars.com/databank/zam-wesell",
      "sourceLabel": "Consultar menção no Databank"
    },
    "57": {
      "title": "Muunilinst · Nix Card",
      "summary": "Planeta associado a Nix Card, representante do Clã Bancário Intergaláctico durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/nix-card",
      "sourceLabel": "Consultar menção no Databank"
    },
    "58": {
      "title": "Shili · Togruta",
      "summary": "Mundo natal dos togrutas, espécie de Ahsoka Tano e Shaak Ti.",
      "source": "https://www.starwars.com/databank/togruta",
      "sourceLabel": "Consultar menção no Databank"
    },
    "59": {
      "title": "Kalee · MagnaGuard",
      "summary": "Mundo natal do General Grievous cujas tradições inspiraram o traje de seus guardas droides.",
      "source": "https://www.starwars.com/news/well-dressed-droids",
      "sourceLabel": "Consultar em StarWars.com"
    },
    "60": {
      "title": "Umbara",
      "summary": "Mundo escuro que foi palco de uma campanha da República durante as Guerras Clônicas.",
      "source": "https://www.starwars.com/databank/umbara",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_umbara_01_169_beef68c7.jpeg?region=0%2C0%2C1560%2C878"
    }
  },
  "vehicles": {
    "4": {
      "title": "Sandcrawler",
      "summary": "Os Jawas usam o Sand Crawler como abrigo e transporte no deserto de Tatooine.",
      "source": "https://www.starwars.com/databank/sandcrawler",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/sandcrawler-main_eb1b036b.jpeg?region=251%2C20%2C865%2C487",
      "order": 0
    },
    "6": {
      "title": "T-16 Skyhopper",
      "summary": "Aeronave civil que Luke conhecia em Tatooine antes de voar pela Rebelião.",
      "source": "https://www.starwars.com/databank/t-16-skyhopper",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_t16skyhopper_01_169_ad69e901.jpeg?region=141%2C304%2C750%2C422"
    },
    "7": {
      "title": "X-34 Landspeeder",
      "summary": "Landspeeder que Luke usou em Tatooine para cruzar o deserto.",
      "source": "https://www.starwars.com/databank/x-34-landspeeder",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/E4D_IA_1136_6b8704fa.jpeg?region=237%2C0%2C1456%2C819"
    },
    "8": {
      "title": "TIE Fighter",
      "summary": "Caça usado em grande número pelas forças do Império Galáctico.",
      "source": "https://www.starwars.com/databank/tie-fighter",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/TIE-Fighter_25397c64.jpeg?region=0%2C1%2C2048%2C1152"
    },
    "14": {
      "title": "Snowspeeder",
      "summary": "Os rebeldes adaptaram o T-47 ao frio de Hoth para patrulhar e proteger a Base Eco.",
      "source": "https://www.starwars.com/databank/snowspeeder",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/snowspeeder_ef2f9334.jpeg?region=0%2C211%2C2048%2C1154",
      "order": 1
    },
    "16": {
      "title": "TIE Bomber",
      "summary": "Variante imperial do TIE empregada em missões de bombardeio.",
      "source": "https://www.starwars.com/databank/tie-bomber",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/tie-bomber-main_d4d9b979.jpeg?region=424%2C0%2C632%2C356"
    },
    "18": {
      "title": "AT-AT Walker (All Terrain Armored Transport)",
      "summary": "O Império emprega o AT-AT como transporte blindado e veículo de combate terrestre.",
      "source": "https://www.starwars.com/databank/at-at-walker",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/at-at-walker-main_3d58fb95.jpeg?region=1%2C106%2C1544%2C870",
      "order": 2
    },
    "19": {
      "title": "AT-ST Walker",
      "summary": "Veículo imperial bípede usado em patrulhas e no combate terrestre.",
      "source": "https://www.starwars.com/databank/at-st-walker",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/e6d_ia_5724_a150e6d4.jpeg?region=124%2C0%2C1424%2C802"
    },
    "20": {
      "title": "Cloud Car",
      "summary": "Veículo atmosférico de duas cabines usado para patrulhar a Cidade das Nuvens.",
      "source": "https://www.starwars.com/databank/cloud-car",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/cloud-car-main-image_8d2e4e89.jpeg?region=271%2C0%2C1009%2C568"
    },
    "24": {
      "title": "The Khetanna (Jabba's Sail Barge)",
      "summary": "Barca de Jabba usada para transportar convidados ao Grande Fosso de Carkoon.",
      "source": "https://www.starwars.com/databank/the-khetanna-jabba-s-sail-barge",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/the-khetanna-main_80954d51.jpeg?region=166%2C0%2C948%2C533"
    },
    "25": {
      "title": "Desert Skiff",
      "summary": "Plataforma de carga a repulsão usada no deserto de Tatooine.",
      "source": "https://www.starwars.com/databank/desert-skiff",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/skiff_9d81647a.jpeg?region=0%2C88%2C1560%2C878"
    },
    "26": {
      "title": "TIE Interceptor",
      "summary": "Caça imperial com asas angulares e velocidade maior que a do TIE convencional.",
      "source": "https://www.starwars.com/databank/tie-interceptor",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/tie-interceptor-2_b2250e79.jpeg?region=0%2C42%2C1560%2C879"
    },
    "30": {
      "title": "Speeder Bike",
      "summary": "Speeder monoposto associado às patrulhas imperiais em Endor.",
      "source": "https://www.starwars.com/databank/speeder-bike",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/speeder-bike-main_954f3273.jpeg?region=0%2C132%2C1280%2C721"
    },
    "33": {
      "title": "Vulture Droid (Droid Starfighter)",
      "summary": "Caça droide usado pela Federação do Comércio e pelas forças separatistas.",
      "source": "https://www.starwars.com/databank/vulture-droid",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_vulturedroid_01_169_6ef9fd50.jpeg?region=0%2C0%2C1560%2C878"
    },
    "34": {
      "title": "MTT",
      "summary": "Transporte blindado da Federação do Comércio projetado para levar droides de batalha.",
      "source": "https://www.starwars.com/databank/mtt",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_mtt_01_169_efb8a98a.jpeg?region=0%2C0%2C1560%2C878"
    },
    "35": {
      "title": "AAT (Armored Assault Tank)",
      "summary": "Tanque a repulsão que serviu à Federação do Comércio e aos separatistas.",
      "source": "https://www.starwars.com/databank/aat",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_aatbattletank_01_169_9de46aea.jpeg?region=0%2C0%2C1560%2C878"
    },
    "36": {
      "title": "STAP",
      "summary": "Plataforma leve de patrulha que transporta um único droide de batalha.",
      "source": "https://www.starwars.com/databank/stap",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_stap_01_169_75029522.jpeg?region=0%2C0%2C1560%2C878"
    },
    "37": {
      "title": "Trade Federation Landing Ship",
      "summary": "Nave de desembarque usada para levar tropas e veículos da Federação do Comércio à superfície.",
      "source": "https://www.starwars.com/databank/trade-federation-landing-ship",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_tradefederationlandingship_01_169_00567a01.jpeg?region=0%2C0%2C1560%2C878"
    },
    "38": {
      "title": "Gungan Bongo Submarine",
      "summary": "Submarino gungan usado para atravessar as águas profundas de Naboo.",
      "source": "https://www.starwars.com/databank/gungan-bongo-submarine",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_gunganbongosubmarine_01_169_fc9286be.jpeg?region=0%2C0%2C1560%2C878"
    },
    "42": {
      "title": "Sith Speeder",
      "summary": "Speeder compacto usado por Maul para percorrer o deserto de Tatooine.",
      "source": "https://www.starwars.com/databank/sith-speeder",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/databank_sithspeeder_01_169_cfa01a05.jpeg?region=0%2C0%2C1560%2C878"
    },
    "46": {
      "title": "XJ-6 Airspeeder",
      "summary": "Airspeeder que Anakin usou para perseguir Zam Wesell sobre Coruscant.",
      "source": "https://www.starwars.com/databank/xj-6-airspeeder",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/xj-6-air-speeder_01412aab.jpeg?region=257%2C0%2C1181%2C664"
    },
    "50": {
      "title": "Republic Attack Gunship",
      "summary": "Nave de ataque da República usada para transportar e apoiar tropas clones.",
      "source": "https://www.starwars.com/databank/republic-attack-gunship",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/republic-attack-gunship-main_6dc2f24e.jpeg?region=237%2C0%2C1445%2C813"
    },
    "53": {
      "title": "AT-TE Walker",
      "summary": "Andador de seis pernas usado pela República em operações terrestres.",
      "source": "https://www.starwars.com/databank/at-te-walker",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/at-te-main_09471f2b.jpeg?region=158%2C0%2C964%2C542"
    },
    "54": {
      "title": "Self-Propelled Heavy Artillery Turbolaser (SPHA-T)",
      "summary": "Plataforma pesada de artilharia empregada pela República na batalha de Geonosis.",
      "source": "https://www.starwars.com/databank/self-propelled-heavy-artillery-turbolaser-spha-t",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/self-propelled-heavy-artillery-turbolaser_1d69d1e5.jpeg?region=0%2C0%2C1560%2C880"
    },
    "55": {
      "title": "Count Dooku's Speeder",
      "summary": "Speeder usado pelo Conde Dooku durante a fuga em Geonosis.",
      "source": "https://www.starwars.com/databank/count-dookus-speeder",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/count-dookus-speeder_099a9e27.jpeg?region=472%2C0%2C2896%2C1629"
    },
    "56": {
      "title": "Neimoidian Escort Shuttle",
      "summary": "Transporte neimoidiano associado a autoridades da Federação do Comércio.",
      "source": "https://www.starwars.com/databank/neimoidian-escort-shuttle",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/neimoidian_escort_shuttle_7602d574.jpeg?region=0%2C6%2C1433%2C806"
    },
    "57": {
      "title": "Geonosian Fighter",
      "summary": "Caça de Geonosis usado na defesa do planeta e por forças separatistas.",
      "source": "https://www.starwars.com/databank/geonosian-fighter",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/geonosian-fighter_119560e5.jpeg?region=0%2C13%2C1560%2C879"
    },
    "60": {
      "title": "General Grievous’ TSMEU-6 Wheel Bike",
      "summary": "Veículo de roda única usado pelo General Grievous para fugir de Obi-Wan em Utapau.",
      "source": "https://www.starwars.com/databank/general-grievous-tsmeu-6-wheel-bike",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/ep3_ia_96565_46396938.jpeg?region=233%2C0%2C1454%2C818"
    },
    "69": {
      "title": "Wookiee Catamaran",
      "summary": "Catamarã wookiee usado nas operações de defesa de Kashyyyk.",
      "source": "https://www.starwars.com/databank/wookiee-catamaran",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/wookiee-catamaran_ae2deacf.jpeg?region=70%2C0%2C1181%2C665"
    },
    "71": {
      "title": "Clone turbo tank · Holocron Heist",
      "summary": "Transporte terrestre pesado que levava tropas clones em operações da República.",
      "source": "https://www.starwars.com/series/clone-wars/holocron-heist-episode-gallery",
      "sourceLabel": "Consultar em StarWars.com"
    },
    "72": {
      "title": "NR-N99 Persuader-class Tank Droid",
      "summary": "Tanque droide fornecido pela Aliança Corporativa às forças separatistas.",
      "source": "https://www.starwars.com/databank/nr-n99-persuader-class-tank-droid",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/nr_n99_persuader_class_tank_droid_f910aac1.jpeg?region=379%2C0%2C1181%2C665"
    },
    "73": {
      "title": "Droid Gunship",
      "summary": "Aeronave droide separatista usada para apoio de fogo em operações terrestres.",
      "source": "https://www.starwars.com/databank/droid-gunship",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/droid_gunship_20546779.jpeg?region=146%2C0%2C1435%2C807"
    },
    "76": {
      "title": "AT-RT Walker",
      "summary": "Andador leve de reconhecimento e patrulha usado por tropas clones.",
      "source": "https://www.starwars.com/databank/at-rt-walker",
      "portrait": "https://lumiere-a.akamaihd.net/v1/images/at-st-main_a1fb1ef0.jpeg?region=0%2C57%2C1919%2C1080"
    }
  }
};
