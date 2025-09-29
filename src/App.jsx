import { useState } from 'react';
import './App.css';

function App() {
  const [checked, setChecked] = useState({});

  const CheckboxesData = [
    {
      id: 1,
      label: 'Fruits',
      children: [
        { id: 2, label: 'Apple' },
        { id: 3, label: 'Banana' },
        {
          id: 4,
          label: 'Citrus',
          children: [
            { id: 5, label: 'Orange' },
            { id: 6, label: 'Lemon' },
          ],
        },
      ],
    },
    {
      id: 7,
      label: 'Vegetables',
      children: [
        { id: 8, label: 'Carrot' },
        { id: 9, label: 'Broccoli' },
      ],
    },
  ];

  const handleOnChange = (isChecked, node) => {
    setChecked((prev) => {
      const newState = { ...prev };

      // Step 1: Update current node
      newState[node.id] = isChecked;

      // Step 2: Update all children recursively
      const updateChildren = (node) => {
        if (node.children) {
          node.children.forEach((child) => {
            newState[child.id] = isChecked;
            updateChildren(child);
          });
        }
      };
      updateChildren(node);

      // Step 3: Update parent nodes recursively
      const updateParents = (currentNode, rootNodes) => {
        const findParent = (node, targetId) => {
          if (!node.children) return null;
          for (let child of node.children) {
            if (child.id === targetId) return node;
            const found = findParent(child, targetId);
            if (found) return found;
          }
          return null;
        };

        const parent = rootNodes
          .map((root) => findParent(root, currentNode.id))
          .find((res) => res !== null);

        if (parent) {
          const allChildrenChecked = parent.children.every(
            (child) => newState[child.id]
          );
          newState[parent.id] = allChildrenChecked;

          // Continue upward
          updateParents(parent, rootNodes);
        }
      };

      updateParents(node, CheckboxesData);

      return newState;
    });
  };

  const CheckBoxes = ({ data, checked, setChecked }) => {
    return (
      <div>
        {data.map((node) => {
          return (
            <div key={node.id} className="parent">
              <input
                type="checkbox"
                checked={checked[node.id] || false}
                onChange={(e) => handleOnChange(e.target.checked, node)}
              />
              <span>{node.label}</span>
              {node.children && (
                <CheckBoxes
                  data={node.children}
                  checked={checked}
                  setChecked={setChecked}
                />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <>
      <h1>Nested Checkbox - Advance Checkbox Machine Coding Question</h1>
      <p>
        The problem statement states that there will be multiple checkboxes and
        each checkbox may or may not have children/ child checkboxes. We have to
        code a solution such that if parent checkbox is checked all its inner
        childern should also me checked and vice-versa.
      </p>

      <CheckBoxes
        data={CheckboxesData}
        checked={checked}
        setChecked={setChecked}
      />
    </>
  );
}

export default App;
