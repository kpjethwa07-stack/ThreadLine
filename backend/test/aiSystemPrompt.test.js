const test = require("node:test");
const assert = require("node:assert/strict");

const {
    buildThreadLineSystemPrompt,
} = require("../src/services/aiSystemPrompt");
const {
    retrieveThreadLineContext,
} = require("../src/services/aiContextRetriever");

test("priority questions include the verified frontend workflow", () => {
    const context = retrieveThreadLineContext(
        "How do I change an issue's priority?"
    );
    const prompt = buildThreadLineSystemPrompt(context);

    assert.match(prompt, /ProjectDetails\.jsx/);
    assert.match(prompt, /selector labeled Issue priority/);
    assert.match(prompt, /There is no Edit pencil or separate Save button/);
    assert.match(prompt, /Do not provide backend implementation details/);
    assert.match(prompt, /Do not use asterisk or dash bullet lists/);
    assert.doesNotMatch(prompt, /\/api\/issues|PATCH https?:/i);
});

test("dashboard improvement questions include verified frontend surfaces", () => {
    const context = retrieveThreadLineContext(
        "How can I make my dashboard look more professional?"
    );
    const prompt = buildThreadLineSystemPrompt(context);

    assert.ok(context.some((document) => document.id === "dashboard"));
    assert.match(prompt, /Dashboard\.jsx/);
    assert.match(prompt, /summary cards/);
    assert.match(prompt, /Never recommend backend work for a ThreadLine UI improvement/);
});

test("empty retrieval keeps general programming help and product uncertainty distinct", () => {
    const prompt = buildThreadLineSystemPrompt([]);

    assert.match(prompt, /frontend documentation does not cover the question/);
    assert.match(prompt, /not backend\/API operations/);
});
