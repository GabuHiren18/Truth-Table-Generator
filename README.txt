TRUTH TABLE GENERATOR (Logic Masters)
=======================================

A simple web app that takes a logical expression as text input and
generates the full truth table as output.

Files:
- index.html  -> Page structure (input form + output area)
- style.css   -> Styling (light/dark mode, responsive layout)
- script.js   -> Logic: parses the expression, builds all variable
                 combinations, evaluates the expression, and renders
                 the truth table

How to run:
- No installation needed - pure HTML/CSS/JS.
- Just open index.html in any browser.
- (Optional) Serve locally:
    python3 -m http.server 8000
  then visit http://localhost:8000

How to use:
- Enter an expression using uppercase variables (A, B, C, ...) and
  operators: AND, OR, NOT, XOR, XNOR, NAND, NOR
- Example inputs:
    A AND B OR NOT C
    A XOR B
    A NAND B
    A NOR B
- Click "Generate" to see the truth table for all possible
  combinations of the variables used.
