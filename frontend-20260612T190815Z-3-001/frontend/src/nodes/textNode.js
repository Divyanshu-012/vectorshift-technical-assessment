import { useMemo, useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, leftHandle, rightHandle } from './BaseNode';
import { useStore } from '../store';

const variablePattern = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;

const getVariables = (text) => {
  const variables = [];
  const seen = new Set();
  let match;

  while ((match = variablePattern.exec(text)) !== null) {
    const variableName = match[1];
    if (!seen.has(variableName)) {
      seen.add(variableName);
      variables.push(variableName);
    }
  }

  return variables;
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const updateNodeField = useStore((state) => state.updateNodeField);
  const variables = useMemo(() => getVariables(currText), [currText]);

  const width = Math.min(420, Math.max(240, currText.length * 7));
  const rows = Math.min(10, Math.max(3, Math.ceil(currText.length / 34)));
  const variableHandles = variables.map((variableName, index) =>
    leftHandle(
      id,
      variableName,
      `${((index + 1) * 100) / (variables.length + 1)}%`
    )
  );

  const handleTextChange = (e) => {
    const nextText = e.target.value;
    setCurrText(nextText);
    updateNodeField(id, 'text', nextText);
  };

  return (
    <BaseNode
      id={id}
      title="Text"
      description="Prompt template"
      className="pipeline-node--text"
      style={{ width }}
      handles={[...variableHandles, rightHandle(id, 'output')]}
    >
      <label className="pipeline-node__field">
        <span>Template</span>
        <textarea
          value={currText}
          rows={rows}
          onChange={handleTextChange}
        />
      </label>
      {variables.length > 0 ? (
        <div className="pipeline-node__tokens">
          {variables.map((variable) => (
            <span key={variable}>{variable}</span>
          ))}
        </div>
      ) : null}
    </BaseNode>
  );
};

export { getVariables, variablePattern, Position };
