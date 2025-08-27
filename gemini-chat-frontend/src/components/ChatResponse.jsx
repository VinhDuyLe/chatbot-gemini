
const ChatResponse = ({ response }) => {
    if (!response) {
        return null;
    }
    const { candidates, usageMetadata } = response;


    return (
        <div className="container my-4">
            <h3>Response</h3>
            {Array.isArray(candidates) && candidates.map((candidate, index) => {
                const parts = candidate?.content?.parts;
                const text = Array.isArray(parts) && parts[0]?.text;
                const citationSources = candidate?.citationMetadata?.citationSources;
                return (
                    <div className="card mb-3" key={index}>
                        <div className="card-body">
                            <h5 className="card-title">Candidate</h5>
                            <p className="card-text">{text || 'No response text available.'}</p>
                            {Array.isArray(citationSources) && citationSources.length > 0 && (
                                <>
                                    <h6>Citation:</h6>
                                    <ul>
                                        {citationSources.map((source, idx) => (
                                            <li key={idx}>
                                                <a href={source.uri} target="_blank" rel="noopener noreferrer">
                                                    {source.url || source.uri}
                                                </a>{' '}
                                                (Indexes: {source.startIndex} - {source.endIndex})
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </div>
                    </div>
                );
            })}
            <h4>Usage Metadata</h4>
            <p>Prompt Tokens: {usageMetadata?.promptTokenCount}</p>
            <p>Response Tokens: {usageMetadata?.candidatesTokenCount}</p>
            <p>Total Tokens: {usageMetadata?.totalTokenCount}</p>
        </div>
    );
}

export default ChatResponse