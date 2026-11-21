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
      style: "Fast, light and expendable. Every Nitto unit moves 8\" and each one tends to help the others, so they work best as a group that moves together. They are CTS's allies. A Nitto model that would be killed is Mortally Wounded instead and dies at the end of the Finishing Phase."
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
      use: "Set it up covering a doorway, hallway or window and let it punish anything that steps through. It works well as the anchor of a defence because of the Immediate Action ability.",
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
      who: "Phase Line version of the Recce. It makes close quarters attacks (CQB 5D10), opens doors, and does not take the -3 Immediate Action penalty inside 6\".",
      use: "Use it for the fight inside the building. Held in a hall or stairwell, it can answer anything that comes inside 6\" without the usual penalty.",
      watch: "Its strength is short range. In the open at long range it has no edge."
    },
    "cts-assault-grenadier": {
      role: "Grenade support",
      who: "Phase Line specialist who fires a grenade in place of an attack. It can do this in Direct Fire, or in the Maneuver Phase for 3\" of movement. The burst is 2\" and hits 180 degrees off a wall or 360 degrees from a point.",
      use: "Bring it up behind a wall or door to lob grenades into a room without needing a straight line. Good for breaking up a group the Auto Rifleman has pinned.",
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
      who: "Spearhead technician. You add a Scoria RS to your hand when it is first positioned. It can call Fires on an exterior point that any friendly model can see, and both models take ACT tokens. It also has a redirect roll when a Fires card lands within 3\". Swarm Controller and Cognitive Jammers are on the card.",
      use: "A safer Fires caller than the Advisor because it does not need its own line of sight. Keep it back and let a Recce or Assaulter spot for it.",
      watch: "Calling Fires puts ACT tokens on both the Tech and the spotter, so plan the turn around that. Only one per 100 CP."
    },

    "nitto-sysop": {
      role: "Drone operator",
      who: "The Nitto Systems Operator. It adds two Quadrotors to your hand. Quadrotors are Fires cards, so it can use Glint with them when they are in your hand. Multiplier and Unflinching are on the card, and Swarm Controller rules reward holding two Fires cards.",
      use: "Stay back and spend the Quadrotors on points you can see from cover. Its move of 8\" lets it reposition quickly to get a new angle.",
      watch: "Only one per 100 CP. Read the Multiplier and Swarm Controller text on the card before building around it."
    },
    "nitto-rifleman": {
      role: "Team player",
      who: "A fast Nitto rifleman (move 8). If it misses and a friendly with line of sight has no ACT token, that friendly can make a follow-up attack. It has a Frag chit.",
      use: "Move it together with other units so that a miss still gets a second try. It works best next to the Pointman or the Sysop.",
      watch: "The follow-up only works if a friendly model can see the target and still has no ACT token. A lone Rifleman gets none of the benefit."
    },
    "nitto-pointman": {
      role: "Breacher",
      who: "The Nitto door opener (move 8). It opens doors for free and can breach a door for 4\" with a 2\" blast.",
      use: "Lead the entry. It opens the door and the blast hits whatever is waiting behind it, then the Riflemen follow through.",
      watch: "The blast has a 2\" radius, so keep friendly models clear of the door when you use it."
    },

    "hb-enabler": {
      role: "Fires caller",
      who: "A Hongbin officer. The card describes them as cold-blooded tacticians and guerrilla warfare experts who accept that allied proxy fighters will die. When first positioned it adds two FengHuang-918 drone strikes to your hand. It has Glint and a Frag chit.",
      use: "Use it as the Hongbin force's Fires caller. Put it behind a screen of Aayari or SPEAR models, find a point outside the building it can see and use Glint once per turn in the Maneuver Phase. Having two FengHuang cards means it can keep calling for more than one turn.",
      watch: "It needs line of sight to an exterior point. Only one per 100 CP."
    },
    "hb-merc": {
      role: "Line fighter",
      who: "The basic Hongbin mercenary. It makes two attack rolls at a point, spread over units near the target, carries frags and can make close combat attacks from cover.",
      use: "Use it to fill the force. It does well from a doorway or window, where it can shoot out and still fight if someone gets close.",
      watch: "Two attacks is a modest output, so use it as part of a group, not on its own."
    },
    "hb-merc-grenadier": {
      role: "Cheap grenade support",
      who: "Phase Line mercenary that can only use its grenade in Direct Fire, with frag. It costs the same as a basic Merc.",
      use: "Support a Merc team from behind cover and put grenades on a room or doorway.",
      watch: "Only one per 100 CP. It only throws grenades, so it adds no general attacks."
    },
    "hb-pkm-gunner": {
      role: "Anchor gun",
      who: "Spearhead machine gunner and the heaviest gun in the roster. It makes five attacks (seven when paired with a Crew Served unit) and takes two ACT tokens, which can only be used for Direct Fire or an Immediate Action. It sees through doors.",
      use: "Set it in one strong position and cover a lane or a door. Its move is only 5\", so choose its spot at setup and then leave it.",
      watch: "Slowest unit in the roster (move 5\") and the most expensive. Only one per 100 CP. If it moves, it is no longer doing its job."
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
      who: "Phase Line gunner. It makes three attacks within 3\", can see through doors and gives hit opponents -1 to saves.",
      use: "Pair it with the Assistant Gunner and put it behind a door or in a hall. It is a cheap way to get a machine gun on the table.",
      watch: "Only one per 100 CP. Its attacks work within 3\", so it is a defensive weapon."
    },
    "aa-assistant-pkm": {
      role: "PKM helper",
      who: "A 5 CP assistant for the Shurta PKM Gunner. When paired, the PKM Gunner makes five attacks instead of three and both models gain ACT chits.",
      use: "Always take one with the Shurta PKM Gunner. It is a 5 CP upgrade.",
      watch: "Without the gunner it does nothing, so keep the pair together."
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
      watch: "Cannot be fielded with Aayari. It wants a position with a clear view, so do not use it in a cramped room."
    },
    "spear-assaulter": {
      role: "Fast breacher",
      who: "A quick SPEAR assault trooper (move 8). It breaches doors, carries frags and has a smaller Immediate Action penalty.",
      use: "Use it to hit a building quickly. It breaches the door and throws a frag.",
      watch: "Cannot be fielded with Aayari. Cheap and fast, but exposed once it is inside."
    }
  }
};
