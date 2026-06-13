import { BaseNode, leftHandle, rightHandle } from './BaseNode';

export const FilterNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Filter"
    description="Keep matching records"
    handles={[leftHandle(id, 'input'), rightHandle(id, 'filtered')]}
    fields={[
      {
        name: 'condition',
        label: 'Condition',
        defaultValue: data?.condition || 'score > 0.8',
      },
    ]}
  />
);

export const TransformNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Transform"
    description="Map data shape"
    handles={[leftHandle(id, 'input'), rightHandle(id, 'output')]}
    fields={[
      {
        name: 'operation',
        label: 'Operation',
        type: 'select',
        defaultValue: data?.operation || 'Normalize',
        options: [
          { label: 'Normalize', value: 'Normalize' },
          { label: 'Extract', value: 'Extract' },
          { label: 'Format', value: 'Format' },
        ],
      },
    ]}
  />
);

export const APINode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="API Request"
    description="Call an external service"
    handles={[
      leftHandle(id, 'payload', '40%'),
      rightHandle(id, 'response', '40%'),
      rightHandle(id, 'error', '72%'),
    ]}
    fields={[
      {
        name: 'method',
        label: 'Method',
        type: 'select',
        defaultValue: data?.method || 'POST',
        options: [
          { label: 'GET', value: 'GET' },
          { label: 'POST', value: 'POST' },
          { label: 'PUT', value: 'PUT' },
        ],
      },
      {
        name: 'endpoint',
        label: 'URL',
        defaultValue: data?.endpoint || '/api/enrich',
      },
    ]}
  />
);

export const ConditionNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Condition"
    description="Branch a pipeline"
    handles={[
      leftHandle(id, 'input'),
      rightHandle(id, 'true', '38%'),
      rightHandle(id, 'false', '72%'),
    ]}
    fields={[
      {
        name: 'rule',
        label: 'Rule',
        defaultValue: data?.rule || 'contains_answer',
      },
    ]}
  />
);

export const NoteNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Note"
    description="Document the flow"
    fields={[
      {
        name: 'note',
        label: 'Note',
        defaultValue: data?.note || 'Add context for this pipeline step',
      },
    ]}
  />
);
