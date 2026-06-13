import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

const defaultWidth = 230;

export const BaseNode = ({
  id,
  title,
  description,
  fields = [],
  handles = [],
  children,
  className = '',
  style = {},
}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [values, setValues] = useState(() =>
    fields.reduce((acc, field) => {
      acc[field.name] = field.defaultValue ?? '';
      return acc;
    }, {})
  );

  const handleFieldChange = (fieldName, value) => {
    setValues((current) => ({ ...current, [fieldName]: value }));
    updateNodeField(id, fieldName, value);
  };

  return (
    <div
      className={`pipeline-node ${className}`}
      style={{ width: defaultWidth, ...style }}
    >
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}

      <div className="pipeline-node__header">
        <span className="pipeline-node__title">{title}</span>
        {description ? (
          <span className="pipeline-node__description">{description}</span>
        ) : null}
      </div>

      {fields.length > 0 ? (
        <div className="pipeline-node__fields">
          {fields.map((field) => (
            <label className="pipeline-node__field" key={field.name}>
              <span>{field.label}</span>
              {field.type === 'select' ? (
                <select
                  value={values[field.name]}
                  onChange={(event) =>
                    handleFieldChange(field.name, event.target.value)
                  }
                >
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || 'text'}
                  value={values[field.name]}
                  placeholder={field.placeholder}
                  onChange={(event) =>
                    handleFieldChange(field.name, event.target.value)
                  }
                />
              )}
            </label>
          ))}
        </div>
      ) : null}

      {children}
    </div>
  );
};

export const leftHandle = (id, suffix, top) => ({
  type: 'target',
  position: Position.Left,
  id: `${id}-${suffix}`,
  style: top ? { top } : undefined,
});

export const rightHandle = (id, suffix, top) => ({
  type: 'source',
  position: Position.Right,
  id: `${id}-${suffix}`,
  style: top ? { top } : undefined,
});
