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
              {
                image: "note",
                startOffset: 1,
                endOffset: 4,
                tokenType: "Name",
              },
            ],
            START_CLOSE: [
              { image: ">", startOffset: 5, endOffset: 5, tokenType: "CLOSE" },
            ],
            content: [
              {
                name: "content",
                children: {
                  chardata: [
                    {
                      name: "chardata",
                      children: {
                        SEA_WS: [
                          {
                            image: "\n    ",
                            startOffset: 6,
                            endOffset: 10,
                            tokenType: "SEA_WS",
                          },
                        ],
                      },
                      location: { startOffset: 6, endOffset: 10 },
                    },
                    {
                      name: "chardata",
                      children: {
                        SEA_WS: [
                          {
                            image: "\n    ",
                            startOffset: 15,
                            endOffset: 19,
                            tokenType: "SEA_WS",
                          },
                        ],
                      },
                      location: { startOffset: 15, endOffset: 19 },
                    },
                    {
                      name: "chardata",
                      children: {
                        SEA_WS: [
                          {
                            image: "\n    ",
                            startOffset: 27,
                            endOffset: 31,
                            tokenType: "SEA_WS",
                          },
                        ],
                      },
                      location: { startOffset: 27, endOffset: 31 },
                    },
                    {
                      name: "chardata",
                      children: {
                        SEA_WS: [
                          {
                            image: "\n    ",
                            startOffset: 40,
                            endOffset: 44,
                            tokenType: "SEA_WS",
                          },
                        ],
                      },
                      location: { startOffset: 40, endOffset: 44 },
                    },
                    {
                      name: "chardata",
                      children: {
                        SEA_WS: [
                          {
                            image: "\n",
                            startOffset: 61,
                            endOffset: 61,
                            tokenType: "SEA_WS",
                          },
                        ],
                      },
                      location: { startOffset: 61, endOffset: 61 },
                    },
                  ],
                  reference: [
                    {
                      name: "reference",
                      children: {
                        EntityRef: [
                          {
                            image: "&to;",
                            startOffset: 11,
                            endOffset: 14,
                            tokenType: "EntityRef",
                          },
                        ],
                      },
                      location: { startOffset: 11, endOffset: 14 },
                    },
                    {
                      name: "reference",
                      children: {
                        CharRef: [
                          {
                            image: "&#1234;",
                            startOffset: 20,
                            endOffset: 26,
                            tokenType: "CharRef",
                          },
                        ],
                      },
                      location: { startOffset: 20, endOffset: 26 },
                    },
                    {
                      name: "reference",
                      children: {
                        EntityRef: [
                          {
                            image: "&x1F600;",
                            startOffset: 32,
                            endOffset: 39,
                            tokenType: "EntityRef",
                          },
                        ],
                      },
                      location: { startOffset: 32, endOffset: 39 },
                    },
                  ],
                  element: [
                    {
                      name: "element",
                      children: {
                        OPEN: [
                          {
                            image: "<",
                            startOffset: 45,
                            endOffset: 45,
                            tokenType: "OPEN",
                          },
                        ],
                        Name: [
                          {
                            image: "from",
                            startOffset: 46,
                            endOffset: 49,
                            tokenType: "Name",
                          },
                        ],
                        START_CLOSE: [
                          {
                            image: ">",
                            startOffset: 50,
                            endOffset: 50,
                            tokenType: "CLOSE",
                          },
                        ],
                        content: [
                          {
                            name: "content",
                            children: {
                              chardata: [
                                {
                                  name: "chardata",
                                  children: {
                                    TEXT: [
                                      {
                                        image: "Tim",
                                        startOffset: 51,
                                        endOffset: 53,
                                        tokenType: "TEXT",
                                      },
                                    ],
                                  },
                                  location: { startOffset: 51, endOffset: 53 },
                                },
                              ],
                            },
                            location: { startOffset: 51, endOffset: 53 },
                          },
                        ],
                        SLASH_OPEN: [
                          {
                            image: "</",
                            startOffset: 54,
                            endOffset: 55,
                            tokenType: "SLASH_OPEN",
                          },
                        ],
                        END_NAME: [
                          {
                            image: "from",
                            startOffset: 56,
                            endOffset: 59,
                            tokenType: "Name",
                          },
                        ],
                        END: [
                          {
                            image: ">",
                            startOffset: 60,
                            endOffset: 60,
                            tokenType: "CLOSE",
                          },
                        ],
                      },
                      location: { startOffset: 45, endOffset: 60 },
                    },
                  ],
                },
                location: { startOffset: 6, endOffset: 61 },
              },
            ],
            SLASH_OPEN: [
              {
                image: "</",
                startOffset: 62,
                endOffset: 63,
                tokenType: "SLASH_OPEN",
              },
            ],
            END_NAME: [
              {
                image: "note",
                startOffset: 64,
                endOffset: 67,
                tokenType: "Name",
              },
            ],
            END: [
              {
                image: ">",
                startOffset: 68,
                endOffset: 68,
                tokenType: "CLOSE",
              },
            ],
          },
          location: { startOffset: 0, endOffset: 68 },
        },
      ],
      misc: [
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n",
                startOffset: 69,
                endOffset: 69,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 69, endOffset: 69 },
        },
      ],
    },
    location: { startOffset: 0, endOffset: 69 },
  },
};
