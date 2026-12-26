import ReactMarkdown from "react-markdown";

function Message({ message }) {
  if (message.role === "user") {
    return (
      <div className="message user">
        {message.text}
      </div>
    );
  }

  const [answer, references] = message.text.split(
    /\n\s*References:\s*\n/i
  );

  return (
    <div className="message assistant">

      <div className="formatted-answer">
        <ReactMarkdown skipHtml>
          {answer}
        </ReactMarkdown>
      </div>

      {references && (
        <div className="medical-references">
          <h4>Medical References</h4>

          {references.trim().split("\n").map((line, index) => {
            const content = line.trim();

            if (content.startsWith("https://")) {
              return (
                <a
                  key={index}
                  href={content}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reference-link"
                >
                  View Original Source ↗
                </a>
              );
            }

            return (
              <p key={index}>{content}</p>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default Message;