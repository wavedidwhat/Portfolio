# Cutouts
How the pictures in `public/wave/` were made. Nothing here ships with the site.
- `arms.py` traces the two arms in Michelangelo's *Creation of Adam* (public domain, Wikimedia Commons, file "Adam's Creation Sistine Chapel ceiling by Michelangelo JBU33cut.jpg") and prints them.
- `poses.mjs` poses the hand in `engine.ts` once per gesture; `hands.py` prints those.
- `prints.py` prints the old engravings behind the smaller projects and the ship in "about". All from the Cleveland Museum of Art, CC0: Israhel van Meckenem ship, Dürer Rhinoceros and Peasant Couple, de Gheyn Zabulun, Toulouse-Lautrec Jockey, Holbein Merchant, van Ostade Smoker, Daumier Musiciens de Paris, Tarocchi King, Homer Ship-Building.
- `crumple.py` simulates the sheet of paper that the last project is scrunched up on (`crumple.bin`; needs scipy).
- `press.py` is the printing press: one ink, a dot screen, then a paper edge cut with scissors.
Paths inside point at the machine they were first run on; change them before running.

`card.mjs` makes the share image (`app/opengraph-image.png`): the two hands passing my business card. Run it again if the role, email or logo changes.
