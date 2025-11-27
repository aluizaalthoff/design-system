import React, { useState } from 'react';

const ColorButton = ({ color, label, bgColor, hoverColor, pressedColor }) => {
  const [isPressed, setIsPressed] = useState(false);
  
  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        style={{
          backgroundColor: isPressed ? pressedColor : bgColor,
          transition: 'all 0.2s ease',
        }}
        className="px-6 py-3 rounded-lg text-white font-semibold shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = hoverColor}
        onMouseLeave={(e) => {
          if (!isPressed) e.currentTarget.style.backgroundColor = bgColor;
        }}
      >
        {label}
      </button>
      <span className="text-xs text-gray-600 font-mono">{bgColor}</span>
    </div>
  );
};

export default function InteractiveButtons() {
  const colors = {
    primary: [
      {
        name: 'TLN Red',
        label: 'Primary Red',
        bgColor: '#E02419',
        hoverColor: '#BD180F',
        pressedColor: '#991008',
      },
      {
        name: 'Indigo',
        label: 'Indigo Blue',
        bgColor: '#1676E0',
        hoverColor: '#083566',
        pressedColor: '#102D4D',
      },
      {
        name: 'Cyan',
        label: 'Cyan',
        bgColor: '#44C4FA',
        hoverColor: '#0F89BD',
        pressedColor: '#065C80',
      },
      {
        name: 'Green',
        label: 'Green',
        bgColor: '#027945',
        hoverColor: '#156140',
        pressedColor: '#0B3824',
      },
      {
        name: 'Purple',
        label: 'Purple',
        bgColor: '#601F78',
        hoverColor: '#38004D',
        pressedColor: '#250033',
      },
      {
        name: 'Yellow',
        label: 'Yellow',
        bgColor: '#fdde35',
        hoverColor: '#E8C717',
        pressedColor: '#CCAD0C',
      },
    ],
    secondary: [
      {
        name: 'Aqua',
        label: 'Aqua',
        bgColor: '#2DE5D1',
        hoverColor: '#1CBDAA',
        pressedColor: '#0E8C7F',
      },
      {
        name: 'Teal/Lime',
        label: 'Lime',
        bgColor: '#ADFFAC',
        hoverColor: '#73E572',
        pressedColor: '#65C763',
      },
      {
        name: 'Tangerine',
        label: 'Tangerine',
        bgColor: '#FF8868',
        hoverColor: '#FA653E',
        pressedColor: '#E74C21',
      },
      {
        name: 'Burgundy',
        label: 'Burgundy',
        bgColor: '#8E1931',
        hoverColor: '#6D1702',
        pressedColor: '#931F03',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            TLN Design System - Interactive Buttons
          </h1>
          <p className="text-lg text-gray-600">
            Hover over buttons to see color transitions • Click to see pressed state
          </p>
        </div>

        {/* Primary Colors Section */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-4 border-b-2 border-gray-200">
              Primary Colors
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {colors.primary.map((color, index) => (
                <div key={index} className="flex flex-col items-center">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
                    {color.name}
                  </h3>
                  <ColorButton
                    color={color.name}
                    label={color.label}
                    bgColor={color.bgColor}
                    hoverColor={color.hoverColor}
                    pressedColor={color.pressedColor}
                  />
                  <div className="mt-3 text-center">
                    <div className="text-xs text-gray-500">Hover: {color.hoverColor}</div>
                    <div className="text-xs text-gray-500">Pressed: {color.pressedColor}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Secondary Colors Section */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-4 border-b-2 border-gray-200">
              Secondary Colors
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {colors.secondary.map((color, index) => (
                <div key={index} className="flex flex-col items-center">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
                    {color.name}
                  </h3>
                  <ColorButton
                    color={color.name}
                    label={color.label}
                    bgColor={color.bgColor}
                    hoverColor={color.hoverColor}
                    pressedColor={color.pressedColor}
                  />
                  <div className="mt-3 text-center">
                    <div className="text-xs text-gray-500">Hover: {color.hoverColor}</div>
                    <div className="text-xs text-gray-500">Pressed: {color.pressedColor}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Button Variants Section */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-4 border-b-2 border-gray-200">
              Button Size Variants
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <button
                style={{ backgroundColor: '#E02419' }}
                className="px-4 py-2 text-sm rounded-lg text-white font-semibold shadow-md hover:bg-[#BD180F] active:bg-[#991008] transition-all duration-200 hover:shadow-lg transform hover:scale-105 active:scale-95"
              >
                Small Button
              </button>
              <button
                style={{ backgroundColor: '#E02419' }}
                className="px-6 py-3 rounded-lg text-white font-semibold shadow-md hover:bg-[#BD180F] active:bg-[#991008] transition-all duration-200 hover:shadow-lg transform hover:scale-105 active:scale-95"
              >
                Medium Button
              </button>
              <button
                style={{ backgroundColor: '#E02419' }}
                className="px-8 py-4 text-lg rounded-lg text-white font-semibold shadow-md hover:bg-[#BD180F] active:bg-[#991008] transition-all duration-200 hover:shadow-lg transform hover:scale-105 active:scale-95"
              >
                Large Button
              </button>
            </div>
          </div>
        </div>

        {/* Style Guide */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Interaction States
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-bold text-gray-900 mb-2">Default</h3>
              <p className="text-gray-600">Base button state with shadow</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-bold text-gray-900 mb-2">Hover</h3>
              <p className="text-gray-600">Darker shade + scale up + enhanced shadow</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-bold text-gray-900 mb-2">Pressed</h3>
              <p className="text-gray-600">Darkest shade + scale down</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
