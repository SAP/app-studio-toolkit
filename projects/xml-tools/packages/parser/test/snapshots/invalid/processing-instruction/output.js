module.exports = {
  cst: {
    name: "document",
    children: {
      element: [
        {
          name: "element",
          children: {
            OPEN: [
              { image: "<", startOffset: 0, endOffset: 0, tokenType: "OPEN" },
            ],
            Name: [
              { image: "a", startOffset: 2, endOffset: 2, tokenType: "Name" },
            ],
          },
          location: { startOffset: 0, endOffset: 2 },
          recoveredNode: true,
        },
      ],
      misc: [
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
    },
    location: { startOffset: 0, endOffset: 6 },
  },
};
