/* ==========================
   DOM ELEMENTS
========================== */

const projectName = document.getElementById("projectName");
const description = document.getElementById("description");
const techStack = document.getElementById("techStack");
const features = document.getElementById("features");
const installation = document.getElementById("installation");
const usage = document.getElementById("usage");
const authorName = document.getElementById("authorName");
const githubUrl = document.getElementById("githubUrl");
const license = document.getElementById("license");

const preview = document.getElementById("preview");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const copyMessage = document.getElementById("copyMessage");

/* ==========================
   GENERATE MARKDOWN
========================== */

function generateMarkdown() {

    const techList = techStack.value
        .split(",")
        .map(item => item.trim())
        .filter(item => item !== "")
        .map(item => `- ${item}`)
        .join("\n");

    const featureList = features.value
        .split("\n")
        .filter(item => item.trim() !== "")
        .map(item => `- ${item}`)
        .join("\n");

    const installSteps = installation.value
        .split("\n")
        .filter(item => item.trim() !== "")
        .map(item => `${item}`)
        .join("\n");

    const markdown = `# ${projectName.value || "Project Name"}

${description.value}

## Tech Stack

${techList}

## Features

${featureList}

## Installation

\`\`\`bash
${installSteps}
\`\`\`

## Usage

${usage.value}

## Author

**${authorName.value}**

${githubUrl.value}

## License

${license.value}
`;

    return markdown;
}

/* ==========================
   LIVE PREVIEW
========================== */

function updatePreview() {
    const markdown = generateMarkdown();
    preview.innerHTML = marked.parse(markdown);
}

/* ==========================
   REAL TIME INPUT LISTENERS
========================== */

const fields = document.querySelectorAll(
    "input, textarea, select"
);

fields.forEach(field => {
    field.addEventListener("input", updatePreview);
});

/* ==========================
   COPY MARKDOWN
========================== */

copyBtn.addEventListener("click", async () => {

    try {

        await navigator.clipboard.writeText(
            generateMarkdown()
        );

        copyMessage.textContent = "Copied!";

        setTimeout(() => {
            copyMessage.textContent = "";
        }, 2000);

    } catch (error) {
        console.error(error);
    }

});

/* ==========================
   DOWNLOAD README.MD
========================== */

downloadBtn.addEventListener("click", () => {

    const markdown = generateMarkdown();

    const blob = new Blob(
        [markdown],
        { type: "text/markdown" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "README.md";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
});

/* ==========================
   INITIAL PREVIEW
========================== */

updatePreview();