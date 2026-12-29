/**
 * 世界主要城市机场代码表（内容由用户提供，原文收录）。
 * 六列：机场名称 / 机场三字码 / 所属城市名称 / 城市代码 / 所属国家名 / 所属大洲。
 */

export interface WorldCityRow {
  readonly airport: string
  readonly airportCode: string
  readonly city: string
  readonly cityCode: string
  readonly country: string
  readonly continent: string
}

const WORLD_CITIES_RAW = String.raw`Calgary YYC Calgary YYC CANADA North America
International YEG Edmonton YEA CANADA North America
Montreal YMQ Montreal YMQ CANADA North America
Mirabel YMX Mirabel YMX CANADA North America
Ottawa YOW Ottawa YOW CANADA North America
Pearson Int. YYZ Toronto YTO CANADA North America
Vancouver YVR Vancouver YVR CANADA North America
Atlanta ATL Atlanta ATL UNITED STATES-USA North America
Boston BOS Boston BOS UNITED STATES-USA North America
Dallas DFW Dallas DFW UNITED STATES-USA North America
Metropolitan DTW Detroit DTT UNITED STATES-USA North America
Intercontinental\ IAH Houston HOU UNITED STATES-USA North America
Los Angeles LAX Los Angeles LAX UNITED STATES-USA North America
Miami MIA Miami MIA UNITED STATES-USA North America
John F Kennedy JFK New York NYC UNITED STATES-USA North America
La Guardia LGA New York NYC UNITED STATES-USA North America
Newark EWR New York NYC UNITED STATES-USA North America
Philadelphia PHL Philadelphia PHL UNITED STATES-USA North America
San Francisco SFO San Francisco SFO UNITED STATES-USA North America
Seattle SEA Seattle SEA UNITED STATES-USA North America
Dulles International IAD Washington WAS UNITED STATES-USA North America
National DCA Washington WAS UNITED STATES-USA North America
Nassau NAS Nassau NAS BAHAMAS North America
Bridgetown BGI Bridgetown BGI BARBADDS North America
San Jose SJO San Jose SJO COSTA RICA North America
Fort de France, Martinique FDF Fort de France, Martinique FDF FRENCH WEST INDIES North America
Pointe-a-Pite, Guadaioupe PTP Pointe-a-Pite, Guadaioupe PTP FRENCH WEST INDIES North America
Port au prince PAP Port au prince PAP HAITI North America
Tegucigalpa TGU Tegucigalpa TGU HONDURAS North America
Kingston KIN Kingston KIN JAMAICA North America
Acapulco ACA Acapulco ACA MEXICO North America
Guadalajara GDL Guadalajara GDL MEXICO North America
Mexico City MEX Mexico City MEX MEXICO North America
Managua MGA Managua MGA NICARAGUA North America
Panama City PTY Panama City PTY PANAMA North America
Port of Spain POS Port of Spain POS TRINIDAD & TOBAGO North America
Ministro Pistarini EZE Buenos Aires BUE ARGENTINA South America
La Paz LPB La Paz LPB BOLIVIA South America
Brasilia BSB Brasilia BSB BRAZIL South America
Manaus MAO Manaus MAO BRAZIL South America
Recife REC Recife REC BRAZIL South America
International GIG Rio de Janeiro RIO BRAZIL South America
Santos dumont SDU Rio de Janeiro RIO BRAZIL South America
Congonhas CGH Sao Paulo SAO BRAZIL South America
Guarulhos international GRU Sao Paulo SAO BRAZIL South America
Viracopos VCP Sao Paulo SAO BRAZIL South America
Santiago de Chile SCL Santiago de Chile SCL CHILE South America
Bogot? BOG Bogot? BOG COLOMBIA South America
Quito UIO Quito UIO ECUADOR South America
Asuncion ASU Asuncion ASU PARAGUAY South America
Lima LIM Lima LIM PERU South America
Paramaribo PBM Paramaribo PBM SURINAM South America
Montevideo MVD Montevideo MVD URUGUAY South America
Caracas CCS Caracas CCS VENEZUELA South America
Vienna VIE Vienna VIE AUSTRIA Europe
Minsk MSQ Minsk MSQ BELARUS Europe
Brussels BRU Brussels BRU BELGIUM Europe
Sofia SOF Sofia SOF BULGARIA Europe
Zagreb ZAG Zagreb ZAG CROATIA Europe
Lamaca LCA Lamaca LCA CYPRUS Europe
Prague PRG Prague PRG CZECH REPUBLIC Europe
Copenhagen CPH Copenhagen CPH DENMARK Europe
Helsinki HEL Helsinki HEL FINLAND Europe
Lyon LYS Lyon LYS FRANCE Europe
Marseille MRS Marseille MRS FRANCE Europe
Nice NCE Nice NCE FRANCE Europe
Charles de Gaulle CDG Paris PAR FRANCE Europe
Orly ORY Paris PAR FRANCE Europe
Tegel TXL Berlin BER GERMANY Europe
Tempelhof THF Berlin BER GERMANY Europe
Schoenenfeld SXF Berlin BER GERMANY Europe
Cologne/Bonn CGN Cologne/Bonn CGN GERMANY Europe
Dusseldorf DUS Dusseldorf DUS GERMANY Europe
Frankfurt FRA Frankfurt FRA GERMANY Europe
Hamburg HAM Hamburg HAM GERMANY Europe
Munich MUC Munich MUC GERMANY Europe
Stuttgart STR Stuttgart STR GERMANY Europe
Athens ATH Athens ATH GREECE Europe
Budapest BUD Budapest BUD HUNGARY Europe
Reykjavik REK Reykjavik REK ICLAND Europe
Keflavek International KEF Keflavek International KEF ICLAND Europe
Dublin DUB Dublin DUB IRELAND Europe
Linate LIN Milan MIL ITALY Europe
Naples NAP Naples NAP ITALY Europe
Leonardo da Vinci (Fiumicino) FCO Rome ROM ITALY Europe
Turin TRN Turin TRN ITALY Europe
Venice VCE Venice VCE ITALY Europe
Malta (Valleta) MLA Malta (Valleta) MLA MALTA Europe
Amsterdam AMS Amsterdam AMS NETHERLANDS Europe
Rotterdam RTM Rotterdam RTM NETHERLANDS Europe
Fornebu Airport FBU Oslo OSL NORWAY Europe
Warsaw WAW Warsaw WAW POLAND Europe
Lisbon LIS Lisbon LIS PORTUGAL Europe
Bucharest BUH Bucharest BUH ROUMANIA Europe
Otopeni OTP Otopeni OTP ROUMANIA Europe
Moscow MOW Moscow MOW RUSSIAN FEDERATION-(West of the Ural Mountains)  Europe
Sheremetyevo SVO Sheremetyevo SVO RUSSIAN FEDERATION-(West of the Ural Mountains)  Europe
St.Petersburg LED St.Petersburg LED RUSSIAN FEDERATION-(West of the Ural Mountains)  Europe
Ljubijana LJU Ljubijana LJU SLOVENIA Europe
Barcelona BCN Barcelona BCN SPAIN Europe
Gran Canaria, Las Palmas LPA Gran Canaria, Las Palmas LPA SPAIN Europe
Madrid MAD Madrid MAD SPAIN Europe
Malaga AGP Malaga AGP SPAIN Europe
Palma de Maliorca PMI Palma de Maliorca PMI SPAIN Europe
Arlanda ARN Stockholm STO SWEDEN Europe
Geneva GVA Geneva GVA SWITZERLAND Europe
Zurich ZRH Zurich ZRH SWITZERLAND Europe
Esenboga ESB Ankara ANK TURKEY Europe
Istanbul IST Istanbul IST TURKEY Europe
Kiev IEV Kiev IEV UKRAINE Europe
Edinburgh EDI Birmingham BHX UNITED KINGDOM Europe
Glasgow GLA Glasgow GLA UNITED KINGDOM Europe
Heathrow LHR London LON UNITED KINGDOM Europe
Gatwick LGW London LON UNITED KINGDOM Europe
London City LOY London LON UNITED KINGDOM Europe
Luton International LTN London LON UNITED KINGDOM Europe
Stansted STN London LON UNITED KINGDOM Europe
Manchester MAN Manchester MAN UNITED KINGDOM Europe
Belgrade BEG Belgrade BEG YUGOSLAVIA Europe
Algiers ALG Algiers ALG ALGERIA Africa
Luanda LAD Luanda LAD ANGOLA Africa
Douala DLA Douala DLA CAMEROON Africa
Brazzaville BZV Brazzaville BZV CONGO Africa
Abidjan ABJ Abidjan ABJ CONGO Africa
Cairo CAI Cairo CAI EGYPT Africa
Addis Ababa ADD Addis Ababa ADD ETHIOPIA Africa
Libreville LBV Libreville LBV GABON Africa
Accra ACC Accra ACC GHANA Africa
Conakry OKY Conakry OKY GUINEA Africa
Nairobi NBO Nairobi NBO KENYA Africa
Monrovia MLW Monrovia MLW LIBERIA Africa
Tripoli TIP Tripoli TIP LIBYAN ARAB JAMAHIRIYA Africa
Antananarivo TNR Antananarivo TNR MADAGASCAR Africa
Lilongwe LLW Lilongwe LLW MALAWI Africa
Mauritius (Port Louis) MRU Mauritius (Port Louis) MRU MAURITIUS Africa
Casablanca CAS Casablanca CAS MOROCCO Africa
Maputo MPM Maputo MPM MOZAMBIQUE Africa
Windhoek WDH Windhoek WDH NAMIBIA Africa
Lagos LOS Lagos LOS NIGERIA Africa
Kigali KGL Kigali KGL RWANDA Africa
Dakar DKR Dakar DKR SENEGAL Africa
Freetown FNA Freetown FNA SIERRA LEONE Africa
Cape Town CPT Cape Town CPT SOUTH AFRICA Africa
Durban DUR Durban DUR SOUTH AFRICA Africa
Johannesburg JNB Johannesburg JNB SOUTH AFRICA Africa
Khartoum KRT Khartoum KRT SUDAN Africa
Dar es Salaam DAR Dar es Salaam DAR TANZANIA Africa
Tunis TUN Tunis TUN TUNISIA Africa
Entebbe EBB Entebbe EBB UGANDA Africa
Kinshasa FIH Kinshasa FIH ZAIRE Africa
Lusaka LUN Lusaka LUN ZAMBIA Africa
Harare HRE Harare HRE ZIMBABWE Africa
Bahrain BAH Bahrain BAH BAHRAIN Middle East
Tehran THR Tehran THR IRAN Middle East
Baghdad BGW Baghdad BGW IRAQ Middle East
Tel Aviv TLV Tel Aviv TLV ISRAEL Middle East
Amman AMM Amman AMM JORDAN Middle East
Kuwait KWI Kuwait KWI KUWAIT Middle East
Beirut BEY Beirut BEY LEBANON Middle East
Doha DOH Doha DOH QATAR Middle East
Jeddah JED Jeddah JED SAUDIA ARABI Middle East
Riyadh RUH Riyadh RUH SAUDIA ARABI Middle East
Damascus DAM Damascus DAM SYRIA Middle East
Abu Dhabi AUH Abu Dhabi AUH UNITED ARAB EMIRATES Middle East
Dubai DXB Dubai DXB UNITED ARAB EMIRATES Middle East
Kabul KBL Kabul KBL AFGHANISTAN Asia
Dhaka DAC Dhaka DAC BANGLADESH Asia
Bandar Seri Begawan BWN Bandar Seri Begawan BWN BRUNEI DARUSSALAM Asia
Beijing BJS Beijing BJS CHINA Asia
Capital PEK Capital PEK CHINA Asia
Guangzhou CAN Guangzhou CAN CHINA Asia
Pudong PVG Shanghai SHA CHINA Asia
Hong Kong HKG Hong Kong HKG HONG KONG Asia
Mumbay (former Bombay) BOM Mumbay (former Bombay) BOM INDIA Asia
Calcutta CCU Calcutta CCU INDIA Asia
Delhi DEL Delhi DEL INDIA Asia
Chennai(former Madras) MAA Chennai(former Madras) MAA INDIA Asia
Jakarta JKT Jakarta JKT INDONESIA Asia
Osaka OSA Osaka OSA JAPAN Asia
Narita NRT Tokyo TYO JAPAN Asia
Haneda HND Tokyo TYO JAPAN Asia
Pyongyang FNJ Pyongyang FNJ KOREA, DEMOCRATIC Asia
Seoul SEL Seoul SEL KOREA, REPUBLIC OF Asia
Kuala Lumpur KUL Kuala Lumpur KUL MALAYSIA Asia
Ulan Bator ULN Ulan Bator ULN MONGOLIA Asia
Katmandu KTM Katmandu KTM NEPAL Asia
Karachi KHI Karachi KHI PAKISTAN Asia
Manila MNL Manila MNL PHILIPPINES Asia
Omsk OMS Omsk OMS RUSSIAN FEDER ATION (East of the Ural) Asia
Khabarovsk KHV Khabarovsk KHV RUSSIAN FEDER ATION (East of the Ural) Asia
Singapore SIN Singapore SIN SINGAPORE Asia
Colombo CMB Colombo CMB SRI LANKA Asia
Taipei TPE Taipei TPE TAIWAN Asia
Bangkok BKK Bangkok BKK THAILAND Asia
Hanoi HAN Hanoi HAN VIET NAM Asia
Ho Chi Mink City SGN Ho Chi Mink City SGN VIET NAM Asia
Adelaide ADL Adelaide ADL AUSTRALIA Australia and the pacific
Brisbane BNE Brisbane BNE AUSTRALIA Australia and the pacific
Canberra CBR Canberra CBR AUSTRALIA Australia and the pacific
Melbourne MEL Melbourne MEL AUSTRALIA Australia and the pacific
Perth PER Perth PER AUSTRALIA Australia and the pacific
Sydney SYD Sydney SYD AUSTRALIA Australia and the pacific
Nadi NAN Nadi NAN FIJI Australia and the pacific
Papeete PPT Papeete PPT FRENCH POL YNESIA Australia and the pacific
Honolulu HNL Honolulu HNL HAWALL, USA Australia and the pacific
Noumea NOU Noumea NOU NEW CALEDONIA Australia and the pacific
Auckland AKL Auckland AKL NEW ZEALAND Australia and the pacific
Christchurch CHC Christchurch CHC NEW ZEALAND Australia and the pacific
Port Moresby POM Port Moresby POM PAPUA NEW GUINEA Australia and the pacific`

const CONTINENTS = ['North America', 'South America', 'Europe', 'Africa', 'Middle East', 'Asia', 'Australia and the pacific'] as const

function parseWorldCities(raw: string): readonly WorldCityRow[] {
  const rows: WorldCityRow[] = []
  for (const rawLine of raw.split('\n')) {
    const line = rawLine.trim().replace(/\s+/g, ' ')
    if (!line) continue
    const continent = CONTINENTS.find((c) => line.endsWith(` ${c}`))
    if (!continent) continue
    const head = line.slice(0, line.length - continent.length).trim()
    // 机场名称 机场三字码 所属城市 城市代码 国家
    const match = /^(.*?)\s+([A-Z]{3})\s+(.*?)\s+([A-Z]{3})\s+([A-Z].*)$/.exec(head)
    if (!match) continue
    rows.push({ airport: match[1]!.trim(), airportCode: match[2]!, city: match[3]!.trim(), cityCode: match[4]!, country: match[5]!.trim(), continent })
  }
  return rows
}

export const WORLD_CITY_ROWS: readonly WorldCityRow[] = parseWorldCities(WORLD_CITIES_RAW)
