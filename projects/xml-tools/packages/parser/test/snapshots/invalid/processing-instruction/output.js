module.exports = {
  cst: {
    name: "document",
    children: {
      misc: [
        {
          name: "misc",
          children: {
            PROCESSING_INSTRUCTION: [
              {
                image: "<?a£?>",
                startOffset: 0,
                endOffset: 5,
                tokenType: "PROCESSING_INSTRUCTION",
              },
            ],
          },
          location: { startOffset: 0, endOffset: 5 },
        },
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n",
                startOffset: 6,
                endOffset: 6,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 6, endOffset: 6 },
        },
      ],
      element: [
        {
          name: "element",
          children: {},
          location: { startOffset: null, endOffset: null },
          recoveredNode: true,
        },
      ],
    },
    location: { startOffset: 0, endOffset: 6 },
    recoveredNode: true,
  },
};
