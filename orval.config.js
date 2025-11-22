module.exports = {
  'my-api': {
    // 1. Input: Point to the backend's generated file
    input: {
      target: "http://localhost:3000/api-json"
    }, 

    // 2. Output: Where to put the generated hooks
    output: {
      mode: 'tags-split', // Generates a separate file per controller (e.g., users.ts)
      target: 'src/api/generated',
      schemas: 'src/api/model', // Separates interfaces into a model folder
      client: 'react-query', // 💡 Generates useQuery/useMutation hooks automatically
      baseUrl: 'api', // Your API base URL
    },
  },
};