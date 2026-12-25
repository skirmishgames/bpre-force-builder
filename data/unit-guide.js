/*
 * Unit Guide content.
 *
 * A short plain-English summary of every unit: who they are, where to use them
 * and what to watch for. Written as a summary of the unit cards, not a copy.
 * Always check the card for the exact wording.
 *
 *   factions   one entry per faction id:
 *                style   one or two sentences on how the faction plays
 *   units      one entry per unit id (see data/data.js):
 *                role    a few words, shown as a tag
 *                who     who they are
 *                use     where and when to use them
 *                watch   what to be careful of (optional)
 *
 * Costs, move, limits and Fires cards are read from data/data.js, so do not
 * repeat them here. Run `node tools/validate-data.mjs` after editing.
 */
window.BPRE_UNIT_GUIDE = {
  factions: {
    cts: {
      style: "A small team of specialists built around Fires and suppression. Most of the damage comes from calling something heavy onto a point or pinning a room with a machine gun, so the force wins by who sees what. Teams with Nitto as an ally."
    },
    nitto: {
      style: "Fast, light and expendable. Every Nitto unit moves 8\" and each one tends to help the others, so they work best as a group that moves together. They are CTS's allies. A Nitto model that fails a save roll is Mortally Wounded instead of killed and dies at the end of the Finishing Phase."
    },
    hongbin: {
      style: "Mercenary guns backed by drone strikes. The Enabler brings the Fires, the Mercs and the PKM Gunner supply the shooting. Hongbin can team with Aayari or with SPEAR, and each partner changes what the force does."
    },
    aayari: {
      style: "Cheap bodies and suicide vests. Aayari units cost very little, so you field a lot of models and trade them for position. Teams with Hongbin and cannot be fielded alongside SPEAR."
    },
    spear: {
      style: "Fast assault troops with a precision shooter and a Fires operator. Every SPEAR unit is built to get inside buildings or hit from range with fewer penalties than most. Teams with Hongbin and cannot be fielded alongside Aayari."
    }
  },

  units: {
    "cts-advisor": {
      role: "Fires caller",
      who: "The CTS officer who brings the heavy weapons. When it is first positioned you add a Scoria RS (a thermobaric loitering munition) to your hand. Its Glint ability lets it call a Fires card down once per turn, and it can still throw a Frag chit up to 10\" in Direct Fire.",
      use: "Keep it behind the assault team with a clear view of the outside of the building. Use Glint in the Maneuver Phase on a point it can see, ideally one covering the door or room the enemy is holding. Best when you can pick the moment, because the Scoria is single use.",
      watch: "Glint needs line of sight to an exterior point, so a hidden Advisor cannot call anything. Only one per 100 CP."
    },
    "cts-assaulter": {
      role: "Cheap shock trooper",
      who: "The basic CTS fighter. Cheap, moves 6\" and carries a Frag chit for Direct Fire. The card calls them shock troops and they are strongest in the dark.",
      use: "Fill out the force with them and push into the building. Use the Frag chit to clear a room before the more expensive specialists step in. Best in night games.",
      watch: "The cheapest CTS model, so treat each one as something to spend. Do not park them in the open."
    },
    "cts-auto-rifleman": {
      role: "Suppression gun",
      who: "A light machine gunner with a bipod. It makes five attack rolls aimed at a point, in Direct Fire and in Immediate Actions, and the hits are spread over the units within 2\" of that point. It ignores the -3 penalty when the Immediate Action passes through waist-high cover it is next to.",
      use: "Set it up covering a doorway, hallway or window and let it punish anything that steps through. It works well as the anchor of a defense because of the Immediate Action ability.",
      watch: "Only one per 100 CP. Hits are spread across everyone near the target point, so check who is standing there before you fire."
    },
    "cts-recce": {
      role: "Scout and door opener",
      who: "A fast CTS scout (move 8) with a short list of tricks. It opens a door for free once per turn in the Maneuver Phase (Doorkicker). It can activate in the Maneuver Phase after getting an ACT chit from an Immediate Action (Initiative), though it cannot attack on that activation. It also makes a Finishing Phase attack at any range in line of sight.",
      use: "Send it first into the building. Opening the door for free saves an action for the unit behind it, and the Finishing Phase attack gives you a long shot at the end of the turn.",
      watch: "Out in front, it is the first thing the enemy sees. The Initiative activation cannot be used to attack."
    },
    "cts-recce-raider": {
      role: "Room clearer",
      who: "Phase Line version of the Recce. It makes close quarters attacks (CQB 5D10), opens doors, can activate after an Immediate Action (Initiative) and does not take the -3 Immediate Action penalty inside 6\".",
      use: "Use it for the fight inside the building. Held in a hall or stairwell, it can answer anything that comes inside 6\" without the usual penalty.",
      watch: "Its strength is short range. In the open at long range it has no edge."
    },
    "cts-assault-grenadier": {
      role: "Grenade support",
      who: "Phase Line specialist who fires a grenade in place of an attack. It can do this in Direct Fire, or in the Maneuver Phase for 3\" of movement, when the grenade can scatter. The burst is 2\" and spreads 180 degrees off a wall or 360 degrees from a point.",
      use: "Aim at any point it can see, including walls and waist-high cover, to catch models you cannot shoot cleanly. Good for breaking up a group the Auto Rifleman has pinned.",
      watch: "Only one per 100 CP. The 2\" burst can reach your own models if they are close to the target."
    },
    "cts-auto-rifleman-hvy": {
      role: "Heavy suppression",
      who: "Phase Line upgrade of the Auto Rifleman. Five attack rolls, it can see through closed doors and destroy them, and units it hits take -1 to their saves.",
      use: "Put it opposite a closed door the enemy is hiding behind. It can open the fight through the door and leave survivors easier to finish.",
      watch: "More expensive than the Core version, and only one per 100 CP."
    },
    "cts-assault-tech": {
      role: "Fires caller (spotter-led)",
      who: "Spearhead technician. You add a Scoria RS to your hand when it is first positioned. Glint calls Fires on an exterior point it can see. Swarm Controller lets it use any friendly model's line of sight instead, and both models take ACT tokens. Cognitive Jammers give it a roll to redirect a Fires card called within 3\".",
      use: "A safer Fires caller than the Advisor because it does not need its own line of sight. Keep it back and let a Recce or Assaulter spot for it.",
      watch: "Calling Fires puts ACT tokens on both the Tech and the spotter, so plan the turn around that. Only one per 100 CP."
    },

    "nitto-sysop": {
      role: "Drone operator",
      who: "The Nitto Systems Operator. It adds two Quadrotors to your hand and calls them down with Glint. Multiplier lets it drop two Fires cards on one target when a friendly Swarm Controller is in play, such as an allied CTS Assault Tech. It is Unflinching.",
      use: "Stay back and spend the Quadrotors on points you can see from cover. Its move of 8\" lets it reposition quickly to get a new angle.",
      watch: "Only one per 100 CP. Nitto has no Swarm Controller of its own, so Multiplier needs the CTS ally."
    },
    "nitto-rifleman": {
      role: "Team player",
      who: "A fast Nitto rifleman (move 8). If it misses and a friendly with line of sight has no ACT token, that friendly can make a follow-up attack. It has a Frag chit.",
      use: "Move it together with other units so that a miss still gets a second try. It works best next to the Pointman or the Sysop.",
      watch: "The follow-up only works if a friendly model can see the target and still has no ACT token. A lone Rifleman gets none of the benefit."
    },
    "nitto-pointman": {
      role: "Breacher",
      who: "The Nitto door opener (move 8). Once per turn it opens a door with no movement penalty. From outside, it can also breach a closed exterior door for 4\" of movement, with a 2\" blast on the inside.",
      use: "Lead the entry. It opens the door and the blast hits whatever is waiting behind it, then the Riflemen follow through.",
      watch: "The breach blast reaches 2\" inside the door, so keep friendly models on that side clear."
    },

    "hb-enabler": {
      role: "Fires caller",
      who: "A Hongbin officer. The card describes them as cold-blooded tacticians and guerrilla warfare experts who accept that allied proxy fighters will die. When first positioned it adds two FengHuang-918 drone strikes to your hand. It has Glint and a Frag chit.",
      use: "Use it as the Hongbin force's Fires caller. Put it behind a screen of Aayari or SPEAR models, find a point outside the building it can see and use Glint once per turn in the Maneuver Phase. Having two FengHuang cards means it can keep calling for more than one turn.",
      watch: "It needs line of sight to an exterior point. Only one per 100 CP."
    },
    "hb-merc": {
      role: "Line fighter",
      who: "The basic Hongbin mercenary. It makes two attack rolls at a point, spread over units near the target, and carries frags. Its bipod removes the -3 Immediate Action penalty through waist-high cover it is next to.",
      use: "Use it to fill the force. It does well behind waist-high cover, where the bipod lets it shoot at movers without the usual penalty.",
      watch: "Two attacks is a modest output, so use it as part of a group, not on its own."
    },
    "hb-merc-grenadier": {
      role: "Cheap grenade support",
      who: "Phase Line mercenary with a rifle and a grenade launcher. In Direct Fire it can fire a grenade or place a Frag chit instead of attacking. It costs the same as a basic Merc.",
      use: "Support a Merc team from behind cover and put grenades on a room or doorway.",
      watch: "Only one per 100 CP. The grenade launcher works in Direct Fire only, and its shooting is weak."
    },
    "hb-pkm-gunner": {
      role: "Anchor gun",
      who: "Spearhead machine gunner and the heaviest gun in the roster. It makes five attacks (seven when paired with a Crew Served unit) and can take a second ACT token, gained only from Direct Fire or an Immediate Action. It sees through doors.",
      use: "Set it in one strong position and cover a lane or a door. Its move is only 5\", so choose its spot at setup and then leave it.",
      watch: "The most expensive unit in the roster and slow (move 5\"). Only one per 100 CP. If it moves, it is no longer doing its job."
    },

    "aa-muhtasib": {
      role: "Leader and suicide bomber",
      who: "The Aayari leader. It carries an S-Vest, which it can detonate in the Maneuver Phase if it has not attacked. The 2\" blast hits friend and foe alike. It also has a Frag chit. Shurta must be fielded alongside a Muhtasib.",
      use: "Use it to force the enemy to deal with it. It threatens a room-wide blast, and it is what unlocks your Shurta.",
      watch: "The vest hurts your own models too, so only trigger it when the target is worth it."
    },
    "aa-shurta": {
      role: "Expendable fighter",
      who: "A very cheap Aayari fighter. The card is blunt about it: they are not tactical geniuses, they create openings for the Muhtasib and Hongbin Enablers. They get no save rolls, and a Shurta's attacks can hit friendly models in the way first.",
      use: "Use them to occupy the enemy and absorb attention while the Muhtasib and the Hongbin Enabler get into position. Four Shurta per Muhtasib.",
      watch: "No saves means any hit removes one. Keep friendly models out of their line of fire."
    },
    "aa-muhtasib-sapper": {
      role: "Close quarters bomber",
      who: "Phase Line version of the Muhtasib. It makes close quarters attacks (CQB 5D10), carries an S-Vest, opens doors for free and does not take the -3 Immediate Action penalty inside 6\".",
      use: "Walk it up to the building and use it to open the door and clear the first room. If the enemy is holding the room, detonate the vest.",
      watch: "As with the Muhtasib, the vest hits your own models in the 2\" radius."
    },
    "aa-shurta-pkm": {
      role: "Cheap machine gun",
      who: "Phase Line gunner. It makes three attacks aimed at a point, with hits spread over units within 3\" of it. It can see through doors and gives hit opponents -1 to saves.",
      use: "Pair it with the Assistant Gunner and put it behind a door or in a hall. It is a cheap way to get a machine gun on the table.",
      watch: "Only one per 100 CP. It moves 4\", gets no save roll and counts against your Shurta limit."
    },
    "aa-assistant-pkm": {
      role: "PKM helper",
      who: "A 5 CP assistant gunner. A PKM gunner next to it makes more attacks: five instead of three for the Shurta PKM Gunner, seven instead of five for the Hongbin PKM Gunner.",
      use: "Take one with any PKM gunner and keep them adjacent. It is a cheap way to add firepower.",
      watch: "On its own it shoots badly and gets no save roll. It counts against your Shurta limit."
    },

    "spear-sysop": {
      role: "Drone operator",
      who: "The SPEAR Systems Operator. It adds two Quadrotors to your hand and can call Fires on an exterior point that any friendly can see (both take ACT tokens). It has a redirect roll when Fires lands within 3\". Its Immediate Action penalty is -2, not -3, against targets that have a save. Swarm Controller, Cognitive Jammers, Laser Detector and a respirator are standard.",
      use: "Stay behind the assault team and call the Quadrotors in on points a friendly can see. Its better Immediate Action penalty also makes it a useful overwatch.",
      watch: "Cannot be fielded with Aayari. Only one per 100 CP."
    },
    "spear-marksman": {
      role: "Precision shooter",
      who: "A SPEAR sniper. It gets two Direct Fire activations, a Finishing Phase attack at any range, and a smaller Immediate Action penalty.",
      use: "Put it on a lane with a long view and use the Finishing Phase attack to pick off a model at the end of the turn.",
      watch: "Cannot be fielded with Aayari. Any ACT chits it picks up stop it activating in the Maneuver Phase. It wants a clear view, so do not use it in a cramped room."
    },
    "spear-assaulter": {
      role: "Fast breacher",
      who: "A quick SPEAR assault trooper (move 8). It breaches doors, carries frags and has a smaller Immediate Action penalty.",
      use: "Use it to hit a building quickly: frag in Direct Fire, then breach the outside door in the Maneuver Phase.",
      watch: "Cannot be fielded with Aayari. Cheap and fast, but exposed once it is inside."
    }
  }
};
