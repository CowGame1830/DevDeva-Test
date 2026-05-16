const generateGraphData = () => {
  const data = [];
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0') + ':00';
    data.push({
      hour,
      green: Math.floor(Math.random() * 101), // 0 to 100
      orange: Math.floor(Math.random() * 201) - 100, // -100 to 100
      blue: Math.floor(Math.random() * 11) // 0 to 10
    });
  }
  return data;
};

module.exports = generateGraphData();
