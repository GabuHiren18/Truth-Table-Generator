document.getElementById("logicForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const exprInput = document.getElementById("expression").value.trim();
  const upperExpr = exprInput.toUpperCase(); // Normalize expression

  // Extract single-letter variables (A, B, C, ...)
  const vars = [...new Set(upperExpr.match(/\b[A-Z]\b/g))].sort();

  if (!vars.length) {
    alert("Please enter a valid expression using variables like A, B, etc.");
    return;
  }

  let tableHTML =
    "<table><tr>" +
    vars.map((v) => `<th>${v}</th>`).join("") +
    `<th>${exprInput}</th></tr>`;

  const rows = 1 << vars.length;

  for (let i = 0; i < rows; i++) {
    const values = vars.map((_, index) => (i >> (vars.length - index - 1)) & 1);
    let evalExpr = upperExpr;

    // Replace variables with 0/1 values (word-boundary safe)
    vars.forEach((v, idx) => {
      const regex = new RegExp(`\\b${v}\\b`, "g");
      evalExpr = evalExpr.replace(regex, values[idx]);
    });

    // Support common logic operators, longest/most-specific first
    evalExpr = evalExpr
      .replace(/XNOR/g, "===")
      .replace(/XOR/g, "!==")
      .replace(/NAND/g, "!&&")   // handled below via post-process
      .replace(/NOR/g, "!||")    // handled below via post-process
      .replace(/AND/g, "&&")
      .replace(/OR/g, "||")
      .replace(/NOT/g, "!");

    // Fix NAND/NOR placeholders: "!&& " and "!|| " were meant as
    // "!(A && B)" style operators, so wrap correctly using a second pass.
    evalExpr = evalExpr.replace(/(\S+)\s*!&&\s*(\S+)/g, "!($1 && $2)");
    evalExpr = evalExpr.replace(/(\S+)\s*!\|\|\s*(\S+)/g, "!($1 || $2)");

    let result;
    try {
      // eslint-disable-next-line no-eval
      result = eval(evalExpr) ? 1 : 0;
    } catch (e) {
      result = "Error";
    }

    tableHTML +=
      "<tr>" +
      values.map((val) => `<td>${val}</td>`).join("") +
      `<td>${result}</td></tr>`;
  }

  tableHTML += "</table>";
  document.getElementById("truthTable").innerHTML = tableHTML;
});
