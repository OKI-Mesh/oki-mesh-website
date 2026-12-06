---
title: "OKI Mesh"
description: "OKI Mesh is the volunteer-run MeshCore LoRa mesh for Ohio, Kentucky and Indiana around Greater Cincinnati: off-grid texting with no cell service or internet."
---

{{< block id="mission" label="00 · MISSION" tag="DIRECTIVE" variant="directive" >}}
## A community network the whole region carries.

The OKI Mesh Alliance is a volunteer-built, **community-owned** communications network
serving Indiana, Ohio, and Kentucky. Using low-power LoRa
radio and the open MeshCore protocol, we run a resilient, decentralized mesh that
operates independently of internet, cellular infrastructure, and centralized control.

Our mission — to strengthen regional connectivity by empowering local communities to
build **independent, resilient communications infrastructure** through grassroots
education, experimentation, and collaborative volunteerism.

{{< /block >}}

{{< cards id="start" label="01 · START HERE" tag="4 ENTRIES" >}}
{{< card id="0x01" title="How mesh works" url="/#what" more="LEARN" >}}
LoRa, hops, and why coverage grows as people join — no infrastructure required.
{{< /card >}}
{{< card id="0x02" title="Build a node" url="/getting-started/" more="SETUP" >}}
Pick hardware, flash MeshCore, and dial in the tri-state channel settings.
{{< /card >}}
{{< card id="0x03" title="Coverage map" url="/coverage/" more="MAP" >}}
Where the mesh reaches today and which ridgelines we still need filled.
{{< /card >}}
{{< card id="0x04" title="Map the mesh" url="/map-the-mesh/" more="WARDRIVE" >}}
Leave your radio on while you drive. The MeshMapper app turns every trip into coverage data.
{{< /card >}}
{{< /cards >}}

{{< band img="images/map-the-mesh/oki-region-map.webp"
  alt="MeshMapper coverage across Ohio, Kentucky and Indiana: thousands of green, cyan and red squares along the roads people have driven"
  eyebrow="THE OKI MAP TODAY"
  title="Three states, built one radio at a time."
  button="SEE COVERAGE →"
  url="/coverage/" >}}
Every square on this map is a real test from someone's radio. Green is solid coverage; red is where the next repeater should go.
{{< /band >}}

{{< block id="what" label="02 · WHAT IS IT" >}}
## Infrastructure nobody owns.

Every node is a small, low-power radio that relays for every other node. Add one and
the whole network gets a little stronger — there's no center to fail and nothing to
subscribe to.

- **No infrastructure.** Works during outages — no power grid, cell, or internet required.
- **Private where it counts.** Direct messages are end-to-end encrypted. The Public channel is open to everyone, like a town square.
- **Cheap to join.** A capable node costs under $50 and sips battery.
- **Community-run.** Volunteer-owned and fully open. Coverage grows node by node.
{{< /block >}}

{{< feature id="wardrive" label="03 · MAP THE MESH" tag="WARDRIVE"
  title="Your commute can grow the network."
  img="images/map-the-mesh/app-session.webp"
  alt="A real wardriving session in the MeshMapper app: 74 pings along a drive, green near town and red in a dead zone"
  caption="One real drive · 74 pings"
  button="START WARDRIVING →" url="/map-the-mesh/"
  button2="HOW IT WORKS" url2="/map-the-mesh/#decoder" >}}
Leave your radio on while you drive. The free **MeshMapper** app sends tiny test pings and paints every road you take: **green** where the mesh hears you, **red** where it doesn't yet.

Those red squares tell us exactly where the next repeater should go. No guessing.
{{< /feature >}}

{{< faqteaser id="questions" label="04 · QUESTIONS" title="Good questions." >}}

{{< cta
  id="join"
  bg="images/map-the-mesh/oki-region-map.webp"
  title="Put a node on the air."
  primary="JOIN THE CHAT →"
  primary_url="https://discord.okimesh.org"
  secondary="GET STARTED"
  secondary_url="/getting-started/"
>}}
The fastest way in is the chat — ask questions, watch the live node map, and get help
flashing your first radio. No experience needed.
{{< /cta >}}