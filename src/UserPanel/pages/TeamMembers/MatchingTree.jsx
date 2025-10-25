import React, { useState } from 'react';

const TreeNode = ({ member, onAddMember, level = 0 }) => {
  const [showChildren, setShowChildren] = useState(true);
  const hasChildren = member.children && member.children.length > 0;

  return (
    <div className={`ml-6 ${level > 0 ? 'border-l-2 border-gray-300 pl-4' : ''}`}>
      {/* Node Content */}
      <div className={`
        flex items-center justify-between p-3 mb-2 rounded-lg border
        ${level === 0 ? 'bg-blue-50 border-blue-200' : 
          level === 1 ? 'bg-green-50 border-green-200' : 
          level === 2 ? 'bg-yellow-50 border-yellow-200' : 
          'bg-purple-50 border-purple-200'}
      `}>
        <div className="flex items-center space-x-3">
          <div className="flex flex-col">
            <span className="font-bold text-gray-800">{member.id}</span>
            <span className="text-sm text-gray-600">{member.name}</span>
          </div>
          {member.status && (
            <span className={`px-2 py-1 text-xs rounded-full ${
              member.status === 'active' ? 'bg-green-100 text-green-800' : 
              'bg-red-100 text-red-800'
            }`}>
              {member.status}
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {hasChildren && (
            <button
              onClick={() => setShowChildren(!showChildren)}
              className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
            >
              {showChildren ? '−' : '+'}
            </button>
          )}
          <button
            onClick={() => onAddMember(member.id)}
            className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
          >
            Add Member
          </button>
        </div>
      </div>

      {/* Children */}
      {showChildren && hasChildren && (
        <div className="mt-2">
          {member.children.map((child) => (
            <TreeNode
              key={child.id}
              member={child}
              onAddMember={onAddMember}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const MatchingTree = () => {
  const [treeData, setTreeData] = useState({
    id: "MYBYOOTEAS",
    name: "Main Member",
    status: "active",
    children: [
      {
        id: "NONIMAD",
        name: "Left Member",
        status: "active",
        children: [
          { 
            id: "BS21526", 
            name: "Child Member 1", 
            status: "active", 
            children: [] 
          },
          { 
            id: "BS21527", 
            name: "Child Member 2", 
            status: "active", 
            children: [] 
          }
        ]
      },
      {
        id: "RIGHT001",
        name: "Right Member",
        status: "active",
        children: [
          { 
            id: "BS21528", 
            name: "Child Member 3", 
            status: "inactive", 
            children: [] 
          },
          { 
            id: "BS21529", 
            name: "Child Member 4", 
            status: "active", 
            children: [] 
          }
        ]
      }
    ]
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [newMemberId, setNewMemberId] = useState('');

  const addMember = (parentId) => {
    if (!newMemberId.trim()) return;

    const addMemberToTree = (node, targetId, memberData) => {
      if (node.id === targetId) {
        return {
          ...node,
          children: [
            ...node.children,
            {
              id: memberData.id,
              name: `New Member ${memberData.id}`,
              status: "active",
              children: []
            }
          ]
        };
      }

      return {
        ...node,
        children: node.children.map(child => 
          addMemberToTree(child, targetId, memberData)
        )
      };
    };

    setTreeData(prev => 
      addMemberToTree(prev, parentId, { id: newMemberId })
    );
    setNewMemberId('');
  };

  // Search functionality
  const highlightNode = (node, searchTerm) => {
    if (!searchTerm) return node;
    
    const isMatch = node.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                   node.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    return {
      ...node,
      isHighlighted: isMatch,
      children: node.children?.map(child => highlightNode(child, searchTerm))
    };
  };

  const highlightedTree = React.useMemo(() => {
    return highlightNode(treeData, searchTerm);
  }, [treeData, searchTerm]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Member Tree</h1>
              <p className="text-gray-600">MLM Organization Structure</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 px-3 py-2 rounded-lg">
                <span className="text-green-800 font-semibold">Left Members: $600</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="New Member ID"
                value={newMemberId}
                onChange={(e) => setNewMemberId(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => addMember(treeData.id)}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Add to Root
              </button>
            </div>
          </div>
        </div>

        {/* Tree Container */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className={`p-4 rounded-lg mb-4 ${
            highlightedTree.isHighlighted ? 'bg-yellow-100 border-2 border-yellow-400' : 'bg-blue-50'
          }`}>
            <TreeNode 
              member={highlightedTree}
              onAddMember={addMember}
            />
          </div>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
          <h3 className="font-semibold text-gray-800 mb-3">Tree Legend</h3>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-50 border border-blue-200 rounded"></div>
              <span className="text-sm text-gray-600">Root Member</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-50 border border-green-200 rounded"></div>
              <span className="text-sm text-gray-600">Level 1 Members</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-50 border border-yellow-200 rounded"></div>
              <span className="text-sm text-gray-600">Level 2 Members</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-purple-50 border border-purple-200 rounded"></div>
              <span className="text-sm text-gray-600">Level 3+ Members</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchingTree;