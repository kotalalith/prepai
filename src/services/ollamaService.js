export const chatWithOllama = async (messages, model = 'llama3') => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 90000); // 90s total tolerance

  try {
    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, messages, stream: false }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      if (response.status === 404 && model === 'llama3') {
        console.warn('llama3 not found, trying qwen2.5-coder:1.5b...');
        return chatWithOllama(messages, 'qwen2.5-coder:1.5b');
      }
      throw new Error(`Ollama Error (${response.status})`);
    }

    const data = await response.json();
    return data.message.content;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') throw new Error('AI Engine Timed Out. Is Ollama running?');
    throw error;
  }
};
