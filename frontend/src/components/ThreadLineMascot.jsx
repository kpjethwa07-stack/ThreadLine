import { isValidElement, useEffect, useId, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Send, X } from "lucide-react";
import api from "../services/api";
import "./ThreadLineMascot.css";

const WELCOME_MESSAGE = "Hi! I'm ThreadLine AI. How can I help you today?";

function OrganicMascot({ size }) {
  const gradientId = `threadline-mascot-${useId().replace(/:/g, "")}`;

  return (
    <span className={`mascot-art mascot-art-${size}`} aria-hidden="true">
      <span className="mascot-shadow" />
      <svg className="mascot-sculpture" viewBox="0 0 80 80">
        <defs>
          <linearGradient id={`${gradientId}-body`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="0.42" stopColor="#ffd2b2" />
            <stop offset="0.78" stopColor="#f18d68" />
            <stop offset="1" stopColor="#e46d51" />
          </linearGradient>
          <linearGradient id={`${gradientId}-ribbon`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff9eb" />
            <stop offset="0.4" stopColor="#ffc28f" />
            <stop offset="0.76" stopColor="#f1845f" />
            <stop offset="1" stopColor="#dc684e" />
          </linearGradient>
          <linearGradient id={`${gradientId}-lower`} x1="0" y1="0" x2="1" y2="0.8">
            <stop offset="0" stopColor="#ffe8cb" />
            <stop offset="0.52" stopColor="#f8a276" />
            <stop offset="1" stopColor="#d9654a" />
          </linearGradient>
          <radialGradient id={`${gradientId}-light`} cx="0.27" cy="0.16" r="0.72">
            <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          className="mascot-sculpture-body"
          d="M39 4C31 3 27 11 24 19C22 26 19 30 12 32C5 35 4 43 9 49C12 53 17 54 22 53C20 58 16 64 20 70C24 77 34 77 40 71C46 65 50 60 57 61C64 62 68 67 73 61C78 55 75 48 71 43C68 39 74 34 72 28C70 22 65 19 59 18C52 17 51 10 46 6C44 4 42 4 39 4Z"
          fill={`url(#${gradientId}-body)`}
          stroke="#fff5e8"
          strokeOpacity="0.9"
          strokeWidth="1.2"
        />
        <path
          className="mascot-sculpture-light"
          d="M39 5C31 4 27 12 24 20C21 28 17 31 12 34C8 36 7 42 9 46C9 41 13 38 18 35C25 30 24 21 30 14C34 9 40 8 45 13C43 8 41 5 39 5Z"
          fill={`url(#${gradientId}-light)`}
        />
        <path
          className="mascot-sculpture-shadow"
          d="M13 47C21 41 21 28 29 20C34 15 41 13 45 18C49 23 48 30 54 36C59 42 64 43 69 40"
          transform="translate(0 2)"
          fill="none"
          stroke="#a9473c"
          strokeLinecap="round"
          strokeOpacity="0.42"
          strokeWidth="14"
        />
        <path
          className="mascot-sculpture-ribbon"
          d="M12 45C20 39 21 27 29 19C34 14 41 12 45 17C50 22 48 29 54 35C59 41 64 42 69 39"
          fill="none"
          stroke={`url(#${gradientId}-ribbon)`}
          strokeLinecap="round"
          strokeWidth="11"
        />
        <path
          className="mascot-sculpture-lower"
          d="M16 53C24 59 31 62 39 58C49 53 54 47 62 49C66 50 69 53 72 55"
          fill="none"
          stroke="#a9473c"
          strokeLinecap="round"
          strokeOpacity="0.4"
          strokeWidth="13"
        />
        <path
          className="mascot-sculpture-lower mascot-sculpture-lower-ribbon"
          d="M15 51C23 57 30 60 39 56C49 51 54 45 62 47C66 48 69 51 72 53"
          fill="none"
          stroke={`url(#${gradientId}-lower)`}
          strokeLinecap="round"
          strokeWidth="9"
        />
        <path
          className="mascot-sculpture-highlight"
          d="M15 43C21 37 23 27 30 20C34 16 39 15 42 18"
          fill="none"
          stroke="#fffdf7"
          strokeLinecap="round"
          strokeOpacity="0.86"
          strokeWidth="1.5"
        />
        <path
          className="mascot-sculpture-highlight mascot-sculpture-highlight-lower"
          d="M20 55C27 60 32 61 39 57"
          fill="none"
          stroke="#fff6e9"
          strokeLinecap="round"
          strokeOpacity="0.74"
          strokeWidth="1.2"
        />
      </svg>
      <span className="mascot-glide" />
    </span>
  );
}

function getTextContent(node) {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(getTextContent).join("");
  }

  if (isValidElement(node)) {
    return getTextContent(node.props.children);
  }

  return "";
}

function MarkdownCodeBlock({ children }) {
  const [copyLabel, setCopyLabel] = useState("Copy code");

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        setCopyLabel("Copy unavailable");
        return;
      }

      await navigator.clipboard.writeText(getTextContent(children));
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Copy failed");
    }
  };

  return (
    <div className="threadline-chat-code-block">
      <div className="threadline-chat-code-toolbar">
        <span>Code</span>
        <button type="button" onClick={handleCopy}>
          {copyLabel}
        </button>
      </div>
      <pre>{children}</pre>
    </div>
  );
}

function getErrorMessage(error) {
  const status = error.response?.status;

  if (status === 401) {
    return "Your session has expired. Please sign in again.";
  }

  if (status === 403) {
    return "You aren't authorized to use ThreadLine AI.";
  }

  if (status === 429) {
    return "ThreadLine AI is receiving too many requests. Please try again later.";
  }

  return (
    error.response?.data?.message ||
    "I couldn't send your message. Check your connection and try again."
  );
}

export default function ThreadLineMascot() {
  const mascotButtonRef = useRef(null);
  const inputRef = useRef(null);
  const messagesRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: WELCOME_MESSAGE },
  ]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }

    if (isOpen && messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        mascotButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSend = async () => {
    const message = input.trim();
    if (!message || isLoading) return;

    const history = messages
      .filter(
        (item) =>
          !item.isError &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string" &&
          item.content.trim().length > 0 &&
          item.content.length <= 4000,
      )
      .slice(-10);

    setMessages((current) => [...current, { role: "user", content: message }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await api.post("/ai/chat", { message, history });
      const reply = response.data?.reply;

      if (typeof reply !== "string" || !reply.trim()) {
        throw new Error("ThreadLine AI returned an empty response.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: reply.trim() },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: getErrorMessage(error),
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSend();
  };

  const handleInputKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {isOpen && (
        <section
          className="threadline-chat-panel"
          role="dialog"
          aria-label="ThreadLine AI chat"
        >
          <header className="threadline-chat-header">
            <div className="threadline-chat-heading">
              <span className="threadline-chat-icon" aria-hidden="true">
                <OrganicMascot size="mini" />
              </span>
              <div>
                <h2>ThreadLine AI</h2>
                <p>Ask me anything</p>
              </div>
            </div>
            <button
              type="button"
              className="threadline-chat-close"
              onClick={() => {
                setIsOpen(false);
                mascotButtonRef.current?.focus();
              }}
              aria-label="Close chat"
            >
              <X size={19} />
            </button>
          </header>

          <div
            ref={messagesRef}
            className="threadline-chat-messages"
            role="log"
            aria-live="polite"
          >
            {messages.map((item, index) => (
              <div
                key={`${item.role}-${index}`}
                className={[
                  "threadline-chat-message",
                  `threadline-chat-message-${item.role}`,
                  item.isError ? "threadline-chat-message-error" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {item.role === "assistant" && !item.isError ? (
                  <div className="threadline-chat-markdown">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{ pre: MarkdownCodeBlock }}
                    >
                      {item.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  item.content
                )}
              </div>
            ))}

            {isLoading && (
              <div
                className="threadline-chat-loading"
                role="status"
                aria-label="ThreadLine AI is responding"
              >
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          <form className="threadline-chat-form" onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Ask ThreadLine AI..."
              aria-label="Your message"
              maxLength={2000}
              rows={2}
            />
            <button
              type="submit"
              className="threadline-chat-send"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
            <span className="threadline-chat-hint">
              Enter to send · Shift+Enter for a new line
            </span>
          </form>
        </section>
      )}

      <button
        ref={mascotButtonRef}
        type="button"
        className="threadline-mascot"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={isOpen ? "Close ThreadLine AI chat" : "Open ThreadLine AI chat"}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <OrganicMascot size="launcher" />
      </button>
    </>
  );
}
