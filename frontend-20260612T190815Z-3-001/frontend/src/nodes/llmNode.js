import { BaseNode, leftHandle, rightHandle } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      description="Generate a response"
      handles={[
        leftHandle(id, 'system', '34%'),
        leftHandle(id, 'prompt', '66%'),
        rightHandle(id, 'response'),
      ]}
    >
      <p className="pipeline-node__body">Accepts system and prompt inputs.</p>
    </BaseNode>
  );
};
