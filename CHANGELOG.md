# CHANGELOG

## 0.10.0

- Weapon and bearer: with no token selected, the HUD shows the **bearer** when the assigned character is a paired weapon and the weapon's token is not on the grid (the bearer's items already include the weapon's mirrored gear). A selected token always wins, and a weapon token on the grid keeps the weapon. Needs Token Action HUD Core's *Always show HUD*
- Actions: the button label says the action (Use, Recharge…) instead of keeping it only in the tooltip
- Fixed: a run-out weapon with *Damage when run out* keeps its damage roll

## 0.9.0

Uses the Noösphere API of WTF 1.12 (older system versions keep working without it):

- Other group: **Enter / Leave Noösphere**, for a token in the plane or one whose effects open the way on a floor with an echo (the Referee: any token); every selected token moves together
- **Trait Uses** group (Inventory): the traits with a Use (Fleshburn, Bone Affinity, Enthrall Human…), paid with the bearer's life, hero dice or ability points; greyed when its uses counter is spent. Existing HUD layouts may need *Reset layout* in the HUD settings to show the new group

## 0.8.0

Uses the forms API of WTF 1.12 (older system versions keep working without it):

- Forms group (Inventory): *End form* while in a form; otherwise *Take form* for each form the actor can take (its own or its items')
- Inventory marker: a paw on the item whose form is on
- Existing HUD layouts may need *Reset layout* in the HUD settings to show the new group

## 0.7.0

Uses the new item API of WTF 1.12 (older system versions keep working without it):

- Item actions group (Inventory): usage roll, +1 / −1 charge, recharge, recharge with a hero die, animate / deanimate (or ask the Referee; deploy / recall rides) and a hallmark's level-up upgrade — the same as the system's right-click menu
- Inventory markers: an hourglass on single-use powers (and albums holding one), a flame on lit items, a star on hallmarks with an upgrade to choose
- Consumables: hovering *Use* lists what it does (the system's own tooltip)

## 0.6.0

Uses the new features of WTF 1.11.0 (older system versions keep working without them):

- Rolls from item features: gear with the *weapon* feature appears in Weapons (damage) and gear with the *album* feature in Power Albums
- Consumables group: *Use* a consumable (the system asks what to restore / apply; targets, else selected tokens, else yourself)
- Light group: light or put out items with the light category or glowing feature; put out a power's light (hidden when the GM turns *Item lights* off)
- Counters group (under Other): the actor's and its items' counters — click +1, right-click −1
- Rest (one week) in the character and NPC *Other* groups
- A run-out item with *Damage when run out* stays active and rolls its damage
- Attack icons use the same colors as the character sheet: each attack takes the color of the ability it is set to roll with
- Existing HUD layouts may need *Reset layout* in the HUD settings to show the new groups

## 0.5.0

- Add support to groupo chase and relife rolls
  
## 0.4.0

- v14 support

## 0.3.1

- Add support to power burdens in the inventory tab

## 0.3.0

- Add support to defeat and corruption rolls

## 0.2.0 

- Add support to blood dice and tourist dice

## 0.1.6

- Fix bug when multiple tokens are selected

## 0.1.5

- Add Wealth tab with currency items

## 0.1.4

- Forwards right-clicks to actor method that performs HUD action
- Add active css style to readied items

## 0.1.3

- Adds active effects to token action hud

## 0.1.2

- Adds images to action groups and colors to action icons

## 0.1.1

- Fix trait powers requiring to be readied when they shouldn’t

## 0.1.0

- first version
