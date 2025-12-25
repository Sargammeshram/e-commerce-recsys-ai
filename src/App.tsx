import { useState } from 'react';
import { Layout } from './components/Layout';
import { PromptPlayground } from './components/PromptPlayground';
import { PROMPTS } from './lib/prompts';

function App() {
  const [activePromptId, setActivePromptId] = useState<string>(PROMPTS[0].id);

  const activePrompt = PROMPTS.find((p) => p.id === activePromptId) || PROMPTS[0];

  return (
    <Layout activePromptId={activePromptId} onSelectPrompt={setActivePromptId}>
      <PromptPlayground prompt={activePrompt} />
    </Layout>
  );
}

export default App;
