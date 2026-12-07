const knowledgeBase = require("../knowledge/threadlineKnowledgeBase");

const STOP_WORDS = new Set([
    "a",
    "about",
    "all",
    "an",
    "and",
    "are",
    "as",
    "at",
    "be",
    "can",
    "do",
    "does",
    "for",
    "from",
    "how",
    "i",
    "in",
    "is",
    "it",
    "me",
    "of",
    "on",
    "or",
    "the",
    "this",
    "to",
    "what",
    "when",
    "where",
    "which",
    "who",
    "why",
    "with",
    "you",
    "your",
]);

const QUERY_SYNONYMS = {
    adjust: ["change"],
    alter: ["change"],
    assigned: ["assign"],
    assignment: ["assign"],
    assignee: ["assign"],
    bug: ["issue"],
    bugs: ["issue"],
    colleague: ["member"],
    choose: ["change"],
    coworker: ["member"],
    edit: ["change"],
    importance: ["priority"],
    make: ["create"],
    mean: ["meaning"],
    modify: ["change"],
    severity: ["priority"],
    set: ["change"],
    task: ["issue"],
    tasks: ["issue"],
    ticket: ["issue"],
    tickets: ["issue"],
    tweak: ["change"],
    update: ["change"],
    urgency: ["priority"],
    workmate: ["member"],
    teammate: ["member"],
};

const tokenize = (value) =>
    (value.toLowerCase().match(/[a-z0-9]+/g) || [])
        .filter((term) => term.length > 1 && !STOP_WORDS.has(term))
        .map((term) => {
            if (term.length > 4 && term.endsWith("ies")) {
                return `${term.slice(0, -3)}y`;
            }

            if (term.length > 5 && term.endsWith("ses")) {
                return term.slice(0, -2);
            }

            if (term.length > 3 && term.endsWith("s") && !term.endsWith("ss")) {
                return term.slice(0, -1);
            }

            return term;
        })
        .filter((term) => !STOP_WORDS.has(term));

const frontendKnowledge = knowledgeBase.filter(
    ({ sources }) =>
        Array.isArray(sources) &&
        sources.length > 0 &&
        sources.every((source) => source.startsWith("frontend/"))
);

const indexedKnowledge = frontendKnowledge.map((document) => ({
    document,
    titleTerms: new Set(tokenize(document.title)),
    keywordTerms: new Set(tokenize(document.keywords.join(" "))),
    contentTerms: new Set(tokenize(document.content)),
    terms: new Set(
        tokenize(
            `${document.title} ${document.keywords.join(" ")} ${document.content}`
        )
    ),
}));

const documentFrequency = new Map();

for (const { terms } of indexedKnowledge) {
    for (const term of terms) {
        documentFrequency.set(term, (documentFrequency.get(term) || 0) + 1);
    }
}

function retrieveThreadLineContext(question) {
    if (typeof question !== "string" || !question.trim()) {
        return [];
    }

    const originalQueryTerms = new Set(tokenize(question));
    const queryTerms = new Set(originalQueryTerms);
    for (const term of [...queryTerms]) {
        for (const synonym of QUERY_SYNONYMS[term] || []) {
            queryTerms.add(synonym);
        }
    }

    const matches = indexedKnowledge
        .map((indexedDocument, index) => {
            const {
                document,
                terms,
                titleTerms,
                keywordTerms,
                contentTerms,
            } = indexedDocument;
            const matchingTerms = [...queryTerms].filter((term) =>
                terms.has(term)
            );

            const minimumMatches = originalQueryTerms.size === 1 ? 1 : 2;
            if (matchingTerms.length < minimumMatches) {
                return null;
            }

            const score = matchingTerms.reduce((total, term) => {
                const frequency = documentFrequency.get(term);
                const inverseDocumentFrequency =
                    Math.log(
                        (indexedKnowledge.length + 1) / (frequency + 1)
                    ) + 1;
                const fieldWeight =
                    (titleTerms.has(term) ? 4 : 0) +
                    (keywordTerms.has(term) ? 2 : 0) +
                    (contentTerms.has(term) ? 1 : 0);

                return total + inverseDocumentFrequency * fieldWeight;
            }, 0);

            return { document, index, score };
        })
        .filter(Boolean)
        .sort((left, right) => right.score - left.score || left.index - right.index)
        .filter((match, index, ranked) =>
            index === 0 || match.score >= ranked[0].score * 0.6
        )
        .slice(0, 3);

    return matches.map(({ document }) => ({
        id: document.id,
        title: document.title,
        content: document.content,
        sources: document.sources.filter((source) =>
            source.startsWith("frontend/")
        ),
    }));
}

module.exports = { retrieveThreadLineContext };
