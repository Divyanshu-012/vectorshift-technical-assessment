import { BaseNode, rightHandle } from './BaseNode';

export const InputNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="Input"
      description="Pipeline source"
      handles={[rightHandle(id, 'value')]}
      fields={[
        {
          name: 'inputName',
          label: 'Name',
          defaultValue: data?.inputName || id.replace('customInput-', 'input_'),
        },
        {
          name: 'inputType',
          label: 'Type',
          type: 'select',
          defaultValue: data?.inputType || 'Text',
          options: [
            { label: 'Text', value: 'Text' },
            { label: 'File', value: 'File' },
          ],
        },
      ]}
    />
  );
};
