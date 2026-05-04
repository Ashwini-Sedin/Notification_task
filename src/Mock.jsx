
export function Mock(query,data) {
  return new Promise((resolve) => {
    const delay = Math.random() * 900 + 300

    setTimeout(() => {
      const result = data.filter((item) =>
      
      item.message?.toLowerCase().includes(query.toLowerCase()) ||
      item.user?.name?.toLowerCase().includes(query.toLowerCase())
);
      resolve(result)
    }, delay)
  })
}
