import { BaseNode, leftHandle } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="Output"
      description="Pipeline result"
      handles={[leftHandle(id, 'value')]}
      fields={[
        {
          name: 'outputName',
          label: 'Name',
          defaultValue:
            data?.outputName || id.replace('customOutput-', 'output_'),
        },
        {
          name: 'outputType',
          label: 'Type',
          type: 'select',
          defaultValue: data?.outputType || 'Text',
          options: [
            { label: 'Text', value: 'Text' },
            { label: 'Image', value: 'Image' },
          ],
        },
      ]}
    />
  );
};
