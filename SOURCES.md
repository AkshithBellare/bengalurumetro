# Namma Metro v1 source register

Research checked 3 December 2026 (Asia/Kolkata).

## Operational coverage

| Corridor | Passenger service verified for v1 | Evidence |
| --- | --- | --- |
| Purple | Challaghatta to Whitefield (Kadugodi), 37 line stops | [Government publication on the 2023 extensions](https://newindiasamachar.pib.gov.in/WriteReadData/Magazine/2023/Nov/M202311161.pdf#page=34) and the [August 2026 community GTFS snapshot](https://github.com/Vonter/bmrcl-gtfs) |
| Green | Madavara to Silk Institute, 32 line stops | [Government release on the southern extension](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1688594&lang=2&reg=3) and the [August 2026 community GTFS snapshot](https://github.com/Vonter/bmrcl-gtfs) |
| Yellow | RV Road to Bommasandra, 16 line stops | [PIB inauguration release, 10 August 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2154848&lang=2&reg=48) |
| Pink | Kalena Agrahara to SG Palya (Tavarekere), six elevated stops. The November 13 inauguration preceded passenger services from November 14. The remaining underground section to Nagawara is future service. | [JICA inauguration release, 13 November 2026](https://www.jica.go.jp/english/overseas/india/information/press/2026/1587234_70871.html), [BMRCL launch notice](https://pbs.twimg.com/media/HXAg3noaoAEfzBG.jpg), [Alstom operations release](https://www.alstom.com/press-releases-news/2026/11/alstoms-signalling-automates-bengaluru-metros-pink-line-priority-section) |
| Blue | Central Silk Board to Kempegowda International Airport via KR Pura and Hebbal remains a future corridor. | [Lok Sabha response, 6 August 2026](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU3087_a08f2L.pdf) and the [November JICA release](https://www.jica.go.jp/english/overseas/india/information/press/2026/1587234_70871.html) |

Pink's operational station order is Kalena Agrahara (Gottigere), Hulimavu, Bilekahalli–IIMB, NS Palya–JP Nagar 4th Phase, Jayadeva Hospital, and SG Palya (Tavarekere). Alstom uses earlier project names for some stations, including Swagath Road for the north terminus. Keep those names as aliases if needed and verify display names against BMRCL signage. The operational Pink–Yellow interchange is Jayadeva Hospital. Purple–Green transfer is at Nadaprabhu Kempegowda Station, Majestic, and Green–Yellow transfer is at RV Road. Future transfers involving the Blue Line or the underground Pink extension stay outside the routing graph. [Alstom operations release](https://www.alstom.com/press-releases-news/2026/11/alstoms-signalling-automates-bengaluru-metros-pink-line-priority-section) · [Community GTFS source and methodology](https://github.com/Vonter/bmrcl-gtfs)

## Timetables and arrivals

- **BMRCL's timetable page** is the operator reference. Special services can override the normal timetable. Link to it from the interface for current information. Check the published day category, service date, departure terminus and direction before adding timetable rows. Times use IST. [BMRCL metro timings](https://www.bmrc.co.in/metro-timings/)
- **Purple, Green and Yellow community timetable snapshot** version 20260817 combines BMRCL timetables and OpenStreetMap geography. Its station sequence and geographic positions are useful for v1. Intermediate stop times are calculated from distance, velocity and dwell assumptions. The snapshot may omit some short turns and superseded headway revisions. Use it as a static community dataset and call any interpolation a schedule estimate. [Vonter GTFS and methodology](https://github.com/Vonter/bmrcl-gtfs) · [Download](https://raw.githubusercontent.com/Vonter/bmrcl-gtfs/main/gtfs/bmrcl.zip)
- **Pink opening timetable** effective 14 November 2026 gives first departures from Kalena Agrahara / SG Palya at 04:55 / 05:00 Monday, 06:00 / 06:00 Tuesday through Saturday, and 07:00 / 07:00 Sunday. Last terminal departures are 22:50 / 22:54. Published intervals are eight minutes during weekday peak, and ten minutes during weekday off-peak and on weekends. These are corridor-level headways and terminal departures. [BMRCL launch notice](https://pbs.twimg.com/media/HXAg3noaoAEfzBG.jpg)
- **Yellow headway revision** effective 16 November 2026 gives a weekday peak interval of 5.5 minutes and ten minutes off-peak and on weekends. Terminal departure limits were unchanged by this revision. [BMRCL notice](https://pbs.twimg.com/media/HXF-9tLaMAAQsdf.jpg)
- **Real-time status.** No authorized public metro arrivals, vehicle positions, or machine-readable service-alert feed was verified for v1. JICA's Bengaluru Transport Stack bidder clarification describes live GTFS for buses and station/footfall data for the metro. Link to BMRCL for notices and mark all map animation **Simulated**. [JICA pre-bid responses, questions 8 and 12](https://www.jica.go.jp/english/about/dx/project/detail/__icsFiles/afieldfile/2026/05/21/BTSRFP_Pre-BidQuery_v3_1.pdf#page=2) · [BMRCL notices channel](https://x.com/OfficialBMRCL)

Operator notices are sources for individual service facts. Link to the original publication for context and any later changes.

## Platforms, accessibility and map geography

Station-specific platform numbers, accessible paths, exits and transfer walking instructions remain unverified as a complete rider dataset. Use line, heading and transfer station for route guidance. A station-level platform entry needs locally verified signage or a current official station plan with a direction. BMRCL's general station and passenger information is the starting point for those checks. [BMRCL](https://english.bmrc.co.in/) · [JICA pre-bid responses, question 13](https://www.jica.go.jp/english/about/dx/project/detail/__icsFiles/afieldfile/2026/05/21/BTSRFP_Pre-BidQuery_v3_1.pdf#page=2)

| Geographic source | Scope and reuse |
| --- | --- |
| [OpenStreetMap route relationships](https://wiki.openstreetmap.org/wiki/Namma_Metro) | Purple 7841332, Green 7842288, Yellow 14938553, Pink 6119472, Blue 14460571. Use for geographic geometry only. The wiki includes outdated service status. Attribute © OpenStreetMap contributors, link to the [ODbL and attribution](https://www.openstreetmap.org/copyright), and identify or provide the derived dataset separately as appropriate. |
| [Vonter community GTFS geography](https://github.com/Vonter/bmrcl-gtfs/blob/main/README.md) | OSM-derived locations, route shapes and mapped entrances for the three corridors covered by its August 2026 schedule snapshot. Credit Vonter, BMRCL (underlying timetables), and OpenStreetMap contributors when used. Keep OSM-derived data available under its ODbL terms. |
| [BMRCL station map catalogued by OpenCity](https://data.opencity.in/dataset/bengaluru-metro-stations) | April 2023 station-map KML is historical and useful for cross-checks only. It predates recent operational changes. Verify resource-specific reuse terms before redistribution. |
| [Karnataka Tourism](https://karnatakatourism.org/en/destinations/bengaluru/) and [Bengaluru Urban district](https://bengaluruurban.nic.in/en/tourism/) | Confirm names and identities of a small landmark set, including Vidhana Soudha, Cubbon Park, Lalbagh Glass House and Ulsoor Lake. Existing mockup placements are schematic until tied to reviewed geographic coordinates. Cite publications for facts and use original map artwork. |

When updating the site, retain the dataset version and record the coverage and date checked for each source. Recheck service notices, newly opened sections, timetable exceptions and data reuse terms before promoting new data to riders.

## First version in this workspace

Open `index.html` directly for the map and route planner, or run `python3 -m http.server 8765 --bind 127.0.0.1` from this directory and open `http://127.0.0.1:8765/` to test browser geolocation. The site runs with its local assets. The geolocation request is opt-in, and nearest-station calculations use the straight-line distance to station centers in the browser.

The `network.js` geography combines station centers, ordered stops, mapped entrance names and approximate track shapes from the [17 August 2026 Vonter GTFS snapshot](https://raw.githubusercontent.com/Vonter/bmrcl-gtfs/main/gtfs/bmrcl.zip) with [Pink](https://www.openstreetmap.org/relation/6119472) and [Blue](https://www.openstreetmap.org/relation/14460571) OpenStreetMap relation extracts checked on 3 December 2026. The 91 line stops resolve to 88 station pins because the three operating interchanges appear on two lines. The map geometry is available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Scheduled information is separately attributed to BMRCL. Landmark models, roads, and traffic are illustrative.

To refresh the network, compare BMRCL's service notices with the latest GTFS station and route sequences, reconcile interchange IDs, and update the dated source notes and operational status before changing routing. Keep future and operational geometry separate. The stylesheet is checked in for build-free use. If changing utility classes, install Tailwind CSS and its CLI at version 4.3.5 in the checkout and regenerate with `npx @tailwindcss/cli -i metro.source.css -o metro.css --minify`.

## Next trains and timetable views

The [community GTFS snapshot](https://github.com/Vonter/bmrcl-gtfs#caveat) dated 17 August 2026 supplies station-level arrival estimates. The site uses its day-of-week calendar and dated exceptions, accounts for service after midnight, and excludes short turns that stop before the planned transfer or destination. The site labels these values as timetable estimates. The derived [timetable data](timetable-data.js) is available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Refresh it with `python3 scripts/build-timetable.py /path/to/bmrcl.zip` after updating and cross-checking the network data.

The Pink Line view shows the published terminal operating times and frequencies from the [13 November 2026 release](https://pbs.twimg.com/media/HXAg1_KaMAAVaK8.jpg). The updated Yellow weekday view shows the frequencies from the [14 November 2026 release](https://pbs.twimg.com/media/HXF-9Q2bcAA2sz8.jpg), effective 16 November, and gives the first and last times from the August snapshot as a dated reference. These notices lack individual stop arrival times, so the site uses published frequencies in place of a precise next-arrival prediction where applicable.

Train markers and distance-to-station estimates use the same dated community trip records as the timetable. Train positions interpolate between scheduled arrivals and departures along the mapped rail alignments. An approaching train must serve the selected station and, for a planned journey, the next transfer or destination. Frequency-only service has no map markers or distance estimates. No live train tracking feed is used.

## Station interaction audio

The optional station-selection sound is an original two-note cue generated in the browser, off by default. For a future recording-based version, first identify a short Namma Metro chime or ambient cue with documented reuse rights from the operator or rights holder. Verify that the license covers the audio itself and any edits, credit the recording and its license, and keep the sound opt-in. Avoid spoken announcements for a routine station-selection cue.

Before each deployment, run `python3 scripts/stamp-assets.py` after updating the local assets so cached browser files match the deployed HTML.
