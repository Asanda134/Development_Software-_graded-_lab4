const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");

const expectedText = document.getElementById("expected");
const actualText = document.getElementById("actual");
const result = document.getElementById("result");

compareBtn.addEventListener("click", function () {
    
    //This will Clear the previous results
    result.innerHTML = "";
    result.className = "";

    const expected = expectedText.value.trim();
    const actual = actualText.value.trim();

    //Validation (both are empty)
    if (expected === "" && actual === "") {
        const li = document.createElement("li");
        li.textContent = "Please enter text in both areas.";
        result.appendChild(li);
        return;
    }

    //split into lines
    const expectedLines = expected.split("\n");
    const actualLines = actual.split("\n");

    // Check the difference between the line count 
    if (expectedLines.length !== actualLines.length) {
        const li = document.createElement("li");
        li.textContent = `Number of lines differ. Expected: ${expectedLines.length}, Actual: ${actualLines.length}`;
        result.appendChild(li);
    }

    // have ordered list for differences
    const ol = document.createElement("ol");
    ol.id = "differences";

    let hasDifferences = false;

    const maxLines = Math.max(expectedLines.length, actualLines.length);

    for (let i = 0; i < maxLines; i++) {
        const expLine = expectedLines[i] || "";
        const actLine = actualLines[i] || "";

        if (expLine !== actLine) {
            const li = document.createElement("li");
            li.textContent = `Line ${i + 1}:\nExpected: ${expLine}\nActual: ${actLine}`;
            ol.appendChild(li);
            hasDifferences = true;
        }
    }

    // display results
    if (hasDifferences) {
        result.classList.add("change");

        const message = document.createElement("p");
        message.textContent = "Texts are different";
        result.appendChild(message);

        result.appendChild(ol);
    } else {
        result.classList.add("nochange");

        const li = document.createElement("li");
        li.textContent = "No differences found";
        result.appendChild(li);
    }
});



clearBtn.addEventListener("click", function () {
    expectedText.value = "";
    actualText.value = "";
    result.innerHTML = "";
    result.className = "";
});