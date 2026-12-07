const test = require("node:test");
const assert = require("node:assert/strict");

const {
    retrieveThreadLineContext,
} = require("../src/services/aiContextRetriever");
const knowledgeBase = require("../src/knowledge/threadlineKnowledgeBase");

const idsFor = (question) =>
    retrieveThreadLineContext(question).map((document) => document.id);

test("retrieves verified issue priority instructions", () => {
    assert.deepEqual(
        idsFor("How do I change an issue's priority?"),
        ["issues"]
    );
});

test("retrieves priority guidance for one-word and paraphrased questions", () => {
    assert.deepEqual(idsFor("priority"), ["issues"]);
    assert.deepEqual(idsFor("set ticket urgency"), ["issues"]);
    assert.deepEqual(idsFor("edit issue priority"), ["issues"]);
});

test("retrieves project creation instructions", () => {
    assert.deepEqual(idsFor("How do I create a project?"), ["projects"]);
});

test("retrieves assignment rules", () => {
    assert.deepEqual(
        idsFor("How do I assign an issue?"),
        ["assignments"]
    );
    assert.deepEqual(
        idsFor("How are issues assigned?"),
        ["assignments"]
    );
});

test("retrieves the documented limitation on Critical priority meaning", () => {
    const context = retrieveThreadLineContext(
        "What does Critical priority mean?"
    );

    assert.ok(
        context.some(
            (document) =>
                document.id === "issues" &&
                document.content.includes(
                    "does not give it a separate definition"
                )
        )
    );
    assert.deepEqual(
        context.map((document) => document.id),
        ["issues"]
    );
});

test("retrieves the absence of bulk issue updates", () => {
    const context = retrieveThreadLineContext(
        "Can I bulk update all issues?"
    );

    assert.ok(
        context.some(
            (document) =>
                document.id === "issue-updates-and-bulk" &&
                document.content.includes("no bulk-selection or bulk-update control")
        )
    );
    assert.deepEqual(
        context.map((document) => document.id),
        ["issue-updates-and-bulk"]
    );
});

test("retrieves the verified authentication flow", () => {
    assert.deepEqual(
        idsFor("How does ThreadLine authentication work?"),
        ["authentication"]
    );
});

test("returns no ThreadLine context for unrelated programming questions", () => {
    assert.deepEqual(
        retrieveThreadLineContext("Explain binary search trees in C++."),
        []
    );
    assert.deepEqual(retrieveThreadLineContext("What is photosynthesis?"), []);
    assert.deepEqual(
        retrieveThreadLineContext("Can I archive a project?"),
        []
    );
});

test("the knowledge base contains only verified frontend material", () => {
    assert.ok(
        knowledgeBase.every(
            ({ sources }) =>
                sources.length > 0 &&
                sources.every((source) => source.startsWith("frontend/"))
        )
    );

    const allKnowledge = knowledgeBase
        .map(({ content }) => content)
        .join("\n");
    assert.doesNotMatch(
        allKnowledge,
        /\/api\/|backend|bearer|authorization|http methods/i
    );
});
